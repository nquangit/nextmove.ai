'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { GameConfig, GameModeModal } from '../components/GameModeModal';
import { ChessGame } from '../components/ChessGame';
import { FreePlayBoard } from '../components/FreePlayBoard';
import { TIME_PRESETS } from '../hooks/useChessTimer';
import { Navbar } from '../components/Navbar';
import { Settings } from '../components/Settings';
import { ConfirmModal } from '../components/ConfirmModal';
import { DelayedContent } from '../components/DelayedContent';
import { useMoveAnalysis } from '../hooks/useMoveAnalysis';
import { useTranslation } from '../contexts/LanguageContext';

export default function PlayPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  
  const [gameConfig, setGameConfig] = useState<GameConfig | null>(null);
  const [gameId, setGameId] = useState(0);
  const [showModeModal, setShowModeModal] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showConfirmNewGame, setShowConfirmNewGame] = useState(false);
  
  const { settings: analysisSettings, updateSettings: updateAnalysisSettings } = useMoveAnalysis();

  // Check for stored config (from homepage) or quick mode
  useEffect(() => {
    // First check sessionStorage for config from homepage
    const storedConfig = sessionStorage.getItem('gameConfig');
    if (storedConfig) {
      try {
        const config = JSON.parse(storedConfig);
        setGameConfig(config);
        setShowModeModal(false);
        sessionStorage.removeItem('gameConfig');
        return;
      } catch (e) {
        console.error('Failed to parse game config:', e);
      }
    }
    
    // Check for quick mode via URL param
    const mode = searchParams.get('mode');
    if (mode === 'quick') {
      setGameConfig({
        mode: 'ai',
        humanColor: 'w',
        aiDepth: 10,
        timeControl: { name: 'Rapid', initialTime: 600, increment: 0 },
      });
      setShowModeModal(false);
    }
  }, [searchParams]);

  const handleStartGame = (config: GameConfig) => {
    setGameConfig(config);
    // A new key remounts ChessGame so the board, clocks and engines start fresh
    setGameId(id => id + 1);
    setShowModeModal(false);
  };

  // Free play hands over a position: the user takes the side to move against the AI
  const handlePlayFromPosition = (fen: string) => {
    handleStartGame({
      mode: 'ai',
      humanColor: fen.split(' ')[1] === 'b' ? 'b' : 'w',
      aiDepth: 8,
      aiSkill: 8,
      timeControl: TIME_PRESETS[0],
      startFen: fen,
    });
  };

  const handleNewGame = () => {
    if (gameConfig) {
      setShowConfirmNewGame(true);
    } else {
      setShowModeModal(true);
    }
  };

  const handleConfirmNewGame = () => {
    setShowConfirmNewGame(false);
    setShowModeModal(true);
  };

  const handleBackToMenu = () => {
    router.push('/');
  };

  const handleCloseModal = () => {
    if (!gameConfig) {
      router.push('/');
    } else {
      setShowModeModal(false);
    }
  };

  return (
    <DelayedContent delay={1000}>
      <div className="app">
      <Navbar 
        onNewGame={handleNewGame}
        onOpenSettings={() => setShowSettings(true)}
        isGameActive={!!gameConfig && !showModeModal}
        onGoHome={handleBackToMenu}
      />
      
      <main className="main-content">
        {gameConfig?.mode === 'free' ? (
          <FreePlayBoard onPlayFromPosition={handlePlayFromPosition} />
        ) : gameConfig ? (
          <ChessGame
            key={gameId}
            config={gameConfig}
            analysisSettings={analysisSettings}
            onBackToMenu={handleBackToMenu}
            onNewGame={handleNewGame}
          />
        ) : (
          <div className="waiting-for-game">
            <p>{t('game.waitingForConfig')}</p>
          </div>
        )}
      </main>
      
      {showModeModal && (
        <GameModeModal 
          onStart={handleStartGame}
          onClose={handleCloseModal}
        />
      )}
      
      {showSettings && (
        <Settings
          settings={analysisSettings}
          onUpdate={updateAnalysisSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
      
      {showConfirmNewGame && (
        <ConfirmModal
          title={t('confirm.newGame')}
          message={t('confirm.newGameMessage')}
          confirmText={t('common.newGame')}
          cancelText={t('confirm.continuePlaying')}
          variant="warning"
          onConfirm={handleConfirmNewGame}
          onCancel={() => setShowConfirmNewGame(false)}
        />
      )}
      </div>
    </DelayedContent>
  );
}
