'use client';

import { useState, useCallback } from 'react';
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
  showBestMove: boolean; // engine hint (arrow + top lines) on the human's turn
  autoCoach: boolean;    // ask the LLM coach automatically after each human move
}

export const DEFAULT_ANALYSIS_SETTINGS: AnalysisSettings = {
  enabled: true,
  autoAnalyze: true,
  analysisDepth: 16, // Stockfish 19 lite: ~0.3s per evaluation in the browser
  showBestMove: true,
  autoCoach: false,
};

type GetEvaluation = (fen: string, depth?: number) => Promise<EvaluationResult | null>;

export interface UseMoveAnalysisReturn {
  analyses: Record<number, MoveAnalysis>; // keyed by ply index (0 = White's first move)
  lastMoveRating: MoveRating | null;
  analyzeMove: (
    ply: number,
    fenBefore: string,
    fenAfter: string,
    move: string,
    from: string,
    to: string,
    getEvaluation: GetEvaluation
  ) => Promise<MoveAnalysis | null>;
  settings: AnalysisSettings;
  updateSettings: (settings: Partial<AnalysisSettings>) => void;
  clearHistory: () => void;
}

// Classify move based on centipawn loss
function classifyMove(cpLoss: number, isBestMove: boolean): MoveRating {
  // Brilliant: played the best move in a complex position
  // The engine's own pick can still show a cp drop from search noise between the
  // two evaluations, so it is never rated below 'great'
  if (isBestMove) {
    return cpLoss <= 0 ? 'brilliant' : 'great';
  }

  if (cpLoss <= 10) return 'great';
  if (cpLoss <= 30) return 'good';
  if (cpLoss <= 90) return 'inaccuracy';
  if (cpLoss <= 200) return 'mistake';
  return 'blunder';
}

// externalSettings: lets a parent (the Settings panel) own the settings
export function useMoveAnalysis(externalSettings?: AnalysisSettings): UseMoveAnalysisReturn {
  const [analyses, setAnalyses] = useState<Record<number, MoveAnalysis>>({});
  const [lastMoveRating, setLastMoveRating] = useState<MoveRating | null>(null);
  const [ownSettings, setOwnSettings] = useState<AnalysisSettings>(DEFAULT_ANALYSIS_SETTINGS);
  const settings = externalSettings ?? ownSettings;

  const analyzeMove = useCallback(async (
    ply: number,
    fenBefore: string,
    fenAfter: string,
    move: string,
    from: string,
    to: string,
    getEvaluation: GetEvaluation
  ): Promise<MoveAnalysis | null> => {
    if (!settings.enabled) return null;

    try {
      const evalBefore = await getEvaluation(fenBefore, settings.analysisDepth);
      if (!evalBefore) return null;

      const evalAfter = await getEvaluation(fenAfter, settings.analysisDepth);
      if (!evalAfter) return null;

      // UCI scores are from the side to move: before the move that is the mover,
      // after it the opponent, so only the second one is flipped
      const scoreBefore = evalBefore.score;
      const scoreAfter = -evalAfter.score;

      // CP loss = how much worse the position got for the moving player
      const cpLoss = Math.max(0, scoreBefore - scoreAfter);

      // bestMove is UCI and may carry a promotion letter
      const isBestMove = evalBefore.bestMove?.slice(0, 4) === `${from}${to}`;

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

      setAnalyses(prev => ({ ...prev, [ply]: analysis }));
      setLastMoveRating(rating);

      return analysis;
    } catch (error) {
      console.error('Move analysis failed:', error);
      return null;
    }
  }, [settings.enabled, settings.analysisDepth]);

  const updateSettings = useCallback((newSettings: Partial<AnalysisSettings>) => {
    setOwnSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const clearHistory = useCallback(() => {
    setAnalyses({});
    setLastMoveRating(null);
  }, []);

  return {
    analyses,
    lastMoveRating,
    analyzeMove,
    settings,
    updateSettings,
    clearHistory,
  };
}
