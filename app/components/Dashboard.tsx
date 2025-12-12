'use client';

import { Play, Bot, Users, BarChart3 } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';

interface DashboardProps {
  onStartGame: () => void;
}

export function Dashboard({ onStartGame }: DashboardProps) {
  const { t } = useTranslation();
  
  return (
    <div className="dashboard">
      <div className="dashboard-hero">
        <h1 className="dashboard-title">
          <span className="chess-icon">♟</span>
          {t('dashboard.title')}
        </h1>
        <p className="dashboard-subtitle">
          {t('dashboard.subtitle')}
        </p>
      </div>
      
      <div className="dashboard-actions">
        <button className="dashboard-btn primary" onClick={onStartGame}>
          <Play size={20} />
          <span>{t('dashboard.startPlaying')}</span>
        </button>
      </div>
      
      <div className="dashboard-features">
        <div className="feature-card">
          <span className="feature-icon"><Bot size={28} /></span>
          <h3>{t('dashboard.features.aiOpponent')}</h3>
          <p>{t('dashboard.features.aiDesc')}</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon"><Users size={28} /></span>
          <h3>{t('dashboard.features.localPlay')}</h3>
          <p>{t('dashboard.features.localDesc')}</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon"><BarChart3 size={28} /></span>
          <h3>{t('dashboard.features.analysis')}</h3>
          <p>{t('dashboard.features.analysisDesc')}</p>
        </div>
      </div>
    </div>
  );
}
