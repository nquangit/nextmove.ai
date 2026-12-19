import { DEFAULT_PROVIDER_ID, getProvider, type ProviderId } from './aiProviders';

export interface AISettings {
  providerId: ProviderId;
  model: string;
  baseUrl: string;
  rememberKey: boolean;
}

const SETTINGS_KEY = 'nextmove_ai_settings';

function defaultSettings(): AISettings {
  const provider = getProvider(DEFAULT_PROVIDER_ID);
  return {
    providerId: DEFAULT_PROVIDER_ID,
    model: provider.defaultModel,
    baseUrl: provider.baseUrl,
    rememberKey: true,
  };
}

function isProviderId(value: unknown): value is ProviderId {
  return typeof value === 'string' && getProvider(value).id === value;
}

export function loadAISettings(): AISettings {
  if (typeof window === 'undefined') return defaultSettings();

  try {
    localStorage.removeItem('nextmove_gemini_key');
    localStorage.removeItem('nextmove_salt');
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaultSettings();

    const value: unknown = JSON.parse(raw);
    if (
      typeof value !== 'object' ||
      value === null ||
      !('providerId' in value) ||
      !isProviderId(value.providerId) ||
      !('model' in value) ||
      typeof value.model !== 'string' ||
      !('baseUrl' in value) ||
      typeof value.baseUrl !== 'string' ||
      !('rememberKey' in value) ||
      typeof value.rememberKey !== 'boolean'
    ) {
      return defaultSettings();
    }

    return {
      providerId: value.providerId,
      model: value.model,
      baseUrl: value.baseUrl,
      rememberKey: value.rememberKey,
    };
  } catch {
    return defaultSettings();
  }
}

export function saveAISettings(settings: AISettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Storage can be unavailable in privacy mode.
  }
}

function apiKeyStorageKey(providerId: ProviderId): string {
  return `nextmove_ai_key_${providerId}`;
}

export function getApiKey(providerId: ProviderId): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const key = apiKeyStorageKey(providerId);
    return sessionStorage.getItem(key) ?? localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function setApiKey(providerId: ProviderId, key: string, remember: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    const storageKey = apiKeyStorageKey(providerId);
    if (remember) {
      localStorage.setItem(storageKey, key);
      sessionStorage.removeItem(storageKey);
    } else {
      sessionStorage.setItem(storageKey, key);
      localStorage.removeItem(storageKey);
    }
  } catch {
    // Storage can be unavailable in privacy mode.
  }
}

export function clearApiKey(providerId: ProviderId): void {
  if (typeof window === 'undefined') return;
  try {
    const key = apiKeyStorageKey(providerId);
    sessionStorage.removeItem(key);
    localStorage.removeItem(key);
  } catch {
    // Storage can be unavailable in privacy mode.
  }
}
