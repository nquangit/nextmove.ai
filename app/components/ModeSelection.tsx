'use client';

import { useState } from 'react';
import { GameMode, PlayerColor } from '../hooks/useChessGame';

export interface GameConfig {
  mode: GameMode;
  humanColor: PlayerColor;
  aiDepth: number;
}

interface ModeSelectionProps {
  onStart: (config: GameConfig) => void;
}

const DIFFICULTY_PRESETS = [
  { name: 'Easy', depth: 3, description: '~1 second' },
  { name: 'Medium', depth: 8, description: '~3 seconds' },
  { name: 'Hard', depth: 12, description: '~8 seconds' },
  { name: 'Expert', depth: 16, description: '~15 seconds' },
];

export function ModeSelection({ onStart }: ModeSelectionProps) {
  const [mode, setMode] = useState<GameMode | null>(null);
  const [humanColor, setHumanColor] = useState<PlayerColor>('w');
  const [selectedDifficulty, setSelectedDifficulty] = useState(1); // Medium by default

  const handleStartGame = () => {
    if (!mode) return;
    
    onStart({
      mode,
      humanColor,
      aiDepth: mode === 'ai' ? DIFFICULTY_PRESETS[selectedDifficulty].depth : 0,
    });
  };

  return (
    <div className="mode-selection">
      <h1 className="mode-title">NextMove.AI</h1>
      <p className="mode-subtitle">Select your game mode</p>

      <div className="mode-buttons">
        <button
          className={`mode-button ${mode === 'ai' ? 'selected' : ''}`}
          onClick={() => setMode('ai')}
        >
          <span className="mode-icon">🤖</span>
          <span className="mode-label">vs AI</span>
          <span className="mode-desc">Play against Stockfish</span>
        </button>
        
        <button
          className={`mode-button ${mode === 'human' ? 'selected' : ''}`}
          onClick={() => setMode('human')}
        >
          <span className="mode-icon">👥</span>
          <span className="mode-label">vs Human</span>
          <span className="mode-desc">Play locally with a friend</span>
        </button>
      </div>

      {mode === 'ai' && (
        <div className="ai-settings">
          <div className="setting-group">
            <label className="setting-label">Difficulty</label>
            <div className="difficulty-options">
              {DIFFICULTY_PRESETS.map((preset, index) => (
                <button
                  key={preset.name}
                  className={`difficulty-btn ${selectedDifficulty === index ? 'selected' : ''}`}
                  onClick={() => setSelectedDifficulty(index)}
                >
                  <span className="difficulty-name">{preset.name}</span>
                  <span className="difficulty-time">{preset.description}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="setting-group">
            <label className="setting-label">Play as</label>
            <div className="color-options">
              <button
                className={`color-btn ${humanColor === 'w' ? 'selected' : ''}`}
                onClick={() => setHumanColor('w')}
              >
                <span className="color-piece">♔</span>
                <span className="color-name">White</span>
              </button>
              <button
                className={`color-btn ${humanColor === 'b' ? 'selected' : ''}`}
                onClick={() => setHumanColor('b')}
              >
                <span className="color-piece">♚</span>
                <span className="color-name">Black</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        className="start-button"
        onClick={handleStartGame}
        disabled={!mode}
      >
        Start Game
      </button>
    </div>
  );
}
