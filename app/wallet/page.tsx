'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/Button';
import { MnemonicDisplay } from '@/components/MnemonicDisplay';
import { WalletList } from '@/components/WalletList';
import { useWallet } from '@/hooks/useWallet';
import type { BlockchainType } from '@/types';
import styles from './page.module.css';

export default function WalletPage() {
  const searchParams = useSearchParams();
  const {
    mnemonic,
    wallets,
    selectedBlockchain,
    loading,
    generateMnemonic,
    setSelectedBlockchain,
    addWallet,
    clearAllWallets,
    getCurrentBlockchainWallets,
  } = useWallet();

  const [error, setError] = useState<string | null>(null);

  // Set blockchain from URL params
  useEffect(() => {
    const blockchain = searchParams.get('blockchain') as BlockchainType;
    if (blockchain && (blockchain === 'ethereum' || blockchain === 'solana')) {
      setSelectedBlockchain(blockchain);
    }
  }, [searchParams, setSelectedBlockchain]);

  const handleGenerateMnemonic = () => {
    try {
      setError(null);
      generateMnemonic();
    } catch (err) {
      setError('Failed to generate mnemonic. Please try again.');
    }
  };

  const handleAddWallet = async () => {
    try {
      setError(null);
      await addWallet();
    } catch (err) {
      setError('Failed to create wallet. Please try again.');
    }
  };

  const handleClearWallets = () => {
    if (window.confirm('Are you sure you want to clear all wallets? This action cannot be undone.')) {
      clearAllWallets();
    }
  };

  const handleBlockchainChange = (blockchain: BlockchainType) => {
    setSelectedBlockchain(blockchain);
  };

  const currentWallets = getCurrentBlockchainWallets();
  const blockchainIcon = selectedBlockchain === 'ethereum' ? '⟠' : '◎';
  const blockchainName = selectedBlockchain === 'ethereum' ? 'Ethereum' : 'Solana';

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.blockchainIcon}>{blockchainIcon}</span>
          {blockchainName} Wallet
        </h1>
        <p className={styles.subtitle}>
          Create and manage your {blockchainName} wallets securely in your browser. 
          Your private keys are generated locally and never leave your device.
        </p>
      </div>

      {error && (
        <div className={styles.errorState}>
          {error}
        </div>
      )}

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          🎯 Blockchain Selection
        </h2>
        <p className={styles.sectionDescription}>
          Choose which blockchain to create wallets for. You can switch between them anytime.
        </p>
        
        <div className={styles.blockchainSelector}>
          <div className={styles.selectorTitle}>Select Blockchain:</div>
          <div className={styles.selectorButtons}>
            <button
              className={`${styles.selectorButton} ${
                selectedBlockchain === 'ethereum' ? styles.active : ''
              }`}
              onClick={() => handleBlockchainChange('ethereum')}
            >
              <span>⟠</span>
              Ethereum
            </button>
            <button
              className={`${styles.selectorButton} ${
                selectedBlockchain === 'solana' ? styles.active : ''
              }`}
              onClick={() => handleBlockchainChange('solana')}
            >
              <span>◎</span>
              Solana
            </button>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          🔐 Seed Phrase Generation
        </h2>
        <p className={styles.sectionDescription}>
          Generate a secure 12-word mnemonic seed phrase. This phrase is used to derive all your wallets 
          and must be kept safe - it's the only way to recover your funds.
        </p>
        
        {!mnemonic ? (
          <div className={styles.generateSection}>
            <Button
              variant="primary"
              size="large"
              onClick={handleGenerateMnemonic}
              className={styles.generateButton}
            >
              🎲 Generate Seed Phrase
            </Button>
          </div>
        ) : (
          <MnemonicDisplay
            mnemonic={mnemonic}
            onGenerateNew={handleGenerateMnemonic}
          />
        )}
      </div>

      {mnemonic && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>
            👛 Wallet Management
          </h2>
          <p className={styles.sectionDescription}>
            Create new wallets or manage existing ones. Each wallet has a unique address derived 
            from your seed phrase using HD (Hierarchical Deterministic) derivation.
          </p>
          
          <div className={styles.walletControls}>
            <Button
              variant="primary"
              onClick={handleAddWallet}
              loading={loading}
              disabled={!mnemonic}
            >
              ➕ Add {blockchainName} Wallet
            </Button>
            
            {wallets.length > 0 && (
              <Button
                variant="danger"
                onClick={handleClearWallets}
              >
                🗑️ Clear All Wallets
              </Button>
            )}
          </div>

          <WalletList
            wallets={currentWallets}
            title={`${blockchainName} Wallets`}
          />
        </div>
      )}
    </div>
  );
}
