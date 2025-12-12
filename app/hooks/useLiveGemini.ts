'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { GoogleGenAI, Session, LiveServerMessage, Modality, MediaResolution } from '@google/genai';
import { AudioRecorder, AudioStreamer } from '../utils/audioUtils';

interface UseLiveGeminiProps {
  apiKey: string | null;
  model: string;
  onToolCall: (name: string, args: Record<string, unknown>) => void;
  systemInstruction?: string;
  tools?: Record<string, unknown>[];
  onVolumeChange?: (volume: number) => void;
}

export function useLiveGemini({
  apiKey,
  model,
  onToolCall,
  systemInstruction,
  tools,
  onVolumeChange
}: UseLiveGeminiProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sessionRef = useRef<Session | null>(null);
  const aiClientRef = useRef<GoogleGenAI | null>(null);
  const audioRecorderRef = useRef<AudioRecorder | null>(null);
  const audioStreamerRef = useRef<AudioStreamer | null>(null);
  
  // Queues for message and audio handling (like Google's sample)
  const responseQueueRef = useRef<LiveServerMessage[]>([]);
  const audioQueueRef = useRef<string[]>([]);  // Base64 audio chunks
  const processingRef = useRef(false);
  
  const inputVolRef = useRef(0);
  const outputVolRef = useRef(0);

  // Process message queue
  const processMessageQueue = useCallback(async () => {
    if (processingRef.current) return;
    processingRef.current = true;

    while (responseQueueRef.current.length > 0) {
      const message = responseQueueRef.current.shift()!;
      
      // Handle interruption - clear audio queue to stop playback
      if (message.serverContent?.interrupted) {
        console.log('Interrupted! Clearing audio queue.');
        audioQueueRef.current.length = 0;
        audioStreamerRef.current?.clearQueue();
        continue;
      }

      // Handle Audio Output - play directly (AudioStreamer handles scheduling)
      if (message.serverContent?.modelTurn?.parts) {
        for (const part of message.serverContent.modelTurn.parts) {
          if (part.inlineData && part.inlineData.mimeType?.startsWith('audio/')) {
            const audioData = part.inlineData.data as string;
            // Track in queue for interruption clearing
            audioQueueRef.current.push(audioData);
            // Play directly - AudioStreamer handles buffering/scheduling
            audioStreamerRef.current?.addAudioChunk(audioData);
          }
        }
      }

      // Handle Tool Calls
      if (message.toolCall?.functionCalls) {
        for (const fc of message.toolCall.functionCalls) {
          onToolCall(fc.name || '', fc.args || {});
          
          // Send tool response back
          sessionRef.current?.sendToolResponse({
            functionResponses: [{
              name: fc.name || '',
              id: fc.id || '',
              response: { result: { status: 'success' } }
            }]
          });
        }
      }
    }

    processingRef.current = false;
  }, [onToolCall]);

  const connect = useCallback(async () => {
    if (!apiKey) {
      setError('API key not configured');
      return;
    }

    try {
      // Initialize GoogleGenAI client
      const ai = new GoogleGenAI({ apiKey });
      aiClientRef.current = ai;

      const config = {
        responseModalities: [Modality.AUDIO],
        mediaResolution: MediaResolution.MEDIA_RESOLUTION_LOW,
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: 'Puck',
            }
          }
        },
        systemInstruction: systemInstruction ? {
          parts: [{ text: systemInstruction }]
        } : undefined,
        tools: tools ? [{ functionDeclarations: tools }] : undefined,
      };

      // Connect using the SDK's live API
      const session = await ai.live.connect({
        model: `models/${model}`,
        config,
        callbacks: {
          onopen: () => {
            console.log('Live API Connected (SDK)');
            setIsConnected(true);
            setError(null);
            startAudio();
          },
          onmessage: (message: LiveServerMessage) => {
            // Queue the message instead of processing immediately
            responseQueueRef.current.push(message);
            processMessageQueue();
          },
          onerror: (e: ErrorEvent) => {
            console.error('Live API Error:', e.message);
            setError('Connection failed');
            stopAudio();
          },
          onclose: (e: CloseEvent) => {
            console.log('Live API Disconnected:', e.reason);
            setIsConnected(false);
            stopAudio();
          },
        },
      });

      sessionRef.current = session;

    } catch (e) {
      console.error('Connection error:', e);
      setError(e instanceof Error ? e.message : 'Connection failed');
    }
  }, [apiKey, model, systemInstruction, tools, processMessageQueue]);

  const disconnect = useCallback(() => {
    sessionRef.current?.close();
    sessionRef.current = null;
    aiClientRef.current = null;
    // Clear queues
    responseQueueRef.current = [];
    audioQueueRef.current = [];
    stopAudio();
    setIsConnected(false);
  }, []);

  const startAudio = async () => {
    // Helper to aggregate volume
    const reportVolume = () => {
        if (!onVolumeChange) return;
        const maxVol = Math.max(inputVolRef.current, outputVolRef.current);
        onVolumeChange(maxVol);
    };

    audioStreamerRef.current = new AudioStreamer((vol) => {
        outputVolRef.current = vol;
        reportVolume();
    });
    
    audioRecorderRef.current = new AudioRecorder((base64Data) => {
        // Send audio using SDK's sendRealtimeInput
        if (sessionRef.current) {
            sessionRef.current.sendRealtimeInput({
                audio: {
                    data: base64Data,
                    mimeType: 'audio/pcm;rate=16000'
                }
            });
        }
    }, (vol) => {
        inputVolRef.current = vol;
        reportVolume();
    });
    
    await audioRecorderRef.current.start();
    setIsRecording(true);
  };

  const stopAudio = () => {
    audioRecorderRef.current?.stop();
    audioRecorderRef.current = null;
    
    audioStreamerRef.current?.stop();
    audioStreamerRef.current = null;
    
    inputVolRef.current = 0;
    outputVolRef.current = 0;
    setIsRecording(false);
  };

  // Send text message (triggers AI response)
  const sendText = useCallback((text: string) => {
    if (sessionRef.current && text) {
      sessionRef.current.sendClientContent({
        turns: [{ role: 'user', parts: [{ text }] }],
        turnComplete: true
      });
    }
  }, []);

  // Send image via realtime input (silent streaming, no response triggered)
  const sendImage = useCallback((base64Data: string, mimeType: string = 'image/jpeg') => {
    if (sessionRef.current) {
      sessionRef.current.sendRealtimeInput({
        media: {
          data: base64Data,
          mimeType: mimeType
        }
      });
      console.log('Sent image via SDK sendRealtimeInput');
    }
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
        disconnect();
    }
  }, [disconnect]);

  return {
    connect,
    disconnect,
    sendText,
    sendImage,
    isConnected,
    isRecording,
    error
  };
}
