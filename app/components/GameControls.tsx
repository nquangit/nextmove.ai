'use client';

import { Undo2, Flag } from 'lucide-react';
import { PlayerColor, GameStatus } from '../hooks/useChessGame';
import { MoveRating } from '../hooks/useMoveAnalysis';
import { useTranslation } from '../contexts/LanguageContext';

interface GameControlsProps {
  turn: PlayerColor;
  status: GameStatus;
  isThinking: boolean;
  canUndo: boolean;
  isAiMode: boolean;
  humanColor: PlayerColor;
  lastMoveRating?: MoveRating | null;
  onUndo: () => void;
  onResign: () => void;
}

export function GameControls({
  turn,
  status,
  isThinking,
  canUndo,
  isAiMode,
  humanColor,
  lastMoveRating,
  onUndo,
  onResign,
}: GameControlsProps) {
  const { t } = useTranslation();
  const isGameOver = ['checkmate', 'stalemate', 'threefold', 'insufficient', 'fifty-move', 'resigned', 'timeout'].includes(status);
  const isHumanTurn = !isAiMode || turn === humanColor;
  
  const getStatusText = () => {
    switch (status) {
      case 'checkmate':
        return turn === 'w' ? `${t('gameOver.blackWins')} ${t('gameOver.byCheckmate')}` : `${t('gameOver.whiteWins')} ${t('gameOver.byCheckmate')}`;
      case 'check':
        return t('game.check');
      default:
        return turn === 'w' ? t('game.whiteToMove') : t('game.blackToMove');
    }
  };

  const getRatingLabel = (rating: MoveRating) => {
    switch (rating) {
      case 'brilliant': return { icon: '💎', label: t('ratings.brilliant') };
      case 'great': return { icon: '✨', label: t('ratings.great') };
      case 'good': return { icon: '✓', label: t('ratings.good') };
      case 'inaccuracy': return { icon: '?!', label: t('ratings.inaccuracy') };
      case 'mistake': return { icon: '?', label: t('ratings.mistake') };
      case 'blunder': return { icon: '??', label: t('ratings.blunder') };
    }
  };
  
  return (
    <div className="game-controls">
      <div className="game-status">
        <div className={`turn-indicator ${turn === 'w' ? 'white' : 'black'}`}>
          <span className="turn-piece">{turn === 'w' ? '♔' : '♚'}</span>
        </div>
        <div className="status-info">
          <span className={`status-text ${status === 'check' ? 'check' : ''} ${isGameOver ? 'game-over' : ''}`}>
            {getStatusText()}
          </span>
          {lastMoveRating && (
            <span className={`move-rating-badge ${lastMoveRating}`}>
              {getRatingLabel(lastMoveRating).icon} {getRatingLabel(lastMoveRating).label}
            </span>
          )}
        </div>
      </div>

      <div className="control-buttons">
        <button
          className="control-btn undo-btn"
          onClick={onUndo}
          disabled={!canUndo || isThinking || isGameOver || (!isHumanTurn && isAiMode)}
          title={t('common.undo')}
        >
          <Undo2 size={16} />
          <span className="btn-text">{t('common.undo')}</span>
        </button>

        {!isGameOver && isAiMode && (
          <button
            className="control-btn resign-btn"
            onClick={onResign}
            disabled={isThinking}
            title={t('common.resign')}
          >
            <Flag size={16} />
            <span className="btn-text">{t('common.resign')}</span>
          </button>
        )}
      </div>
    </div>
  );
}
