'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { AudioRecorder, AudioStreamer } from '../utils/audioUtils';

interface UseLiveGeminiProps {
  apiKey: string | null;
  model: string;
  onToolCall: (name: string, args: Record<string, unknown>) => void;
  systemInstruction?: string;
  tools?: Record<string, unknown>[];
}

export function useLiveGemini({
  apiKey,
  model,
  onToolCall,
  systemInstruction,
  tools
}: UseLiveGeminiProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const websocketRef = useRef<WebSocket | null>(null);
  const audioRecorderRef = useRef<AudioRecorder | null>(null);
  const audioStreamerRef = useRef<AudioStreamer | null>(null);

  const connect = useCallback(() => {
    if (!apiKey) {
      setError('API key not configured');
      return;
    }

    try {
      // Build WebSocket URL
      const host = 'generativelanguage.googleapis.com';
      const version = 'v1alpha'; // Live API is often in alpha/beta, check docs for stable
      const url = `wss://${host}/ws/google.ai.generativelanguage.${version}.GenerativeService.BidiGenerateContent?key=${apiKey}`;

      const ws = new WebSocket(url);
      websocketRef.current = ws;

      ws.onopen = () => {
        console.log('Live API Connected');
        setIsConnected(true);
        setError(null);

        // Send Setup Message
        const setupMessage = {
          setup: {
            model: `models/${model}`,
            tools: tools ? [{ functionDeclarations: tools }] : undefined,
            systemInstruction: systemInstruction ? {
              role: 'user',
              parts: [{ text: systemInstruction }]
            } : undefined,
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: "Puck" } }
              }
            }
          }
        };
        ws.send(JSON.stringify(setupMessage));
        
        // Start Audio
        startAudio();
      };

      ws.onmessage = async (event) => {
        let data;
        if (event.data instanceof Blob) {
            // Usually message is text, but maybe blob if binary frame?
            // Gemini Live API mostly sends JSON text frames with base64 audio
            const text = await event.data.text();
            data = JSON.parse(text);
        } else {
            data = JSON.parse(event.data);
        }

        // Handle Audio Output
        if (data.serverContent?.modelTurn?.parts) {
          for (const part of data.serverContent.modelTurn.parts) {
             if (part.inlineData && part.inlineData.mimeType.startsWith('audio/')) {
                 audioStreamerRef.current?.addAudioChunk(part.inlineData.data);
             }
          }
        }

        // Handle Tool Calls
        if (data.toolCall) {
            for (const fc of data.toolCall.functionCalls) {
                onToolCall(fc.name, fc.args);
                
                // We MUST send a tool response back immediately or conversation hangs
                // For now, assume success and send empty response or we can propagate return value
                // Ideally onToolCall would be async and return result
                const response = {
                    toolResponse: {
                        functionResponses: [{
                            name: fc.name,
                            id: fc.id,
                            response: { result: { status: 'success' } } // Simple ack
                        }]
                    }
                };
                ws.send(JSON.stringify(response));
            }
        }
      };

      ws.onclose = (event) => {
        console.log('Live API Disconnected', event.code, event.reason);
        setIsConnected(false);
        stopAudio();
      };

      ws.onerror = (e) => {
        console.error('WebSocket Error:', e);
        setError('Connection failed');
        stopAudio();
      };

    } catch (e) {
      setError(e instanceof Error ? e.message : 'Connection failed');
    }
  }, [apiKey, model, systemInstruction, tools, onToolCall]);

  const disconnect = useCallback(() => {
    websocketRef.current?.close();
    websocketRef.current = null;
    stopAudio();
  }, []);

  const startAudio = async () => {
    audioStreamerRef.current = new AudioStreamer();
    
    audioRecorderRef.current = new AudioRecorder((base64Data) => {
        if (websocketRef.current?.readyState === WebSocket.OPEN) {
            const msg = {
                realtimeInput: {
                    mediaChunks: [{
                        mimeType: "audio/pcm;rate=16000",
                        data: base64Data
                    }]
                }
            };
            websocketRef.current.send(JSON.stringify(msg));
        }
    });
    
    await audioRecorderRef.current.start();
    setIsRecording(true);
  };

  const stopAudio = () => {
    audioRecorderRef.current?.stop();
    audioRecorderRef.current = null;
    
    audioStreamerRef.current?.stop();
    audioStreamerRef.current = null;
    
    setIsRecording(false);
  };

  // Cleanup
  useEffect(() => {
    return () => {
        disconnect();
    }
  }, [disconnect]);

  return {
    connect,
    disconnect,
    isConnected,
    isRecording,
    error
  };
}
