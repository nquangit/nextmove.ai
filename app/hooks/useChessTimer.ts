'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { PlayerColor } from './useChessGame';

export interface TimeControl {
  name: string;
  initialTime: number; // in seconds
  increment: number;   // in seconds
}

export const TIME_PRESETS: TimeControl[] = [
  { name: 'No Timer', initialTime: 0, increment: 0 },
  { name: 'Bullet 1+0', initialTime: 60, increment: 0 },
  { name: 'Bullet 2+1', initialTime: 120, increment: 1 },
  { name: 'Blitz 3+0', initialTime: 180, increment: 0 },
  { name: 'Blitz 3+2', initialTime: 180, increment: 2 },
  { name: 'Blitz 5+0', initialTime: 300, increment: 0 },
  { name: 'Blitz 5+3', initialTime: 300, increment: 3 },
  { name: 'Rapid 10+0', initialTime: 600, increment: 0 },
  { name: 'Rapid 15+10', initialTime: 900, increment: 10 },
  { name: 'Classical 30+0', initialTime: 1800, increment: 0 },
];

export interface TimerState {
  whiteTime: number;  // milliseconds remaining
  blackTime: number;  // milliseconds remaining
  activePlayer: PlayerColor | null;
  isRunning: boolean;
  isExpired: PlayerColor | null; // which player ran out of time
}

interface UseChessTimerOptions {
  initialTime: number;  // seconds
  increment: number;    // seconds
  onTimeExpired?: (player: PlayerColor) => void;
}

export interface UseChessTimerReturn {
  timerState: TimerState;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  switchPlayer: (increment?: boolean) => void;
  setActivePlayer: (player: PlayerColor) => void;
  formatTime: (ms: number) => string;
  isEnabled: boolean;
}

export function useChessTimer(options: UseChessTimerOptions): UseChessTimerReturn {
  const { initialTime, increment, onTimeExpired } = options;
  const isEnabled = initialTime > 0;
  
  const [timerState, setTimerState] = useState<TimerState>({
    whiteTime: initialTime * 1000,
    blackTime: initialTime * 1000,
    activePlayer: null,
    isRunning: false,
    isExpired: null,
  });
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastTickRef = useRef<number>(0);
  
  // Clear interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);
  
  // Timer tick logic
  useEffect(() => {
    if (!isEnabled || !timerState.isRunning || !timerState.activePlayer || timerState.isExpired) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }
    
    lastTickRef.current = Date.now();
    
    intervalRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed = now - lastTickRef.current;
      lastTickRef.current = now;
      
      setTimerState(prev => {
        if (!prev.activePlayer || prev.isExpired) return prev;
        
        const timeKey = prev.activePlayer === 'w' ? 'whiteTime' : 'blackTime';
        const newTime = Math.max(0, prev[timeKey] - elapsed);
        
        if (newTime === 0) {
          onTimeExpired?.(prev.activePlayer);
          return {
            ...prev,
            [timeKey]: 0,
            isRunning: false,
            isExpired: prev.activePlayer,
          };
        }
        
        return {
          ...prev,
          [timeKey]: newTime,
        };
      });
    }, 100);
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isEnabled, timerState.isRunning, timerState.activePlayer, timerState.isExpired, onTimeExpired]);
  
  const startTimer = useCallback(() => {
    if (!isEnabled) return;
    setTimerState(prev => ({
      ...prev,
      isRunning: true,
      activePlayer: prev.activePlayer || 'w',
    }));
  }, [isEnabled]);
  
  const pauseTimer = useCallback(() => {
    setTimerState(prev => ({
      ...prev,
      isRunning: false,
    }));
  }, []);
  
  const resetTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setTimerState({
      whiteTime: initialTime * 1000,
      blackTime: initialTime * 1000,
      activePlayer: null,
      isRunning: false,
      isExpired: null,
    });
  }, [initialTime]);
  
  const switchPlayer = useCallback((applyIncrement = true) => {
    if (!isEnabled) return;
    
    setTimerState(prev => {
      if (!prev.activePlayer) return prev;
      
      const newActivePlayer: PlayerColor = prev.activePlayer === 'w' ? 'b' : 'w';
      const incrementMs = applyIncrement ? increment * 1000 : 0;
      
      // Add increment to the player who just moved
      const timeKey = prev.activePlayer === 'w' ? 'whiteTime' : 'blackTime';
      
      return {
        ...prev,
        activePlayer: newActivePlayer,
        [timeKey]: prev[timeKey] + incrementMs,
      };
    });
  }, [isEnabled, increment]);
  
  const setActivePlayer = useCallback((player: PlayerColor) => {
    setTimerState(prev => ({
      ...prev,
      activePlayer: player,
    }));
  }, []);
  
  const formatTime = useCallback((ms: number): string => {
    const totalSeconds = Math.ceil(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return `${hours}:${mins.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }, []);
  
  return {
    timerState,
    startTimer,
    pauseTimer,
    resetTimer,
    switchPlayer,
    setActivePlayer,
    formatTime,
    isEnabled,
  };
}
