'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

export interface UseStockfishOptions {
  defaultDepth?: number;
}

export interface EvaluationResult {
  score: number;      // Centipawns (positive = white advantage)
  isMate: boolean;    // True if mate sequence found
  mateIn?: number;    // Moves until mate (if isMate)
  bestMove?: string;  // Best move in UCI format
}

export interface UseStockfishReturn {
  isReady: boolean;
  isThinking: boolean;
  error: string | null;
  getBestMove: (fen: string, depth?: number) => Promise<string | null>;
  getEvaluation: (fen: string, depth?: number) => Promise<EvaluationResult | null>;
  stopCalculation: () => void;
  setDepth: (depth: number) => void;
  depth: number;
}

// Check for WebAssembly support
function isWasmSupported(): boolean {
  if (typeof WebAssembly !== 'object') return false;
  try {
    return WebAssembly.validate(
      Uint8Array.of(0x0, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00)
    );
  } catch {
    return false;
  }
}

type ResolveCallback = ((result: EvaluationResult | null) => void) | null;

export function useStockfish(options: UseStockfishOptions = {}): UseStockfishReturn {
  const { defaultDepth = 10 } = options;
  
  const [isReady, setIsReady] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [depth, setDepth] = useState(defaultDepth);
  
  const workerRef = useRef<Worker | null>(null);
  const resolveRef = useRef<ResolveCallback>(null);
  const lastEvalRef = useRef<{ score: number; isMate: boolean; mateIn?: number }>({ score: 0, isMate: false });
  const modeRef = useRef<'bestmove' | 'eval'>('bestmove');
  
  // Initialize Stockfish worker
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const wasmPath = isWasmSupported() ? '/stockfish.wasm.js' : '/stockfish.js';
    
    try {
      const worker = new Worker(wasmPath);
      workerRef.current = worker;
      
      let uciOkReceived = false;
      
      worker.addEventListener('message', (e: MessageEvent) => {
        const message = e.data as string;
        
        // Handle UCI initialization
        if (message === 'uciok') {
          uciOkReceived = true;
          worker.postMessage('isready');
        }
        
        // Engine is ready
        if (message === 'readyok') {
          if (uciOkReceived) {
            setIsReady(true);
            setError(null);
          }
        }
        
        // Parse evaluation info
        if (message.startsWith('info') && message.includes('score')) {
          const scoreMatch = message.match(/score (cp|mate) (-?\d+)/);
          if (scoreMatch) {
            if (scoreMatch[1] === 'cp') {
              lastEvalRef.current = {
                score: parseInt(scoreMatch[2]),
                isMate: false,
              };
            } else if (scoreMatch[1] === 'mate') {
              const mateIn = parseInt(scoreMatch[2]);
              lastEvalRef.current = {
                score: mateIn > 0 ? 100000 - mateIn : -100000 + Math.abs(mateIn),
                isMate: true,
                mateIn: mateIn,
              };
            }
          }
        }
        
        // Best move found
        if (message.startsWith('bestmove')) {
          const parts = message.split(' ');
          const move = parts[1];
          setIsThinking(false);
          
          if (resolveRef.current) {
            if (modeRef.current === 'eval') {
              resolveRef.current({
                ...lastEvalRef.current,
                bestMove: move,
              });
            } else {
              // Legacy bestmove mode - wrap in EvaluationResult
              resolveRef.current({
                score: lastEvalRef.current.score,
                isMate: lastEvalRef.current.isMate,
                mateIn: lastEvalRef.current.mateIn,
                bestMove: move,
              });
            }
            resolveRef.current = null;
          }
        }
      });
      
      worker.addEventListener('error', (e) => {
        setError(`Stockfish error: ${e.message}`);
        setIsReady(false);
        setIsThinking(false);
        
        if (resolveRef.current) {
          resolveRef.current(null);
          resolveRef.current = null;
        }
      });
      
      // Start UCI protocol
      worker.postMessage('uci');
      
    } catch (err) {
      setError(`Failed to initialize Stockfish: ${err}`);
    }
    
    return () => {
      if (workerRef.current) {
        workerRef.current.terminate();
        workerRef.current = null;
      }
    };
  }, []);
  
  const getBestMove = useCallback(async (fen: string, moveDepth?: number): Promise<string | null> => {
    if (!workerRef.current || !isReady) {
      return null;
    }
    
    // Cancel any pending calculation
    if (resolveRef.current) {
      workerRef.current.postMessage('stop');
      resolveRef.current(null);
    }
    
    modeRef.current = 'bestmove';
    lastEvalRef.current = { score: 0, isMate: false };
    
    return new Promise((resolve) => {
      resolveRef.current = (result) => resolve(result?.bestMove || null);
      setIsThinking(true);
      
      const worker = workerRef.current!;
      worker.postMessage('ucinewgame');
      worker.postMessage(`position fen ${fen}`);
      worker.postMessage(`go depth ${moveDepth ?? depth}`);
    });
  }, [isReady, depth]);
  
  const getEvaluation = useCallback(async (fen: string, evalDepth?: number): Promise<EvaluationResult | null> => {
    if (!workerRef.current || !isReady) {
      return null;
    }
    
    // Cancel any pending calculation
    if (resolveRef.current) {
      workerRef.current.postMessage('stop');
      resolveRef.current(null);
    }
    
    modeRef.current = 'eval';
    lastEvalRef.current = { score: 0, isMate: false };
    
    return new Promise((resolve) => {
      resolveRef.current = resolve;
      setIsThinking(true);
      
      const worker = workerRef.current!;
      worker.postMessage('ucinewgame');
      worker.postMessage(`position fen ${fen}`);
      worker.postMessage(`go depth ${evalDepth ?? depth}`);
    });
  }, [isReady, depth]);
  
  const stopCalculation = useCallback(() => {
    if (workerRef.current) {
      workerRef.current.postMessage('stop');
      setIsThinking(false);
      
      if (resolveRef.current) {
        resolveRef.current(null);
        resolveRef.current = null;
      }
    }
  }, []);
  
  return {
    isReady,
    isThinking,
    error,
    getBestMove,
    getEvaluation,
    stopCalculation,
    setDepth,
    depth,
  };
}
