'use client';

import { useRouter } from 'next/navigation';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { DelayedContent } from '../components/DelayedContent';
import { Zap, Bot, Users, Clock, BarChart3 } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';

export default function AboutPage() {
  const { t } = useTranslation();
  const router = useRouter();
  
  const handlePlay = () => {
    router.push('/');
  };

  return (
    <DelayedContent delay={1000}>
      <div className="app">
      <Navbar showPlayButton onNewGame={handlePlay} />
      
      <main className="about-page">
        <div className="about-hero">
          <h1>{t('about.title')}</h1>
          <p className="about-subtitle">
            {t('about.subtitle')}
          </p>
        </div>
        
        <section className="about-section">
          <h2>{t('about.features')}</h2>
          <div className="feature-grid">
            <div className="about-feature">
              <Bot size={32} />
              <div className="about-feature-text">
                <h3>{t('dashboard.features.aiOpponent')}</h3>
                <p>{t('dashboard.features.aiDesc')}</p>
              </div>
            </div>
            <div className="about-feature">
              <Users size={32} />
              <div className="about-feature-text">
                <h3>{t('dashboard.features.localPlay')}</h3>
                <p>{t('dashboard.features.localDesc')}</p>
              </div>
            </div>
            <div className="about-feature">
              <Clock size={32} />
              <div className="about-feature-text">
                <h3>{t('gameMode.timeControl')}</h3>
                <p>Bullet, Blitz, Rapid, Classical</p>
              </div>
            </div>
            <div className="about-feature">
              <BarChart3 size={32} />
              <div className="about-feature-text">
                <h3>{t('dashboard.features.analysis')}</h3>
                <p>{t('dashboard.features.analysisDesc')}</p>
              </div>
            </div>
          </div>
        </section>
        
        <section className="about-section">
          <h2>{t('about.technology')}</h2>
          <div className="tech-stack">
            <div className="tech-item">
              <Zap size={24} />
              <div>
                <strong>Next.js 15</strong>
                <span>React framework with App Router</span>
              </div>
            </div>
            <div className="tech-item">
              <Bot size={24} />
              <div>
                <strong>Stockfish.js</strong>
                <span>Chess engine running in WebWorker</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      </div>
    </DelayedContent>
  );
}
