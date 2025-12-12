'use client';

import { useCallback } from 'react';

const STORAGE_KEY = 'nextmove_gemini_key';
const SALT_KEY = 'nextmove_salt';

// Generate browser fingerprint as encryption key source
function getBrowserFingerprint(): string {
  const components = [
    navigator.userAgent,
    navigator.language,
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    `${screen.width}x${screen.height}`,
    screen.colorDepth.toString(),
    navigator.hardwareConcurrency?.toString() || '0',
    new Date().getTimezoneOffset().toString(),
  ];
  return components.join('|');
}

// Convert string to ArrayBuffer
function str2ab(str: string): ArrayBuffer {
  const encoder = new TextEncoder();
  return encoder.encode(str).buffer;
}

// Convert ArrayBuffer to Base64
function ab2b64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  bytes.forEach(byte => binary += String.fromCharCode(byte));
  return btoa(binary);
}

// Convert Base64 to ArrayBuffer
function b642ab(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

// Derive encryption key from fingerprint using PBKDF2
async function deriveKey(fingerprint: string, salt: Uint8Array<ArrayBuffer>): Promise<CryptoKey> {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    str2ab(fingerprint),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export function useSecureStorage() {
  // Encrypt and store API key
  const encryptAndStore = useCallback(async (apiKey: string): Promise<boolean> => {
    try {
      const fingerprint = getBrowserFingerprint();
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      
      const key = await deriveKey(fingerprint, salt);
      
      const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv },
        key,
        str2ab(apiKey)
      );
      
      // Store salt, iv, and encrypted data
      const stored = {
        salt: ab2b64(salt.buffer),
        iv: ab2b64(iv.buffer),
        data: ab2b64(encrypted),
      };
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
      return true;
    } catch (e) {
      console.error('Encryption failed:', e);
      return false;
    }
  }, []);

  // Retrieve and decrypt API key
  const retrieveAndDecrypt = useCallback(async (): Promise<string | null> => {
    try {
      const storedStr = localStorage.getItem(STORAGE_KEY);
      if (!storedStr) return null;
      
      const stored = JSON.parse(storedStr);
      const fingerprint = getBrowserFingerprint();
      const salt = new Uint8Array(b642ab(stored.salt));
      const iv = new Uint8Array(b642ab(stored.iv));
      const encryptedData = b642ab(stored.data);
      
      const key = await deriveKey(fingerprint, salt);
      
      const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv },
        key,
        encryptedData
      );
      
      return new TextDecoder().decode(decrypted);
    } catch (e) {
      console.error('Decryption failed:', e);
      return null;
    }
  }, []);

  // Check if key is stored
  const hasStoredKey = useCallback((): boolean => {
    return localStorage.getItem(STORAGE_KEY) !== null;
  }, []);

  // Clear stored key
  const clearKey = useCallback((): void => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SALT_KEY);
  }, []);

  return {
    encryptAndStore,
    retrieveAndDecrypt,
    hasStoredKey,
    clearKey,
  };
}
