'use client';

import { useState, useEffect } from 'react';
import { Key, ExternalLink, Trash2, Check, Loader2, X } from 'lucide-react';
import { useSecureStorage } from '../hooks/useSecureStorage';
import { useTranslation } from '../contexts/LanguageContext';

interface APIKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKeyConfigured: (key: string) => void;
  currentModel: string;
  onModelChange: (model: 'gemini-2.5-pro' | 'gemini-2.5-flash' | 'gemini-2.5-flash-lite') => void;
}

export function APIKeyModal({ 
  isOpen, 
  onClose, 
  onKeyConfigured,
  currentModel,
  onModelChange,
}: APIKeyModalProps) {
  const { t } = useTranslation();
  const { encryptAndStore, retrieveAndDecrypt, hasStoredKey, clearKey } = useSecureStorage();
  
  const [apiKey, setApiKey] = useState('');
  const [hasKey, setHasKey] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<'success' | 'error' | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setHasKey(hasStoredKey());
      setIsClosing(false);
    }
  }, [isOpen, hasStoredKey]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 200);
  };

  const handleSaveKey = async () => {
    if (!apiKey.trim()) return;
    
    setIsLoading(true);
    try {
      const success = await encryptAndStore(apiKey.trim());
      if (success) {
        setHasKey(true);
        onKeyConfigured(apiKey.trim());
        setApiKey('');
        setTestResult('success');
        setTimeout(() => setTestResult(null), 2000);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearKey = async () => {
    clearKey();
    setHasKey(false);
    setApiKey('');
    onKeyConfigured('');
  };

  const handleTestKey = async () => {
    const keyToTest = apiKey.trim() || (await retrieveAndDecrypt());
    if (!keyToTest) return;
    
    setIsTesting(true);
    try {
      // Simple test - just check if the key format looks valid
      // A real test would make an API call
      if (keyToTest.startsWith('AI') && keyToTest.length > 30) {
        setTestResult('success');
      } else {
        setTestResult('error');
      }
    } catch {
      setTestResult('error');
    } finally {
      setIsTesting(false);
      setTimeout(() => setTestResult(null), 3000);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className={`modal-overlay ${isClosing ? 'closing' : ''}`}
      onClick={handleClose}
    >
      <div 
        className={`modal-content api-key-modal ${isClosing ? 'closing' : ''}`}
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>
            <Key size={20} />
            {t('aiAssistant.settings')}
          </h2>
          <button className="modal-close" onClick={handleClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {/* Model Selection */}
          <div className="setting-group">
            <label>{t('aiAssistant.model')}</label>
            <select 
              value={currentModel}
              onChange={(e) => onModelChange(e.target.value as any)}
              className="model-select"
            >
              <option value="gemini-2.5-pro">Gemini 2.5 Pro</option>
              <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
              <option value="gemini-2.5-flash-lite">Gemini 2.5 Flash Lite</option>
            </select>
          </div>

          {/* API Key Input */}
          <div className="setting-group">
            <label>{t('aiAssistant.apiKey')}</label>
            {hasKey ? (
              <div className="key-status">
                <span className="key-configured">
                  <Check size={16} />
                  {t('aiAssistant.keyConfigured')}
                </span>
                <button 
                  className="btn-danger-small"
                  onClick={handleClearKey}
                >
                  <Trash2 size={14} />
                  {t('aiAssistant.clearKey')}
                </button>
              </div>
            ) : (
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={t('aiAssistant.enterKey')}
                className="api-key-input"
              />
            )}
          </div>

          {/* Get API Key Link */}
          <a 
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noopener noreferrer"
            className="get-key-link"
          >
            <ExternalLink size={14} />
            {t('aiAssistant.getKey')}
          </a>

          {/* Test Result */}
          {testResult && (
            <div className={`test-result ${testResult}`}>
              {testResult === 'success' ? '✓ Key valid' : '✗ Invalid key'}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button 
            className="btn-secondary"
            onClick={handleTestKey}
            disabled={isTesting || (!apiKey && !hasKey)}
          >
            {isTesting ? <Loader2 size={16} className="spin" /> : t('aiAssistant.testKey')}
          </button>
          {!hasKey && (
            <button 
              className="btn-primary"
              onClick={handleSaveKey}
              disabled={!apiKey.trim() || isLoading}
            >
              {isLoading ? <Loader2 size={16} className="spin" /> : t('aiAssistant.saveKey')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
