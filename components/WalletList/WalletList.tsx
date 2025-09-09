'use client';

import React, { useState } from 'react';
import { useCopy } from '@/hooks/useCopy';
import { truncateAddress } from '@/lib/utils';
import type { Wallet } from '@/types';
import styles from './WalletList.module.css';

interface WalletListProps {
  wallets: Wallet[];
  title: string;
}

export const WalletList: React.FC<WalletListProps> = ({ wallets, title }) => {
  const { copyText, isCopied } = useCopy();
  const [visiblePrivateKeys, setVisiblePrivateKeys] = useState<Set<string>>(new Set());

  const togglePrivateKeyVisibility = (walletId: string) => {
    setVisiblePrivateKeys(prev => {
      const newSet = new Set(prev);
      if (newSet.has(walletId)) {
        newSet.delete(walletId);
      } else {
        newSet.add(walletId);
      }
      return newSet;
    });
  };

  const handleCopy = (text: string, key: string) => {
    copyText(text, key);
  };

  if (wallets.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <span className={styles.count}>0</span>
        </div>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>👛</div>
          <p>No wallets created yet</p>
          <p>Generate a mnemonic and add your first wallet!</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.count}>{wallets.length}</span>
      </div>
      
      {wallets.map((wallet) => {
        const isPrivateKeyVisible = visiblePrivateKeys.has(wallet.id);
        
        return (
          <div key={wallet.id} className={styles.walletCard}>
            <div className={styles.walletHeader}>
              <div className={styles.walletName}>
                {wallet.name}
                <span className={`${styles.blockchainBadge} ${styles[wallet.blockchain]}`}>
                  {wallet.blockchain}
                </span>
              </div>
            </div>

            <div className={styles.keySection}>
              <div className={styles.keyLabel}>Public Address</div>
              <div className={styles.keyValue}>
                <span className={styles.keyText} title={wallet.address}>
                  {truncateAddress(wallet.address, 8, 8)}
                </span>
                <div className={styles.keyActions}>
                  <button
                    className={`${styles.actionButton} ${
                      isCopied(`address-${wallet.id}`) ? styles.success : ''
                    }`}
                    onClick={() => handleCopy(wallet.address, `address-${wallet.id}`)}
                    title="Copy address"
                  >
                    {isCopied(`address-${wallet.id}`) ? '✓' : '📋'}
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.keySection}>
              <div className={styles.keyLabel}>Public Key</div>
              <div className={styles.keyValue}>
                <span className={styles.keyText} title={wallet.publicKey}>
                  {truncateAddress(wallet.publicKey, 8, 8)}
                </span>
                <div className={styles.keyActions}>
                  <button
                    className={`${styles.actionButton} ${
                      isCopied(`public-${wallet.id}`) ? styles.success : ''
                    }`}
                    onClick={() => handleCopy(wallet.publicKey, `public-${wallet.id}`)}
                    title="Copy public key"
                  >
                    {isCopied(`public-${wallet.id}`) ? '✓' : '📋'}
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.keySection}>
              <div className={styles.keyLabel}>Private Key</div>
              <div className={styles.keyValue}>
                <span className={`${styles.keyText} ${!isPrivateKeyVisible ? styles.hiddenKey : ''}`}>
                  {isPrivateKeyVisible 
                    ? truncateAddress(wallet.privateKey, 8, 8)
                    : 'Click eye icon to reveal'
                  }
                </span>
                <div className={styles.keyActions}>
                  <button
                    className={styles.actionButton}
                    onClick={() => togglePrivateKeyVisibility(wallet.id)}
                    title={isPrivateKeyVisible ? 'Hide private key' : 'Show private key'}
                  >
                    {isPrivateKeyVisible ? '🙈' : '👁️'}
                  </button>
                  {isPrivateKeyVisible && (
                    <button
                      className={`${styles.actionButton} ${
                        isCopied(`private-${wallet.id}`) ? styles.success : ''
                      }`}
                      onClick={() => handleCopy(wallet.privateKey, `private-${wallet.id}`)}
                      title="Copy private key"
                    >
                      {isCopied(`private-${wallet.id}`) ? '✓' : '📋'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
