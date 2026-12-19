'use client';

import { useCallback, useEffect, useId, useState } from 'react';
import { Check, ExternalLink, Eye, EyeOff, Key, Loader2, Trash2, X } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';
import {
  clearApiKey,
  getApiKey,
  saveAISettings,
  setApiKey,
  type AISettings,
} from '../utils/aiConfig';
import { AI_PROVIDERS, getProvider, type ProviderId } from '../utils/aiProviders';
import { listModels, type AIError } from '../hooks/useAIChat';

interface APIKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AISettings;
  onSave: (settings: AISettings, apiKey: string | null) => void;
}

function errorDetail(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'detail' in error) {
    return String((error as AIError).detail);
  }
  return error instanceof Error ? error.message : String(error);
}

export function APIKeyModal({ isOpen, onClose, settings, onSave }: APIKeyModalProps) {
  const { t } = useTranslation();
  const modelListId = useId();
  const [draft, setDraft] = useState(settings);
  const [apiKey, setApiKeyInput] = useState('');
  const [storedKey, setStoredKey] = useState<string | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [models, setModels] = useState<string[]>([]);
  const [isLoadingModels, setIsLoadingModels] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [result, setResult] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(onClose, 200);
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    setDraft(settings);
    setApiKeyInput('');
    setStoredKey(getApiKey(settings.providerId));
    setShowKey(false);
    setModels([]);
    setResult(null);
    setIsClosing(false);
  }, [isOpen, settings]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleClose, isOpen]);

  if (!isOpen) return null;

  const provider = getProvider(draft.providerId);
  const baseUrl = draft.providerId === 'custom' ? draft.baseUrl : provider.baseUrl;
  const keyInUse = apiKey.trim() || storedKey;
  const canConnect = !!keyInUse || !!provider.keyOptional;

  const handleProviderChange = (providerId: ProviderId) => {
    const nextProvider = getProvider(providerId);
    setDraft((current) => ({
      ...current,
      providerId,
      model: nextProvider.defaultModel,
      baseUrl: nextProvider.baseUrl,
    }));
    setApiKeyInput('');
    setStoredKey(getApiKey(providerId));
    setModels([]);
    setResult(null);
  };

  const loadProviderModels = async (testing: boolean) => {
    if (!canConnect) return;
    if (testing) setIsTesting(true);
    else setIsLoadingModels(true);
    setResult(null);
    try {
      const loaded = await listModels(baseUrl, keyInUse);
      const sorted = draft.providerId === 'openrouter'
        ? [...loaded].sort((a, b) => Number(b.endsWith(':free')) - Number(a.endsWith(':free')) || a.localeCompare(b))
        : loaded;
      setModels(sorted);
      setResult({
        type: 'success',
        text: `${t(testing ? 'aiAssistant.testSuccess' : 'aiAssistant.modelsLoaded')} (${loaded.length})`,
      });
    } catch (error) {
      setResult({
        type: 'error',
        text: `${t('aiAssistant.testFailed')}: ${errorDetail(error)}`,
      });
    } finally {
      if (testing) setIsTesting(false);
      else setIsLoadingModels(false);
    }
  };

  const handleClearKey = () => {
    clearApiKey(draft.providerId);
    setStoredKey(null);
    setApiKeyInput('');
    setResult(null);
  };

  const handleSave = () => {
    const key = apiKey.trim() || storedKey;
    // Re-store an existing key too, so toggling "remember" moves it between storages
    if (key) setApiKey(draft.providerId, key, draft.rememberKey);
    saveAISettings(draft);
    onSave(draft, key);
    handleClose();
  };

  return (
    <div className={`modal-overlay ${isClosing ? 'closing' : ''}`} onClick={handleClose}>
      <div
        className={`modal-content api-key-modal ${isClosing ? 'closing' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-settings-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="ai-settings-title">
            <Key size={20} />
            {t('aiAssistant.settings')}
          </h2>
          <button type="button" className="modal-close" onClick={handleClose} aria-label={t('aiAssistant.close')}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="setting-group">
            <label htmlFor="ai-provider">{t('aiAssistant.provider')}</label>
            <select
              id="ai-provider"
              value={draft.providerId}
              onChange={(event) => handleProviderChange(event.target.value as ProviderId)}
              className="model-select"
            >
              {AI_PROVIDERS.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </div>

          {draft.providerId === 'custom' && (
            <div className="setting-group">
              <label htmlFor="ai-base-url">{t('aiAssistant.baseUrl')}</label>
              <input
                id="ai-base-url"
                className="api-key-input"
                type="url"
                value={draft.baseUrl}
                onChange={(event) => setDraft((current) => ({ ...current, baseUrl: event.target.value }))}
              />
            </div>
          )}

          <div className="setting-group">
            <label htmlFor="ai-api-key">{t('aiAssistant.apiKey')}</label>
            {storedKey && (
              <div className="key-status">
                <span className="key-configured"><Check size={16} />{t('aiAssistant.keyConfigured')}</span>
                <button type="button" className="btn-danger-small" onClick={handleClearKey}>
                  <Trash2 size={14} />{t('aiAssistant.clearKey')}
                </button>
              </div>
            )}
            <div className="api-key-row">
              <input
                id="ai-api-key"
                className="api-key-input"
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                autoComplete="off"
                onChange={(event) => setApiKeyInput(event.target.value)}
                placeholder={t('aiAssistant.enterKey')}
              />
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowKey((visible) => !visible)}
                aria-label={t(showKey ? 'aiAssistant.hideKey' : 'aiAssistant.showKey')}
              >
                {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <label>
              <input
                type="checkbox"
                checked={draft.rememberKey}
                onChange={(event) => setDraft((current) => ({ ...current, rememberKey: event.target.checked }))}
              />{' '}{t('aiAssistant.rememberKey')}
            </label>
          </div>

          <div className="setting-group">
            <label htmlFor="ai-model">{t('aiAssistant.model')}</label>
            <input
              id="ai-model"
              list={modelListId}
              value={draft.model}
              onChange={(event) => setDraft((current) => ({ ...current, model: event.target.value }))}
              className="model-select"
            />
            <datalist id={modelListId}>
              {models.map((model) => <option key={model} value={model} />)}
            </datalist>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => void loadProviderModels(false)}
              disabled={isLoadingModels || !canConnect}
            >
              {isLoadingModels ? <Loader2 size={16} className="spin" /> : t('aiAssistant.loadModels')}
            </button>
          </div>

          {provider.keyUrl && (
            <a href={provider.keyUrl} target="_blank" rel="noopener noreferrer" className="get-key-link">
              <ExternalLink size={14} />{t('aiAssistant.getKey')}
            </a>
          )}

          <small>{t('aiAssistant.keyWarning')}</small>

          {result && (
            <div className={`test-result ${result.type}`} role={result.type === 'error' ? 'alert' : 'status'}>
              {result.text}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => void loadProviderModels(true)}
            disabled={isTesting || !canConnect}
          >
            {isTesting ? <Loader2 size={16} className="spin" /> : t('aiAssistant.testKey')}
          </button>
          <button type="button" className="btn-primary" onClick={handleSave} disabled={!draft.model.trim()}>
            {t('aiAssistant.saveKey')}
          </button>
        </div>
      </div>
    </div>
  );
}
