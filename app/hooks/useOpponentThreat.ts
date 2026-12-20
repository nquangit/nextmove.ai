'use client';

import { useEffect, useState } from 'react';
import type { EngineLine, UseStockfishReturn } from './useStockfish';
import { nullMoveFen } from '../utils/opponentIntent';

// The opponent's best line if it were their turn in `fen` (null-move search).
// Null while searching, when disabled, or when the side to move is in check.
export function useOpponentThreat(
  getTopLines: UseStockfishReturn['getTopLines'],
  fen: string,
  enabled: boolean,
  depth?: number,
): EngineLine | null {
  const nullFen = enabled ? nullMoveFen(fen) : null;
  const [result, setResult] = useState<{ fen: string; line: EngineLine } | null>(null);
  // Depend on the stable callback, not the engine object (a new object every render)
  useEffect(() => {
    if (!nullFen) return;
    let cancelled = false;
    getTopLines(nullFen, 1, depth).then(lines => {
      if (!cancelled && lines?.[0]) setResult({ fen: nullFen, line: lines[0] });
    });
    return () => { cancelled = true; };
  }, [nullFen, getTopLines, depth]);
  return result && result.fen === nullFen ? result.line : null;
}
