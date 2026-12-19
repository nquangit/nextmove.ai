'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

export interface UseStockfishOptions {
  defaultDepth?: number;
  skillLevel?: number; // UCI "Skill Level" 0-20; omit for full strength
}

export interface EvaluationResult {
  score: number;      // Centipawns from the side to move's point of view (UCI convention)
  isMate: boolean;    // True if mate sequence found
  mateIn?: number;    // Moves until mate (if isMate)
  bestMove?: string;  // Best move in UCI format
}

export interface EngineLine {
  score: number;      // Same convention as EvaluationResult.score
  isMate: boolean;
  mateIn?: number;
  pv: string[];       // Principal variation, UCI moves
}

export interface UseStockfishReturn {
  isReady: boolean;
  isThinking: boolean;
  error: string | null;
  getBestMove: (fen: string, depth?: number) => Promise<string | null>;
  getEvaluation: (fen: string, depth?: number) => Promise<EvaluationResult | null>;
  getTopLines: (fen: string, count: number, depth?: number) => Promise<EngineLine[] | null>;
  stopCalculation: () => void;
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

const MATE_SCORE = 100000;

// Parses "score cp 34" / "score mate -3" from a UCI info line
function parseScore(message: string): { score: number; isMate: boolean; mateIn?: number } | null {
  const m = message.match(/score (cp|mate) (-?\d+)/);
  if (!m) return null;
  const value = parseInt(m[2]);
  if (m[1] === 'cp') return { score: value, isMate: false };
  return {
    score: value > 0 ? MATE_SCORE - value : -MATE_SCORE + Math.abs(value),
    isMate: true,
    mateIn: value,
  };
}

interface PendingSearch {
  resolve: (lines: EngineLine[] | null, bestMove: string | null) => void;
  lines: Map<number, EngineLine>;
}

export function useStockfish(options: UseStockfishOptions = {}): UseStockfishReturn {
  const { defaultDepth = 10, skillLevel } = options;

  const [isReady, setIsReady] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const workerRef = useRef<Worker | null>(null);
  const currentRef = useRef<PendingSearch | null>(null);
  // Searches run one at a time; new requests wait instead of cancelling the running one
  const queueRef = useRef<Promise<unknown>>(Promise.resolve());

  // Initialize Stockfish worker
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const wasmPath = isWasmSupported() ? '/stockfish.wasm.js' : '/stockfish.js';

    try {
      const worker = new Worker(wasmPath);
      workerRef.current = worker;

      worker.addEventListener('message', (e: MessageEvent) => {
        const message = e.data as string;

        if (message === 'uciok') {
          if (skillLevel !== undefined) {
            worker.postMessage(`setoption name Skill Level value ${skillLevel}`);
          }
          worker.postMessage('isready');
        }

        if (message === 'readyok') {
          setIsReady(true);
          setError(null);
        }

        const search = currentRef.current;
        if (!search) return;

        if (message.startsWith('info')) {
          // Mated positions report "score mate 0" with no pv, so pv is optional
          const score = parseScore(message);
          if (score) {
            const index = parseInt(message.match(/multipv (\d+)/)?.[1] ?? '1');
            const pv = message.split(' pv ')[1]?.trim().split(' ') ?? [];
            search.lines.set(index, { ...score, pv });
          }
        }

        if (message.startsWith('bestmove')) {
          const move = message.split(' ')[1];
          currentRef.current = null;
          const lines = [...search.lines.entries()].sort((a, b) => a[0] - b[0]).map(([, l]) => l);
          search.resolve(lines, move && move !== '(none)' ? move : null);
        }
      });

      worker.addEventListener('error', (e) => {
        setError(`Stockfish error: ${e.message}`);
        setIsReady(false);
        currentRef.current?.resolve(null, null);
        currentRef.current = null;
      });

      worker.postMessage('uci');
    } catch (err) {
      setError(`Failed to initialize Stockfish: ${err}`);
    }

    return () => {
      currentRef.current?.resolve(null, null);
      currentRef.current = null;
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, [skillLevel]);

  // Queue one search; resolves with all MultiPV lines and the best move
  const search = useCallback((fen: string, depth: number, multiPv: number) => {
    const run = () => new Promise<{ lines: EngineLine[] | null; bestMove: string | null }>((resolve) => {
      const worker = workerRef.current;
      if (!worker) {
        resolve({ lines: null, bestMove: null });
        return;
      }
      currentRef.current = {
        lines: new Map(),
        resolve: (lines, bestMove) => resolve({ lines, bestMove }),
      };
      worker.postMessage(`setoption name MultiPV value ${multiPv}`);
      worker.postMessage(`position fen ${fen}`);
      worker.postMessage(`go depth ${depth}`);
    });

    setPendingCount(c => c + 1);
    const result = queueRef.current.then(run);
    queueRef.current = result;
    return result.finally(() => setPendingCount(c => c - 1));
  }, []);

  const getBestMove = useCallback(async (fen: string, moveDepth?: number): Promise<string | null> => {
    if (!isReady) return null;
    const { bestMove } = await search(fen, moveDepth ?? defaultDepth, 1);
    return bestMove;
  }, [isReady, search, defaultDepth]);

  const getEvaluation = useCallback(async (fen: string, evalDepth?: number): Promise<EvaluationResult | null> => {
    if (!isReady) return null;
    const { lines, bestMove } = await search(fen, evalDepth ?? defaultDepth, 1);
    if (!lines) return null;
    // No lines: no score reported (e.g. stalemate), treat as level
    const top = lines[0] ?? { score: 0, isMate: false };
    return { score: top.score, isMate: top.isMate, mateIn: top.mateIn, bestMove: bestMove ?? undefined };
  }, [isReady, search, defaultDepth]);

  const getTopLines = useCallback(async (fen: string, count: number, evalDepth?: number): Promise<EngineLine[] | null> => {
    if (!isReady) return null;
    const { lines } = await search(fen, evalDepth ?? defaultDepth, count);
    return lines;
  }, [isReady, search, defaultDepth]);

  // Ends the running search early; it still resolves with what it found so far
  const stopCalculation = useCallback(() => {
    workerRef.current?.postMessage('stop');
  }, []);

  return {
    isReady,
    isThinking: pendingCount > 0,
    error,
    getBestMove,
    getEvaluation,
    getTopLines,
    stopCalculation,
    depth: defaultDepth,
  };
}
