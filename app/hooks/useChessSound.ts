'use client';

import { useCallback, useRef, useEffect } from 'react';

type SoundType = 'move' | 'capture' | 'check' | 'castle' | 'promote' | 'gameStart' | 'gameEnd' | 'illegal';

// Realistic wood/chessboard sounds using noise-based synthesis
export function useChessSound(enabled: boolean = true) {
  const audioContextRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  // Create a wooden "thock" sound using filtered noise
  const createWoodSound = useCallback((ctx: AudioContext, volume: number = 0.3, pitch: number = 1) => {
    const bufferSize = ctx.sampleRate * 0.15; // 150ms of noise
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    // Generate LOUD noise with exponential decay
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      const decay = Math.exp(-t * 25);
      // Boost amplitude by 3x
      data[i] = (Math.random() * 2 - 1) * decay * 3;
    }
    
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = pitch;
    
    // Bandpass filter for woody resonance
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 800 * pitch;
    filter.Q.value = 1.5; // Lower Q for fuller sound
    
    // Low-pass for warmth
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 3000; // Higher cutoff
    
    const gain = ctx.createGain();
    // Much higher volume
    gain.gain.setValueAtTime(volume * 2.5, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
    
    source.connect(filter);
    filter.connect(lowpass);
    lowpass.connect(gain);
    gain.connect(ctx.destination);
    
    return source;
  }, []);

  // Create a softer "tap" for captures (wood hitting wood)
  const createCaptureSound = useCallback((ctx: AudioContext) => {
    const bufferSize = ctx.sampleRate * 0.15;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      const decay = Math.exp(-t * 20);
      data[i] = (Math.random() * 2 - 1) * decay;
    }
    
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    
    // Two taps - piece hitting piece, then placing on board
    const filter1 = ctx.createBiquadFilter();
    filter1.type = 'bandpass';
    filter1.frequency.value = 600;
    filter1.Q.value = 3;
    
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 1800;
    
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.4, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    
    source.connect(filter1);
    filter1.connect(lowpass);
    lowpass.connect(gain);
    gain.connect(ctx.destination);
    
    return source;
  }, []);

  const playSound = useCallback((type: SoundType) => {
    if (!enabled) return;

    try {
      const ctx = getAudioContext();
      
      switch (type) {
        case 'move': {
          const source = createWoodSound(ctx, 0.8, 1.0);
          source.start(ctx.currentTime);
          break;
        }

        case 'capture': {
          // Two quick sounds for capture
          const source1 = createWoodSound(ctx, 0.9, 0.8);
          const source2 = createWoodSound(ctx, 0.7, 1.2);
          source1.start(ctx.currentTime);
          source2.start(ctx.currentTime + 0.04);
          break;
        }

        case 'castle': {
          // Two piece movements
          const source1 = createWoodSound(ctx, 0.8, 1.0);
          const source2 = createWoodSound(ctx, 0.8, 1.1);
          source1.start(ctx.currentTime);
          source2.start(ctx.currentTime + 0.15);
          break;
        }

        case 'check': {
          // Sharp attack sound
          const source = createWoodSound(ctx, 0.9, 1.3);
          source.start(ctx.currentTime);
          
          // Add a subtle high tone for alert
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = 880;
          oscGain.gain.setValueAtTime(0.2, ctx.currentTime + 0.05);
          oscGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
          osc.connect(oscGain);
          oscGain.connect(ctx.destination);
          osc.start(ctx.currentTime + 0.05);
          osc.stop(ctx.currentTime + 0.2);
          break;
        }

        case 'promote': {
          const source = createWoodSound(ctx, 0.85, 0.9);
          source.start(ctx.currentTime);
          
          // Ascending tone for promotion
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, ctx.currentTime + 0.08);
          osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.25);
          oscGain.gain.setValueAtTime(0.25, ctx.currentTime + 0.08);
          oscGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
          osc.connect(oscGain);
          oscGain.connect(ctx.destination);
          osc.start(ctx.currentTime + 0.08);
          osc.stop(ctx.currentTime + 0.35);
          break;
        }

        case 'gameStart': {
          // Three pieces being placed
          const s1 = createWoodSound(ctx, 0.6, 0.9);
          const s2 = createWoodSound(ctx, 0.6, 1.0);
          const s3 = createWoodSound(ctx, 0.7, 1.1);
          s1.start(ctx.currentTime);
          s2.start(ctx.currentTime + 0.12);
          s3.start(ctx.currentTime + 0.24);
          break;
        }

        case 'gameEnd': {
          // Final decisive thock
          const source = createWoodSound(ctx, 1.0, 0.7);
          source.start(ctx.currentTime);
          break;
        }

        case 'illegal': {
          // Soft dull thud
          const bufferSize = ctx.sampleRate * 0.05;
          const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = buffer.getChannelData(0);
          
          for (let i = 0; i < bufferSize; i++) {
            const t = i / bufferSize;
            data[i] = (Math.random() * 2 - 1) * Math.exp(-t * 50);
          }
          
          const source = ctx.createBufferSource();
          source.buffer = buffer;
          
          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.value = 400;
          
          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.5, ctx.currentTime);
          
          source.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          source.start(ctx.currentTime);
          break;
        }
      }
    } catch (e) {
      console.warn('Sound playback failed:', e);
    }
  }, [enabled, getAudioContext, createWoodSound]);

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  return { playSound };
}
