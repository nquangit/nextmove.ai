'use client';

import { AnalysisSettings } from '../hooks/useMoveAnalysis';

interface SettingsProps {
  settings: AnalysisSettings;
  onUpdate: (settings: Partial<AnalysisSettings>) => void;
  onClose: () => void;
}

export function Settings({ settings, onUpdate, onClose }: SettingsProps) {
  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-modal" onClick={e => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="settings-close" onClick={onClose}>✕</button>
        </div>
        
        <div className="settings-content">
          <div className="settings-section">
            <h3>Move Analysis</h3>
            
            <label className="settings-toggle">
              <span>Enable move ratings</span>
              <input
                type="checkbox"
                checked={settings.enabled}
                onChange={e => onUpdate({ enabled: e.target.checked })}
              />
              <span className="toggle-slider"></span>
            </label>
            
            <label className="settings-toggle">
              <span>Auto-analyze moves</span>
              <input
                type="checkbox"
                checked={settings.autoAnalyze}
                onChange={e => onUpdate({ autoAnalyze: e.target.checked })}
                disabled={!settings.enabled}
              />
              <span className="toggle-slider"></span>
            </label>
            
            <div className="settings-slider">
              <span>Analysis depth: {settings.analysisDepth}</span>
              <input
                type="range"
                min="6"
                max="20"
                value={settings.analysisDepth}
                onChange={e => onUpdate({ analysisDepth: parseInt(e.target.value) })}
                disabled={!settings.enabled}
              />
              <div className="slider-labels">
                <span>Fast</span>
                <span>Deep</span>
              </div>
            </div>
          </div>
          
          <div className="settings-info">
            <h4>Move Ratings</h4>
            <div className="rating-legend">
              <span className="rating-item brilliant">🟦 Brilliant</span>
              <span className="rating-item great">🟩 Great</span>
              <span className="rating-item good">🟢 Good</span>
              <span className="rating-item inaccuracy">🟨 Inaccuracy</span>
              <span className="rating-item mistake">🟧 Mistake</span>
              <span className="rating-item blunder">🔴 Blunder</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
