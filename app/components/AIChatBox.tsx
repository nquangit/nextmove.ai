'use client';

import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { MessageSquare, Send, Settings, Trash2, Loader2, ChevronDown, ChevronUp, Sparkles, Mic } from 'lucide-react';
import { ChatMessage, BoardContext, GeminiSettings } from '../hooks/useGeminiChat';
import { useTranslation } from '../contexts/LanguageContext';
import { LiveVisualizer } from './LiveVisualizer';

interface AIChatBoxProps {
  messages: ChatMessage[];
  isThinking: boolean;
  error: string | null;
  isConfigured: boolean;
  onSendMessage: (message: string, context: BoardContext) => void;
  onClearHistory: () => void;
  onOpenSettings: () => void;
  boardContext: BoardContext;
  // Live Mode Props
  isLiveMode: boolean;
  onToggleLiveMode: () => void;
  liveStatus: {
    isConnected: boolean;
    isRecording: boolean;
    error: string | null;
  };
  volumeRef?: React.MutableRefObject<number>;
}

const QUICK_PROMPTS = [
  { key: 'bestMove', icon: '🎯' },
  { key: 'analyze', icon: '🔍' },
  { key: 'explain', icon: '💡' },
  { key: 'opening', icon: '📖' },
];

export function AIChatBox({
  messages,
  isThinking,
  error,
  isConfigured,
  onSendMessage,
  onClearHistory,
  onOpenSettings,
  boardContext,
  isLiveMode,
  onToggleLiveMode,
  liveStatus,
  volumeRef
}: AIChatBoxProps) {
  const { t } = useTranslation();
  const [input, setInput] = useState('');
  const [isExpanded, setIsExpanded] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || !isConfigured || isThinking) return;
    onSendMessage(input.trim(), boardContext);
    setInput('');
  };

  const handleQuickPrompt = (promptKey: string) => {
    if (!isConfigured || isThinking) return;
    const promptText = t(`aiAssistant.quickPrompts.${promptKey}`);
    onSendMessage(promptText, boardContext);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={`ai-chat-box ${isExpanded ? 'expanded' : 'collapsed'}`}>
      {/* Header */}
      <div className="chat-header" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="chat-title">
          <Sparkles size={18} className="sparkle-icon" />
          <span>{isLiveMode ? (t('live.title') || 'Gemini Live') : t('aiAssistant.title')}</span>
        </div>
        <div className="chat-header-actions">
           {isConfigured && isExpanded && (
            <button
                className={`chat-action-btn ${isLiveMode ? 'active' : ''}`}
                onClick={(e) => { e.stopPropagation(); onToggleLiveMode(); }}
                title={isLiveMode ? "Switch to Text" : "Switch to Live Mode"}
            >
                <Mic size={16} color={isLiveMode ? "#ef4444" : "currentColor"} />
            </button>
           )}

          {isExpanded && !isLiveMode && (
            <>
              <button 
                className="chat-action-btn"
                onClick={(e) => { e.stopPropagation(); onClearHistory(); }}
                title={t('aiAssistant.clear')}
              >
                <Trash2 size={14} />
              </button>
              <button 
                className="chat-action-btn"
                onClick={(e) => { e.stopPropagation(); onOpenSettings(); }}
                title={t('aiAssistant.settings')}
              >
                <Settings size={14} />
              </button>
            </>
          )}
          {isExpanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
        </div>
      </div>

      {isExpanded && (
        <>
            {isLiveMode ? (
                <div className="live-mode-container" style={{ flex: 1, minHeight: 0 }}>
                    <LiveVisualizer 
                        isConnected={liveStatus.isConnected}
                        isRecording={liveStatus.isRecording}
                        error={liveStatus.error}
                        onDisconnect={onToggleLiveMode}
                        volumeRef={volumeRef!} 
                    />
                </div>
            ) : (
                <>
                  {/* Messages */}
                  <div className="chat-messages">
                    {!isConfigured ? (
                      <div className="chat-setup-prompt">
                        <Settings size={24} />
                        <p>{t('aiAssistant.setupPrompt')}</p>
                        <button className="btn-primary-small" onClick={onOpenSettings}>
                          {t('aiAssistant.configure')}
                        </button>
                      </div>
                    ) : messages.length === 0 ? (
                      <div className="chat-empty">
                        <MessageSquare size={24} />
                        <p>{t('aiAssistant.emptyState')}</p>
                      </div>
                    ) : (
                      <>
                        {messages.map((msg, idx) => (
                          <div key={idx} className={`chat-message ${msg.role}`}>
                            <div className="message-content markdown-body">
                              <ReactMarkdown>{msg.content}</ReactMarkdown>
                            </div>
                            <div className="message-time">
                              {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                          </div>
                        ))}
                        {isThinking && (
                          <div className="chat-message assistant thinking">
                            <Loader2 size={16} className="spin" />
                            <span>{t('aiAssistant.thinking')}</span>
                          </div>
                        )}
                        {error && (
                          <div className="chat-error">
                            {error}
                          </div>
                        )}
                        <div ref={messagesEndRef} />
                      </>
                    )}
                  </div>

                  {/* Quick Prompts */}
                  {isConfigured && (
                    <div className="quick-prompts">
                      {QUICK_PROMPTS.map(prompt => (
                        <button
                          key={prompt.key}
                          className="quick-prompt-btn"
                          onClick={() => handleQuickPrompt(prompt.key)}
                          disabled={isThinking}
                        >
                          <span>{prompt.icon}</span>
                          <span>{t(`aiAssistant.quickPrompts.${prompt.key}Short`)}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Input */}
                  <div className="chat-input-container">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder={isConfigured ? t('aiAssistant.placeholder') : t('aiAssistant.notConfigured')}
                      disabled={!isConfigured || isThinking}
                      className="chat-input"
                    />
                    <button
                      className="chat-send-btn"
                      onClick={handleSend}
                      disabled={!input.trim() || !isConfigured || isThinking}
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </>
            )}
        </>
      )}
    </div>
  );
}

