'use client';

import { AnalysisSettings } from '../hooks/useMoveAnalysis';
import { useTranslation } from '../contexts/LanguageContext';

interface SettingsProps {
  settings: AnalysisSettings;
  onUpdate: (settings: Partial<AnalysisSettings>) => void;
  onClose: () => void;
}

export function Settings({ settings, onUpdate, onClose }: SettingsProps) {
  const { t } = useTranslation();

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={e => e.stopPropagation()}>
        <div className="settings-header">
          <h2>{t('settings.title')}</h2>
          <button className="settings-close" onClick={onClose} aria-label={t('aiAssistant.close')}>✕</button>
        </div>

        <div className="settings-content">
          <div className="settings-section">
            <h3>{t('settings.moveAnalysis')}</h3>

            <label className="settings-toggle">
              <span>{t('settings.enableRatings')}</span>
              <input
                type="checkbox"
                checked={settings.enabled}
                onChange={e => onUpdate({ enabled: e.target.checked })}
              />
              <span className="toggle-slider"></span>
            </label>

            <label className="settings-toggle">
              <span>{t('settings.autoAnalyze')}</span>
              <input
                type="checkbox"
                checked={settings.autoAnalyze}
                onChange={e => onUpdate({ autoAnalyze: e.target.checked })}
                disabled={!settings.enabled}
              />
              <span className="toggle-slider"></span>
            </label>

            <label className="settings-toggle">
              <span>{t('settings.showBestMove')}</span>
              <input
                type="checkbox"
                checked={settings.showBestMove}
                onChange={e => onUpdate({ showBestMove: e.target.checked })}
              />
              <span className="toggle-slider"></span>
            </label>

            <label className="settings-toggle">
              <span>{t('settings.autoCoach')}</span>
              <input
                type="checkbox"
                checked={settings.autoCoach}
                onChange={e => onUpdate({ autoCoach: e.target.checked })}
              />
              <span className="toggle-slider"></span>
            </label>
            <p className="settings-hint">{t('settings.autoCoachHint')}</p>

            <div className="settings-slider">
              <span>{t('settings.depth')}: {settings.analysisDepth}</span>
              <input
                type="range"
                min="6"
                max="20"
                value={settings.analysisDepth}
                onChange={e => onUpdate({ analysisDepth: parseInt(e.target.value) })}
                disabled={!settings.enabled}
              />
              <div className="slider-labels">
                <span>{t('settings.fast')}</span>
                <span>{t('settings.deep')}</span>
              </div>
            </div>
          </div>

          <div className="settings-info">
            <h4>{t('settings.ratingsLegend')}</h4>
            <div className="rating-legend">
              <span className="rating-item brilliant">💎 {t('ratings.brilliant')}</span>
              <span className="rating-item great">✨ {t('ratings.great')}</span>
              <span className="rating-item good">✓ {t('ratings.good')}</span>
              <span className="rating-item inaccuracy">?! {t('ratings.inaccuracy')}</span>
              <span className="rating-item mistake">? {t('ratings.mistake')}</span>
              <span className="rating-item blunder">?? {t('ratings.blunder')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
