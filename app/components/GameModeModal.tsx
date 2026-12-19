'use client';

import { useState } from 'react';
import { Bot, Users, X, Sparkles, Shuffle, Move } from 'lucide-react';
import { GameMode, PlayerColor } from '../hooks/useChessGame';
import { TIME_PRESETS, TimeControl } from '../hooks/useChessTimer';
import { useTranslation } from '../contexts/LanguageContext';

export interface GameConfig {
  mode: GameMode;
  humanColor: PlayerColor;
  aiDepth: number;
  aiSkill?: number; // Stockfish Skill Level 0-20; undefined = full strength
  aiRandomTop?: number; // pick uniformly among the engine's top N moves (weakest level)
  startFen?: string; // custom start position (from free play)
  timeControl: TimeControl;
}

interface GameModeModalProps {
  onStart: (config: GameConfig) => void;
  onClose: () => void;
}

const DIFFICULTY_PRESETS = [
  // Depth alone keeps the engine strong even at low values; Skill Level makes it actually err.
  // Beginner: Skill Level 0 still lost only ~31cp/move and never blundered (measured), so it
  // plays a random one of its top 6 moves at depth 2 instead: ~170cp/move, ~17% blunders.
  { key: 'beginner', depth: 2, skill: undefined, randomTop: 6, description: '<1s' },
  { key: 'intermediate', depth: 8, skill: 8, description: '<1s' },
  { key: 'advanced', depth: 12, skill: 15, description: '~1s' },
  { key: 'expert', depth: 18, skill: undefined, description: '~1s' },
];

export function GameModeModal({ onStart, onClose }: GameModeModalProps) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<GameMode | null>(null);
  const [humanColor, setHumanColor] = useState<PlayerColor | 'random'>('w');
  const [selectedDifficulty, setSelectedDifficulty] = useState(1);
  const [selectedTimeControl, setSelectedTimeControl] = useState(0);
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => onClose(), 200);
  };

  const handleStartGame = () => {
    if (!mode) return;
    setIsClosing(true);
    setTimeout(() => {
      onStart({
        mode,
        // Resolved once here so the whole game (board orientation, AI side) agrees
        humanColor: humanColor === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : humanColor,
        aiDepth: (mode === 'ai' || mode === 'assistant') ? DIFFICULTY_PRESETS[selectedDifficulty].depth : 0,
        aiSkill: DIFFICULTY_PRESETS[selectedDifficulty].skill,
        aiRandomTop: DIFFICULTY_PRESETS[selectedDifficulty].randomTop,
        timeControl: TIME_PRESETS[selectedTimeControl],
      });
    }, 200);
  };

  return (
    <div className={`modal-overlay ${isClosing ? 'closing' : ''}`} onClick={handleClose}>
      <div className={`modal-content game-mode-modal ${isClosing ? 'closing' : ''}`} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{t('gameMode.title')}</h2>
          <button className="modal-close" onClick={handleClose}><X size={20} /></button>
        </div>
        
        <div className="modal-body">
          <div className="mode-buttons">
            <button
              className={`mode-button ${mode === 'ai' ? 'selected' : ''}`}
              onClick={() => setMode('ai')}
            >
              <span className="mode-icon"><Bot size={32} /></span>
              <span className="mode-label">{t('gameMode.vsAI')}</span>
              <span className="mode-desc">Stockfish</span>
            </button>
            
            <button
              className={`mode-button ${mode === 'human' ? 'selected' : ''}`}
              onClick={() => setMode('human')}
            >
              <span className="mode-icon"><Users size={32} /></span>
              <span className="mode-label">{t('gameMode.vsHuman')}</span>
              <span className="mode-desc">Local</span>
            </button>
            
            <button
              className={`mode-button ${mode === 'assistant' ? 'selected' : ''}`}
              onClick={() => setMode('assistant')}
            >
              <span className="mode-icon"><Sparkles size={32} /></span>
              <span className="mode-label">{t('gameMode.assistant')}</span>
              <span className="mode-desc">{t('gameMode.assistantDesc')}</span>
            </button>

            <button
              className={`mode-button ${mode === 'free' ? 'selected' : ''}`}
              onClick={() => setMode('free')}
            >
              <span className="mode-icon"><Move size={32} /></span>
              <span className="mode-label">{t('gameMode.freePlay')}</span>
              <span className="mode-desc">{t('gameMode.freePlayDesc')}</span>
            </button>
          </div>

          {mode && mode !== 'free' && (
            <div className="settings-section">
              <div className="setting-group">
                <label className="setting-label">⏱️ {t('gameMode.timeControl')}</label>
                <div className="time-control-options">
                  {TIME_PRESETS.map((preset, index) => (
                    <button
                      key={preset.name}
                      className={`time-btn ${selectedTimeControl === index ? 'selected' : ''}`}
                      onClick={() => setSelectedTimeControl(index)}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {(mode === 'ai' || mode === 'assistant') && (
            <div className="ai-settings">
              <div className="setting-group">
                <label className="setting-label">{t('gameMode.difficulty')}</label>
                <div className="difficulty-options">
                  {DIFFICULTY_PRESETS.map((preset, index) => (
                    <button
                      key={preset.key}
                      className={`difficulty-btn ${selectedDifficulty === index ? 'selected' : ''}`}
                      onClick={() => setSelectedDifficulty(index)}
                    >
                      <span className="difficulty-name">{t(`gameMode.${preset.key}`)}</span>
                      <span className="difficulty-time">{preset.description}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="setting-group">
                <label className="setting-label">{t('gameMode.selectColor')}</label>
                <div className="color-options">
                  <button
                    className={`color-btn ${humanColor === 'w' ? 'selected' : ''}`}
                    onClick={() => setHumanColor('w')}
                  >
                    <span className="color-piece">♔</span>
                    <span className="color-name">{t('gameMode.white')}</span>
                  </button>
                  <button
                    className={`color-btn ${humanColor === 'b' ? 'selected' : ''}`}
                    onClick={() => setHumanColor('b')}
                  >
                    <span className="color-piece">♚</span>
                    <span className="color-name">{t('gameMode.black')}</span>
                  </button>
                  <button
                    className={`color-btn ${humanColor === 'random' ? 'selected' : ''}`}
                    onClick={() => setHumanColor('random')}
                  >
                    <span className="color-piece"><Shuffle size={28} /></span>
                    <span className="color-name">{t('gameMode.random')}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="modal-footer">
          <button className="btn-secondary" onClick={handleClose}>{t('common.cancel')}</button>
          <button 
            className="btn-primary" 
            onClick={handleStartGame}
            disabled={!mode}
          >
            {t('gameMode.startGame')}
          </button>
        </div>
      </div>
    </div>
  );
}
