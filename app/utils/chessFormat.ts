import { Chess } from 'chess.js';
import type { EngineLine } from '../hooks/useStockfish';

// UCI moves -> SAN, stopping at the first move that does not apply to the position
export function pvToSan(fen: string, pv: string[]): string {
  const chess = new Chess(fen);
  const san: string[] = [];
  for (const uci of pv) {
    try {
      san.push(chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }).san);
    } catch {
      break;
    }
  }
  return san.join(' ');
}

// Score in pawns from the side to move's view, e.g. "+0.65"; null for mate lines
export function formatPawns(line: EngineLine): string | null {
  if (line.isMate) return null;
  const pawns = line.score / 100;
  return `${pawns >= 0 ? '+' : ''}${pawns.toFixed(2)}`;
}
