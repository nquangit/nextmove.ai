'use client';

import { useState, useCallback, useRef } from 'react';
import { EvaluationResult } from './useStockfish';

export type MoveRating = 'brilliant' | 'great' | 'good' | 'inaccuracy' | 'mistake' | 'blunder';

export interface MoveAnalysis {
  move: string;
  from: string;
  to: string;
  rating: MoveRating;
  cpLoss: number;
  evalBefore: number;
  evalAfter: number;
  bestMove?: string;
}

export interface AnalysisSettings {
  enabled: boolean;
  autoAnalyze: boolean;
  analysisDepth: number;
}

export interface UseMoveAnalysisReturn {
  moveHistory: MoveAnalysis[];
  lastMoveRating: MoveRating | null;
  analyzeMove: (
    fenBefore: string,
    fenAfter: string,
    move: string,
    from: string,
    to: string,
    isWhiteMove: boolean,
    getEvaluation: (fen: string, depth?: number) => Promise<EvaluationResult | null>
  ) => Promise<MoveAnalysis | null>;
  settings: AnalysisSettings;
  updateSettings: (settings: Partial<AnalysisSettings>) => void;
  clearHistory: () => void;
}

// Classify move based on centipawn loss
function classifyMove(cpLoss: number, isBestMove: boolean): MoveRating {
  // Brilliant: played the best move in a complex position
  if (isBestMove && cpLoss <= 0) {
    return 'brilliant';
  }
  
  if (cpLoss <= 10) return 'great';
  if (cpLoss <= 30) return 'good';
  if (cpLoss <= 90) return 'inaccuracy';
  if (cpLoss <= 200) return 'mistake';
  return 'blunder';
}

export function useMoveAnalysis(): UseMoveAnalysisReturn {
  const [moveHistory, setMoveHistory] = useState<MoveAnalysis[]>([]);
  const [lastMoveRating, setLastMoveRating] = useState<MoveRating | null>(null);
  const [settings, setSettings] = useState<AnalysisSettings>({
    enabled: true,
    autoAnalyze: true,
    analysisDepth: 12,
  });
  
  const analyzeMove = useCallback(async (
    fenBefore: string,
    fenAfter: string,
    move: string,
    from: string,
    to: string,
    isWhiteMove: boolean,
    getEvaluation: (fen: string, depth?: number) => Promise<EvaluationResult | null>
  ): Promise<MoveAnalysis | null> => {
    if (!settings.enabled) return null;
    
    try {
      // Get evaluation before the move
      const evalBefore = await getEvaluation(fenBefore, settings.analysisDepth);
      if (!evalBefore) return null;
      
      // Get evaluation after the move
      const evalAfter = await getEvaluation(fenAfter, settings.analysisDepth);
      if (!evalAfter) return null;
      
      // Calculate centipawn loss from the moving player's perspective
      // Note: After the move, it's the opponent's turn, so we need to flip the score
      const scoreBefore = isWhiteMove ? evalBefore.score : -evalBefore.score;
      const scoreAfter = isWhiteMove ? -evalAfter.score : evalAfter.score;
      
      // CP loss = how much worse the position got for the moving player
      const cpLoss = Math.max(0, scoreBefore - scoreAfter);
      
      // Check if this was the best move
      const actualMove = `${from}${to}`;
      const isBestMove = evalBefore.bestMove === actualMove;
      
      const rating = classifyMove(cpLoss, isBestMove);
      
      const analysis: MoveAnalysis = {
        move,
        from,
        to,
        rating,
        cpLoss,
        evalBefore: scoreBefore,
        evalAfter: scoreAfter,
        bestMove: evalBefore.bestMove,
      };
      
      setMoveHistory(prev => [...prev, analysis]);
      setLastMoveRating(rating);
      
      return analysis;
    } catch (error) {
      console.error('Move analysis failed:', error);
      return null;
    }
  }, [settings.enabled, settings.analysisDepth]);
  
  const updateSettings = useCallback((newSettings: Partial<AnalysisSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);
  
  const clearHistory = useCallback(() => {
    setMoveHistory([]);
    setLastMoveRating(null);
  }, []);
  
  return {
    moveHistory,
    lastMoveRating,
    analyzeMove,
    settings,
    updateSettings,
    clearHistory,
  };
}
