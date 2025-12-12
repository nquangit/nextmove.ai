'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { GameConfig, GameModeModal } from '../components/GameModeModal';
import { ChessGame } from '../components/ChessGame';
import { Navbar } from '../components/Navbar';
import { Settings } from '../components/Settings';
import { ConfirmModal } from '../components/ConfirmModal';
import { DelayedContent } from '../components/DelayedContent';
import { useMoveAnalysis } from '../hooks/useMoveAnalysis';

export default function PlayPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [gameConfig, setGameConfig] = useState<GameConfig | null>(null);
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
        timeControl: { name: 'Rapid', initialTime: 600000, increment: 0 },
      });
      setShowModeModal(false);
    }
  }, [searchParams]);

  const handleStartGame = (config: GameConfig) => {
    setGameConfig(config);
    setShowModeModal(false);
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

  const handleRematch = () => {
    // Keep same config
    if (gameConfig) {
      setGameConfig({ ...gameConfig });
    }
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
        {gameConfig ? (
          <ChessGame 
            config={gameConfig} 
            onBackToMenu={handleBackToMenu}
            onNewGame={handleNewGame}
            onResignComplete={() => setShowModeModal(true)}
          />
        ) : (
          <div className="waiting-for-game">
            <p>Select game options to start playing...</p>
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
          title="Start New Game?"
          message="Your current game will be abandoned. Are you sure you want to start a new game?"
          confirmText="New Game"
          cancelText="Continue Playing"
          variant="warning"
          onConfirm={handleConfirmNewGame}
          onCancel={() => setShowConfirmNewGame(false)}
        />
      )}
      </div>
    </DelayedContent>
  );
}
