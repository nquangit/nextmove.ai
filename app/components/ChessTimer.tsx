'use client';

import { PlayerColor } from '../hooks/useChessGame';
import { TimerState } from '../hooks/useChessTimer';

interface ChessTimerProps {
  timerState: TimerState;
  formatTime: (ms: number) => string;
  isEnabled: boolean;
  boardOrientation: 'white' | 'black';
  position: 'top' | 'bottom';
}

export function ChessTimer({ timerState, formatTime, isEnabled, boardOrientation, position }: ChessTimerProps) {
  if (!isEnabled) return null;
  
  const { whiteTime, blackTime, activePlayer, isExpired } = timerState;
  
  // Top = opponent's timer, Bottom = your timer
  // Based on board orientation
  const player: PlayerColor = position === 'top' 
    ? (boardOrientation === 'white' ? 'b' : 'w')
    : (boardOrientation === 'white' ? 'w' : 'b');
  
  const time = player === 'w' ? whiteTime : blackTime;
  const isActive = activePlayer === player;
  const hasExpired = isExpired === player;
  const isLowTime = time < 30000;
  const isCritical = time < 10000;
  
  return (
    <div 
      className={`player-timer ${position} ${player === 'w' ? 'white-player' : 'black-player'} ${isActive ? 'active' : ''} ${hasExpired ? 'expired' : ''} ${isLowTime ? 'low' : ''} ${isCritical ? 'critical' : ''}`}
    >
      <div className="player-info">
        <span className="player-piece">{player === 'w' ? '♔' : '♚'}</span>
        <span className="player-name">{player === 'w' ? 'White' : 'Black'}</span>
      </div>
      <div className="player-time">
        {formatTime(time)}
      </div>
    </div>
  );
}
