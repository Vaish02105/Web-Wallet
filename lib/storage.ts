import type { WalletState } from '@/types';

const STORAGE_KEY = 'nova-wallet-data';

export const saveWalletData = (data: WalletState): void => {
  try {
    const encryptedData = btoa(JSON.stringify(data)); // Simple base64 encoding
    localStorage.setItem(STORAGE_KEY, encryptedData);
  } catch (error) {
    console.error('Failed to save wallet data:', error);
  }
};

export const loadWalletData = (): WalletState | null => {
  try {
    const encryptedData = localStorage.getItem(STORAGE_KEY);
    if (!encryptedData) return null;
    
    const decryptedData = atob(encryptedData);
    return JSON.parse(decryptedData) as WalletState;
  } catch (error) {
    console.error('Failed to load wallet data:', error);
    return null;
  }
};

export const clearWalletData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear wallet data:', error);
  }
};
