'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings, Sun, Moon, Info, Gamepad2, Languages, GraduationCap } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ConfirmModal } from './ConfirmModal';
import { useTranslation } from '../contexts/LanguageContext';

interface NavbarProps {
  onNewGame?: () => void;
  onOpenSettings?: () => void;
  showPlayButton?: boolean;
  isGameActive?: boolean;
  onGoHome?: () => void;
}

export function Navbar({ 
  onNewGame, 
  onOpenSettings, 
  showPlayButton = true,
  isGameActive = false,
  onGoHome,
}: NavbarProps) {
  const { t, language, setLanguage } = useTranslation();
  const [isDark, setIsDark] = useState(true);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  const pathname = usePathname();
  
  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('chess-theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    }
  }, []);
  
  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('chess-theme', newTheme ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', newTheme ? 'dark' : 'light');
  };

  const toggleLanguage = () => {
    setLanguage(language === 'vi' ? 'en' : 'vi');
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === '/play' && isGameActive) {
      e.preventDefault();
      setShowLeaveConfirm(true);
    }
  };

  const handleConfirmLeave = () => {
    setShowLeaveConfirm(false);
    if (onGoHome) {
      onGoHome();
    } else {
      window.location.href = '/';
    }
  };

  const handleAboutClick = (e: React.MouseEvent) => {
    if (pathname === '/play' && isGameActive) {
      e.preventDefault();
      setShowLeaveConfirm(true);
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <Link href="/" className="navbar-brand" onClick={handleLogoClick}>
            <span className="navbar-title">{t('navbar.title')}</span>
          </Link>
          
          <div className="navbar-links">
            {showPlayButton && onNewGame && (
              <button className="nav-link play-link" onClick={onNewGame}>
                <Gamepad2 size={18} />
                <span>{t('common.play')}</span>
              </button>
            )}
            <Link href="/learn" className="nav-link" onClick={handleAboutClick}>
              <GraduationCap size={18} />
              <span>{t('navbar.learn')}</span>
            </Link>
            <Link href="/about" className="nav-link" onClick={handleAboutClick}>
              <Info size={18} />
              <span>{t('common.about')}</span>
            </Link>
          </div>
        </div>
        
        <div className="navbar-actions">
          <button 
            className="nav-btn language-toggle" 
            onClick={toggleLanguage}
            title={language === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
          >
            <Languages size={20} />
            <span className="lang-code">{language.toUpperCase()}</span>
          </button>

          <button 
            className="nav-btn theme-toggle" 
            onClick={toggleTheme}
            title={isDark ? t('common.lightMode') : t('common.darkMode')}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          {onOpenSettings && (
            <button className="nav-btn settings" onClick={onOpenSettings} title={t('common.settings')}>
              <Settings size={20} />
            </button>
          )}
        </div>
      </nav>

      {showLeaveConfirm && (
        <ConfirmModal
          title={t('confirm.leaveGame')}
          message={t('confirm.leaveMessage')}
          confirmText={t('common.leave')}
          cancelText={t('common.stay')}
          variant="warning"
          onConfirm={handleConfirmLeave}
          onCancel={() => setShowLeaveConfirm(false)}
        />
      )}
    </>
  );
}
