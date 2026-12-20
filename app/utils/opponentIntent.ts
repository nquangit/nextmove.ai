import { Chess, type Color, type PieceSymbol, type Square } from 'chess.js';
import type { EngineLine } from '../hooks/useStockfish';

// Rule-based (no LLM) description of what a move does: used for the opponent's last move
// and for the move they threaten if it were their turn again.

const VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const FILES = 'abcdefgh';

export type IntentTag =
  | { kind: 'mate'; n: number }
  | { kind: 'check' }
  | { kind: 'capture'; piece: PieceSymbol; square: Square }
  | { kind: 'promote' }
  | { kind: 'castle' }
  | { kind: 'fork'; targets: { piece: PieceSymbol; square: Square }[] }
  | { kind: 'pin'; pinned: PieceSymbol; pinnedSquare: Square; behind: PieceSymbol }
  | { kind: 'attack'; piece: PieceSymbol; square: Square }
  | { kind: 'gain'; pawns: number };

export interface MoveIntent {
  uci: string;
  san: string;
  tags: IntentTag[]; // empty = quiet move
}

export interface ThreatInfo extends MoveIntent {
  significant: boolean; // false: the opponent gains nothing real by moving again
}

// The same position with the other side to move (a "null move").
// Null when the side to move is in check: passing is impossible then.
export function nullMoveFen(fen: string): string | null {
  try {
    if (new Chess(fen).inCheck()) return null;
  } catch {
    return null;
  }
  const parts = fen.split(' ');
  parts[1] = parts[1] === 'w' ? 'b' : 'w';
  parts[3] = '-'; // en passant belongs to the side that just moved
  return parts.join(' ');
}

const at = (file: number, rank: number) => `${FILES[file]}${rank + 1}` as Square;

// Enemy pieces `side` wins material against: undefended, or attacked by something cheaper
function hanging(chess: Chess, side: Color): Set<Square> {
  const enemy: Color = side === 'w' ? 'b' : 'w';
  const out = new Set<Square>();
  for (const row of chess.board()) {
    for (const p of row) {
      if (!p || p.color !== enemy || p.type === 'k') continue;
      const attackers = chess.attackers(p.square, side);
      if (attackers.length === 0) continue;
      const cheapest = Math.min(...attackers.map(s => VALUE[chess.get(s)!.type]));
      if (chess.attackers(p.square, enemy).length === 0 || cheapest < VALUE[p.type]) out.add(p.square);
    }
  }
  return out;
}

// A slider on `from` pinning an enemy piece to a more valuable one (or the king) behind it
function findPin(chess: Chess, from: Square): IntentTag | null {
  const piece = chess.get(from);
  if (!piece || !'brq'.includes(piece.type)) return null;
  const dirs = [
    ...(piece.type !== 'b' ? [[1, 0], [-1, 0], [0, 1], [0, -1]] : []),
    ...(piece.type !== 'r' ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] : []),
  ];
  const f0 = FILES.indexOf(from[0]);
  const r0 = Number(from[1]) - 1;
  for (const [df, dr] of dirs) {
    const found: { piece: PieceSymbol; square: Square }[] = [];
    for (let f = f0 + df, r = r0 + dr; f >= 0 && f < 8 && r >= 0 && r < 8 && found.length < 2; f += df, r += dr) {
      const sq = at(f, r);
      const p = chess.get(sq);
      if (!p) continue;
      if (p.color === piece.color) break;
      found.push({ piece: p.type, square: sq });
    }
    const [first, second] = found;
    // Only pins worth naming: to the king, or a piece (not a pawn) to a rook/queen worth more
    const worth = second && (second.piece === 'k' || (first.piece !== 'p' && 'rq'.includes(second.piece)));
    if (first && second && worth && first.piece !== 'k' && VALUE[second.piece] > VALUE[first.piece]) {
      return { kind: 'pin', pinned: first.piece, pinnedSquare: first.square, behind: second.piece };
    }
  }
  return null;
}

// What a move (UCI) played from `fen` does. Null if the move is not legal there.
export function describeMove(fen: string, uci: string): MoveIntent | null {
  const chess = new Chess(fen);
  const side = chess.turn();
  const before = hanging(chess, side);
  let move;
  try {
    move = chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  } catch {
    return null;
  }

  const tags: IntentTag[] = [];
  if (chess.isCheckmate()) tags.push({ kind: 'mate', n: 1 });
  else if (chess.inCheck()) tags.push({ kind: 'check' });
  if (move.captured) tags.push({ kind: 'capture', piece: move.captured, square: move.to });
  if (move.promotion) tags.push({ kind: 'promote' });
  if (move.isKingsideCastle() || move.isQueensideCastle()) tags.push({ kind: 'castle' });

  const pin = findPin(chess, move.to);
  // Newly won-able pieces, apart from the one pinned (already described)
  const targets = [...hanging(chess, side)]
    .filter(sq => !before.has(sq) && !(pin?.kind === 'pin' && pin.pinnedSquare === sq))
    .map(sq => ({ piece: chess.get(sq)!.type, square: sq }));
  // A check that also hits a loose piece is a fork too: the king must move first
  if (chess.inCheck() && targets.length >= 1) {
    const king = chess.findPiece({ type: 'k', color: chess.turn() })[0];
    tags.push({ kind: 'fork', targets: [{ piece: 'k', square: king }, ...targets] });
  } else if (targets.length >= 2) tags.push({ kind: 'fork', targets });
  else if (targets.length === 1) tags.push({ kind: 'attack', ...targets[0] });
  if (pin) tags.push(pin);

  return { uci, san: move.san, tags };
}

// The opponent's best move if it were their turn now (`threatLine` searched on nullMoveFen(fen)),
// judged against `best`, the engine's line for the side actually to move.
export function describeThreat(fen: string, best: EngineLine | undefined, threatLine: EngineLine): ThreatInfo | null {
  const nullFen = nullMoveFen(fen);
  const uci = threatLine.pv[0];
  if (!nullFen || !uci) return null;
  const intent = describeMove(nullFen, uci);
  if (!intent) return null;

  if (threatLine.isMate && (threatLine.mateIn ?? 0) > 0) {
    const tags = intent.tags.filter(t => t.kind !== 'mate');
    return { ...intent, tags: [{ kind: 'mate', n: threatLine.mateIn! }, ...tags], significant: true };
  }
  // Both scores from the opponent's view: what passing would cost the side to move
  const baseline = best ? (best.isMate ? Math.sign(-best.score) * 1000 : -best.score) : 0;
  const gain = threatLine.score - baseline;
  // Engine gain decides, not the tags: a "capture" into a defended piece is no threat
  const significant = gain >= 100;
  return {
    ...intent,
    tags: significant ? [...intent.tags, { kind: 'gain', pawns: Math.round(gain / 10) / 10 }] : intent.tags,
    significant,
  };
}
