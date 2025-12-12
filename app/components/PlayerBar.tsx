'use client';

import { PlayerColor } from '../hooks/useChessGame';
import { TimerState } from '../hooks/useChessTimer';

interface PlayerBarProps {
  player: PlayerColor;
  name: string;
  timerState: TimerState;
  formatTime: (ms: number) => string;
  timerEnabled: boolean;
  isActive: boolean;
  capturedPieces?: string[];
}

export function PlayerBar({
  player,
  name,
  timerState,
  formatTime,
  timerEnabled,
  isActive,
  capturedPieces = [],
}: PlayerBarProps) {
  const time = player === 'w' ? timerState.whiteTime : timerState.blackTime;
  const isExpired = timerState.isExpired === player;
  const isLowTime = time < 30000;
  const isCritical = time < 10000;
  
  return (
    <div className={`player-bar ${player === 'w' ? 'white' : 'black'} ${isActive ? 'active' : ''}`}>
      <div className="player-bar-left">
        <div className={`player-avatar ${player}`}>
          {player === 'w' ? '♔' : '♚'}
        </div>
        <div className="player-info">
          <span className="player-name">{name}</span>
          {capturedPieces.length > 0 && (
            <div className="captured-pieces">
              {capturedPieces.map((piece, i) => (
                <span key={i} className="captured-piece">{piece}</span>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {timerEnabled && (
        <div className={`player-bar-timer ${isExpired ? 'expired' : ''} ${isLowTime ? 'low' : ''} ${isCritical ? 'critical' : ''}`}>
          {formatTime(time)}
        </div>
      )}
    </div>
  );
}
