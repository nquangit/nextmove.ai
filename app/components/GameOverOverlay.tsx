'use client';

import { Trophy, Flag, Clock, Handshake, RotateCcw, Home } from 'lucide-react';
import { PlayerColor, GameEndReason } from '../hooks/useChessGame';
import { useTranslation } from '../contexts/LanguageContext';

interface GameOverOverlayProps {
  isVisible: boolean;
  winner: PlayerColor | null;
  endReason: GameEndReason | null;
  humanColor?: PlayerColor;
  onRematch: () => void;
  onNewGame: () => void;
  onGoHome: () => void;
}

export function GameOverOverlay({
  isVisible,
  winner,
  endReason,
  humanColor,
  onRematch,
  onNewGame,
  onGoHome,
}: GameOverOverlayProps) {
  const { t } = useTranslation();
  
  if (!isVisible) return null;
  
  const isDraw = endReason && ['stalemate', 'threefold', 'insufficient', 'fifty-move', 'draw'].includes(endReason);
  const isHumanWinner = humanColor && winner === humanColor;
  
  // Get title based on result
  const getTitle = () => {
    if (isDraw) return t('gameOver.draw');
    if (isHumanWinner) return t('gameOver.victory');
    if (humanColor) return t('gameOver.defeat');
    return winner === 'w' ? t('gameOver.whiteWins') : t('gameOver.blackWins');
  };
  
  // Get subtitle (reason)
  const getSubtitle = () => {
    if (!endReason) return '';
    switch (endReason) {
      case 'checkmate': return t('gameOver.byCheckmate');
      case 'resigned': return t('gameOver.byResignation');
      case 'timeout': return t('gameOver.byTimeout');
      case 'stalemate': return t('gameOver.byStalemate');
      case 'threefold': return t('gameOver.byThreefold');
      case 'insufficient': return t('gameOver.byInsufficient');
      case 'fifty-move': return t('gameOver.byFiftyMove');
      default: return '';
    }
  };
  
  // Get icon
  const getIcon = () => {
    if (isDraw) return <Handshake size={48} />;
    if (endReason === 'checkmate') return <Trophy size={48} />;
    if (endReason === 'resigned') return <Flag size={48} />;
    if (endReason === 'timeout') return <Clock size={48} />;
    return <Trophy size={48} />;
  };
  
  // Get result class for styling
  const resultClass = isDraw ? 'draw' : isHumanWinner ? 'victory' : humanColor ? 'defeat' : 'neutral';
  
  return (
    <div className="game-over-overlay">
      <div className={`game-over-content ${resultClass}`}>
        <div className="game-over-icon">
          {getIcon()}
        </div>
        
        <h2 className="game-over-title">{getTitle()}</h2>
        <p className="game-over-subtitle">{getSubtitle()}</p>
        
        <div className="game-over-actions">
          <button className="game-over-btn primary" onClick={onRematch}>
            <RotateCcw size={18} />
            <span>{t('common.rematch')}</span>
          </button>
          
          <button className="game-over-btn secondary" onClick={onNewGame}>
            <Home size={18} />
            <span>{t('common.newGame')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
