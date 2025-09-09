'use client';

import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import styles from './ThemeToggle.module.css';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className={styles.themeToggle}
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className={`${styles.slider} ${theme === 'dark' ? styles.dark : ''}`}>
        <span className={styles.icon}>
          {theme === 'light' ? '☀️' : '🌙'}
        </span>
      </div>
    </button>
  );
};
