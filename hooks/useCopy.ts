'use client';

import { useState, useCallback } from 'react';
import { copyToClipboard } from '@/lib/utils';
import type { CopyStatus } from '@/types';

export const useCopy = () => {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>({});

  const copyText = useCallback(async (text: string, key: string) => {
    const success = await copyToClipboard(text);
    
    if (success) {
      setCopyStatus(prev => ({ ...prev, [key]: true }));
      
      // Reset the copy status after 2 seconds
      setTimeout(() => {
        setCopyStatus(prev => ({ ...prev, [key]: false }));
      }, 2000);
    }
    
    return success;
  }, []);

  const isCopied = useCallback((key: string) => {
    return copyStatus[key] || false;
  }, [copyStatus]);

  return {
    copyText,
    isCopied,
  };
};
