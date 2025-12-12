'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Dashboard } from './components/Dashboard';
import { DelayedContent } from './components/DelayedContent';
import { GameModeModal, GameConfig } from './components/GameModeModal';
import { Settings } from './components/Settings';
import { useMoveAnalysis } from './hooks/useMoveAnalysis';

export default function Home() {
  const router = useRouter();
  const [showModeModal, setShowModeModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  const { settings: analysisSettings, updateSettings: updateAnalysisSettings } = useMoveAnalysis();

  const handleStartGame = (config: GameConfig) => {
    // Store config in sessionStorage and navigate to /play
    sessionStorage.setItem('gameConfig', JSON.stringify(config));
    router.push('/play');
  };

  const handlePlay = () => {
    setShowModeModal(true);
  };

  return (
    <DelayedContent delay={1000}>
      <div className="app">
      <Navbar 
        onNewGame={handlePlay}
        onOpenSettings={() => setShowSettings(true)}
      />
      
      <main className="main-content">
        <Dashboard onStartGame={handlePlay} />
      </main>
      
      {showModeModal && (
        <GameModeModal 
          onStart={handleStartGame}
          onClose={() => setShowModeModal(false)}
        />
      )}
      
      {showSettings && (
        <Settings
          settings={analysisSettings}
          onUpdate={updateAnalysisSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
      
      <Footer />
    </div>
    </DelayedContent>
  );
}
