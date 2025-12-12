'use client';

import { useEffect, useRef } from 'react';
import { MicOff, Wifi, WifiOff } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';

interface LiveVisualizerProps {
  isConnected: boolean;
  isRecording: boolean;
  onDisconnect: () => void;
  error: string | null;
  volumeRef: React.MutableRefObject<number>;
}

export function LiveVisualizer({
  isConnected,
  isRecording,
  onDisconnect,
  error,
  volumeRef
}: LiveVisualizerProps) {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isConnected) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    
    // Wave configuration
    const waveCount = 3;
    const baseColor = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#4ade80';

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;
      const volume = volumeRef?.current ?? 0; // 0 to 1
      
      // Smooth decay could be handled here or rely on source smoothing
      // For now, raw volume

      ctx.clearRect(0, 0, width, height);

      const centerY = height / 2;
      
      // Draw Waves
      // We'll draw 3 overlapping sine waves with different phases/speeds
      // Amplitude is modulated by volume
      
      // Dynamic max amplitude based on volume
      // Base usage (noise) vs Speaking
      const amplitude = Math.max(5, volume * (height / 3)); 

      for (let i = 0; i < waveCount; i++) {
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = i === 0 ? baseColor : `${baseColor}50`; // fade secondary waves
        
        for (let x = 0; x < width; x++) {
            // Sine equation: y = sin(frequency * x + phase) * amplitude
            // Frequency depends on i
            // Phase moves with time
            const frequency = 0.01 + (i * 0.005);
            const phase = time * (0.1 + (i * 0.05));
            const y = centerY + Math.sin(x * frequency + phase) * amplitude * Math.sin(x / width * Math.PI); // Envelope to taper ends
            
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      time += 1;
      animationRef.current = requestAnimationFrame(draw);
    };

    // Handle Resize
    const resizeObserver = new ResizeObserver(() => {
        if (canvas.parentElement) {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = canvas.parentElement.clientHeight;
        }
    });
    resizeObserver.observe(canvas.parentElement!);

    draw();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      resizeObserver.disconnect();
    };
  }, [isConnected, volumeRef]);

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
          <div className="visualizer-canvas-container">
             <canvas ref={canvasRef} className="wave-canvas" />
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
          padding: 1.5rem;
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
            position: relative;
        }

        .visualizer-canvas-container {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            position: relative;
        }

        .wave-canvas {
            width: 100%;
            height: 200px; /* Base height */
        }

        .listening-text {
            font-size: 1rem;
            font-weight: 500;
            opacity: 0.8;
            margin-top: 1rem;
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
