'use client';

import { Move } from 'chess.js';
import { MoveAnalysis, MoveRating } from '../hooks/useMoveAnalysis';
import { useTranslation } from '../contexts/LanguageContext';

interface MoveHistoryProps {
  moves: Move[];
  analyses: Record<number, MoveAnalysis>; // keyed by ply index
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

export function MoveHistory({ moves, analyses }: MoveHistoryProps) {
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
  const movePairs: { moveNum: number; white?: number; black?: number }[] = [];
  
  for (let i = 0; i < moves.length; i++) {
    const moveNum = Math.floor(i / 2) + 1;
    if (i % 2 === 0) {
      movePairs.push({ moveNum, white: i });
    } else {
      movePairs[movePairs.length - 1].black = i;
    }
  }

  const renderMove = (ply: number) => {
    const move = moves[ply];
    const rating = analyses[ply] ? getRatingInfo(analyses[ply].rating) : null;
    return (
      <div key={ply} className={`move-entry ${move.color === 'w' ? 'white' : 'black'}`}>
        <span className="move-piece">{PIECE_SYMBOLS[move.piece][move.color]}</span>
        <span className="move-notation">{move.san}</span>
        {rating && (
          <span className={`move-rating ${rating.className}`}>{rating.icon}</span>
        )}
      </div>
    );
  };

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
            
            {pair.white !== undefined && renderMove(pair.white)}
            {pair.black !== undefined && renderMove(pair.black)}
          </div>
        ))}
      </div>
    </div>
  );
}
