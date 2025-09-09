'use client';

import React from 'react';
import { Button } from '@/components/Button';
import { useCopy } from '@/hooks/useCopy';
import styles from './MnemonicDisplay.module.css';

interface MnemonicDisplayProps {
  mnemonic: string;
  onGenerateNew: () => void;
}

export const MnemonicDisplay: React.FC<MnemonicDisplayProps> = ({
  mnemonic,
  onGenerateNew,
}) => {
  const { copyText, isCopied } = useCopy();
  const words = mnemonic.split(' ');

  const handleWordClick = (word: string, index: number) => {
    copyText(word, `word-${index}`);
  };

  const handleCopyAll = () => {
    copyText(mnemonic, 'full-mnemonic');
  };

  return (
    <div className={styles.container}>
      <div className={styles.warning}>
        ⚠️ Save these words in a secure place. You'll need them to recover your wallet.
      </div>
      
      <div className={styles.grid}>
        {words.map((word, index) => (
          <div
            key={index}
            className={`${styles.wordCard} ${
              isCopied(`word-${index}`) ? styles.copied : ''
            }`}
            onClick={() => handleWordClick(word, index)}
            title="Click to copy"
          >
            <div className={styles.wordNumber}>{index + 1}</div>
            <div className={styles.word}>
              {isCopied(`word-${index}`) ? 'Copied!' : word}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.actions}>
        <Button variant="outline" onClick={handleCopyAll}>
          {isCopied('full-mnemonic') ? 'Copied!' : 'Copy All Words'}
        </Button>
        <Button variant="secondary" onClick={onGenerateNew}>
          Generate New Phrase
        </Button>
      </div>
    </div>
  );
};
