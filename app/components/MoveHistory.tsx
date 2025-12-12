'use client';

import { MoveAnalysis, MoveRating } from '../hooks/useMoveAnalysis';
import { useTranslation } from '../contexts/LanguageContext';

interface MoveHistoryProps {
  moves: MoveAnalysis[];
  onMoveClick?: (index: number) => void;
}

// Chess piece Unicode symbols
const PIECE_SYMBOLS: Record<string, { w: string; b: string }> = {
  p: { w: '♙', b: '♟' },
  n: { w: '♘', b: '♞' },
  b: { w: '♗', b: '♝' },
  r: { w: '♖', b: '♜' },
  q: { w: '♕', b: '♛' },
  k: { w: '♔', b: '♚' },
};

function getPieceFromMove(move: string): { piece: string; color: 'w' | 'b' } {
  // Determine piece from SAN notation
  const firstChar = move[0];
  const isWhiteMove = firstChar === firstChar.toUpperCase() || firstChar === 'O';
  
  if (move.startsWith('O-O')) {
    return { piece: 'k', color: isWhiteMove ? 'w' : 'b' };
  }
  
  const pieceMap: Record<string, string> = { K: 'k', Q: 'q', R: 'r', B: 'b', N: 'n' };
  const piece = pieceMap[firstChar] || 'p';
  
  return { piece, color: isWhiteMove ? 'w' : 'b' };
}

function getRatingInfo(rating: MoveRating): { icon: string; className: string } {
  switch (rating) {
    case 'brilliant': return { icon: '💎', className: 'brilliant' };
    case 'great': return { icon: '✨', className: 'great' };
    case 'good': return { icon: '✓', className: 'good' };
    case 'inaccuracy': return { icon: '?!', className: 'inaccuracy' };
    case 'mistake': return { icon: '?', className: 'mistake' };
    case 'blunder': return { icon: '??', className: 'blunder' };
  }
}

export function MoveHistory({ moves, onMoveClick }: MoveHistoryProps) {
  const { t } = useTranslation();
  
  if (moves.length === 0) {
    return (
      <div className="move-history">
        <div className="history-header">
          <h3>{t('moveHistory.title')}</h3>
        </div>
        <div className="history-empty">
          <p>-</p>
        </div>
      </div>
    );
  }

  // Group moves into pairs (white, black)
  const movePairs: { moveNum: number; white?: MoveAnalysis; black?: MoveAnalysis }[] = [];
  
  for (let i = 0; i < moves.length; i++) {
    const moveNum = Math.floor(i / 2) + 1;
    if (i % 2 === 0) {
      movePairs.push({ moveNum, white: moves[i] });
    } else {
      movePairs[movePairs.length - 1].black = moves[i];
    }
  }

  return (
    <div className="move-history">
      <div className="history-header">
        <h3>{t('moveHistory.title')}</h3>
        <span className="move-count">{moves.length} {t('moveHistory.moves')}</span>
      </div>
      
      <div className="history-list">
        {[...movePairs].reverse().map((pair, index) => (
          <div key={movePairs.length - 1 - index} className="move-pair">
            <span className="move-number">{pair.moveNum}.</span>
            
            {pair.white && (
              <div 
                className="move-entry white"
                onClick={() => onMoveClick?.(index * 2)}
              >
                <span className="move-piece">
                  {PIECE_SYMBOLS[getPieceFromMove(pair.white.move).piece]?.w || '♙'}
                </span>
                <span className="move-notation">
                  {pair.white.from}→{pair.white.to}
                </span>
                <span className={`move-rating ${getRatingInfo(pair.white.rating).className}`}>
                  {getRatingInfo(pair.white.rating).icon}
                </span>
              </div>
            )}
            
            {pair.black && (
              <div 
                className="move-entry black"
                onClick={() => onMoveClick?.(index * 2 + 1)}
              >
                <span className="move-piece">
                  {PIECE_SYMBOLS[getPieceFromMove(pair.black.move).piece]?.b || '♟'}
                </span>
                <span className="move-notation">
                  {pair.black.from}→{pair.black.to}
                </span>
                <span className={`move-rating ${getRatingInfo(pair.black.rating).className}`}>
                  {getRatingInfo(pair.black.rating).icon}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
