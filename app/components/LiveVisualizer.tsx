'use client';

import { Mic, MicOff, Wifi, WifiOff, Volume2 } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';

interface LiveVisualizerProps {
  isConnected: boolean;
  isRecording: boolean;
  onDisconnect: () => void;
  error: string | null;
}

export function LiveVisualizer({
  isConnected,
  isRecording,
  onDisconnect,
  error
}: LiveVisualizerProps) {
  const { t } = useTranslation();

  return (
    <div className="live-visualizer">
      <div className="live-status-container">
        {isConnected ? (
          <div className="status-badge connected">
            <Wifi size={16} />
            <span>{t('live.connected') || 'Live Connected'}</span>
          </div>
        ) : (
          <div className="status-badge disconnected">
            <WifiOff size={16} />
            <span>{t('live.disconnected') || 'Disconnected'}</span>
          </div>
        )}
      </div>

      <div className="live-active-area">
        {isConnected ? (
          <div className={`listening-indicator ${isRecording ? 'active' : ''}`}>
            <div className="pulse-ring ring-1"></div>
            <div className="pulse-ring ring-2"></div>
            <div className="pulse-ring ring-3"></div>
            <div className="mic-icon">
                <Mic size={32} />
            </div>
            <p className="listening-text">
                {isRecording ? (t('live.listening') || 'Listening...') : (t('live.speaking') || 'AI Speaking...')}
            </p>
          </div>
        ) : (
          <div className="connect-prompt">
            <p>{error ? `Error: ${error}` : (t('live.readyToConnect') || 'Ready to connect')}</p>
          </div>
        )}
      </div>

      <button 
        className="end-session-btn"
        onClick={onDisconnect}
      >
        <MicOff size={18} />
        {t('live.endSession') || 'End Live Session'}
      </button>

      <style jsx>{`
        .live-visualizer {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          padding: 2rem;
          background: linear-gradient(180deg, var(--card-bg) 0%, rgba(0,0,0,0.2) 100%);
          border-radius: 12px;
          color: var(--foreground);
        }

        .status-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .status-badge.connected {
          background: rgba(74, 222, 128, 0.2);
          color: #4ade80;
        }

        .status-badge.disconnected {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }

        .live-active-area {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
        }

        .listening-indicator {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1.5rem;
        }

        .mic-icon {
            z-index: 10;
            background: var(--primary);
            color: black;
            padding: 1.5rem;
            border-radius: 50%;
            box-shadow: 0 0 20px rgba(74, 222, 128, 0.4);
        }

        .listening-text {
            font-size: 1.1rem;
            font-weight: 500;
            animation: fadePulse 2s infinite;
        }

        .pulse-ring {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            border-radius: 50%;
            border: 2px solid var(--primary);
            opacity: 0;
            top: 2.2rem; /* visually center around mic icon which is ~64px + padding */
        }
        
        .listening-indicator.active .pulse-ring {
            animation: ripple 2s infinite;
        }

        .ring-1 { animation-delay: 0s; }
        .ring-2 { animation-delay: 0.6s; }
        .ring-3 { animation-delay: 1.2s; }

        @keyframes ripple {
            0% { width: 60px; height: 60px; opacity: 0.8; }
            100% { width: 200px; height: 200px; opacity: 0; }
        }

        @keyframes fadePulse {
            0%, 100% { opacity: 0.6; }
            50% { opacity: 1; }
        }

        .end-session-btn {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 0.75rem 1.5rem;
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid var(--card-border);
            border-radius: 8px;
            color: var(--foreground);
            cursor: pointer;
            transition: all 0.2s;
        }

        .end-session-btn:hover {
            background: rgba(239, 68, 68, 0.2);
            border-color: #ef4444;
            color: #ef4444;
        }
      `}</style>
    </div>
  );
}
