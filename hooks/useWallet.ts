'use client';

import { useState, useEffect, useCallback } from 'react';
import { generateNewMnemonic, generateWallet } from '@/lib/crypto';
import { saveWalletData, loadWalletData, clearWalletData } from '@/lib/storage';
import { formatWalletName } from '@/lib/utils';
import type { BlockchainType, Wallet, WalletState } from '@/types';

const initialState: WalletState = {
  mnemonic: null,
  wallets: [],
  selectedBlockchain: 'ethereum',
};

export const useWallet = () => {
  const [state, setState] = useState<WalletState>(initialState);
  const [loading, setLoading] = useState(false);

  // Load wallet data on mount
  useEffect(() => {
    const savedData = loadWalletData();
    if (savedData) {
      setState(savedData);
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (state.mnemonic || state.wallets.length > 0) {
      saveWalletData(state);
    }
  }, [state]);

  const generateMnemonic = useCallback(() => {
    const newMnemonic = generateNewMnemonic();
    setState(prev => ({
      ...prev,
      mnemonic: newMnemonic,
    }));
    return newMnemonic;
  }, []);

  const setSelectedBlockchain = useCallback((blockchain: BlockchainType) => {
    setState(prev => ({
      ...prev,
      selectedBlockchain: blockchain,
    }));
  }, []);

  const addWallet = useCallback(() => {
    if (!state.mnemonic) {
      throw new Error('No mnemonic available');
    }

    setLoading(true);
    try {
      const blockchain = state.selectedBlockchain;
      const existingWallets = state.wallets.filter(w => w.blockchain === blockchain);
      const nextIndex = existingWallets.length;

      const walletData = generateWallet(state.mnemonic, blockchain, nextIndex);
      
      const newWallet: Wallet = {
        id: `${blockchain}-${nextIndex}-${Date.now()}`,
        name: formatWalletName(blockchain, nextIndex),
        ...walletData,
      };

      setState(prev => ({
        ...prev,
        wallets: [...prev.wallets, newWallet],
      }));

      return newWallet;
    } catch (error) {
      console.error('Failed to generate wallet:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [state.mnemonic, state.selectedBlockchain, state.wallets]);

  const clearAllWallets = useCallback(() => {
    setState(initialState);
    clearWalletData();
  }, []);

  const getWalletsByBlockchain = useCallback((blockchain: BlockchainType) => {
    return state.wallets.filter(wallet => wallet.blockchain === blockchain);
  }, [state.wallets]);

  const getCurrentBlockchainWallets = useCallback(() => {
    return getWalletsByBlockchain(state.selectedBlockchain);
  }, [state.selectedBlockchain, getWalletsByBlockchain]);

  return {
    mnemonic: state.mnemonic,
    wallets: state.wallets,
    selectedBlockchain: state.selectedBlockchain,
    loading,
    generateMnemonic,
    setSelectedBlockchain,
    addWallet,
    clearAllWallets,
    getWalletsByBlockchain,
    getCurrentBlockchainWallets,
  };
};
