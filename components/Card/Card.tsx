import React from 'react';
import styles from './Card.module.css';

interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  clickable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
  className,
  onClick,
  clickable = false,
}) => {
  const classNames = [
    styles.card,
    clickable && styles.clickable,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const CardComponent = onClick ? 'button' : 'div';

  return (
    <CardComponent className={classNames} onClick={onClick}>
      {(title || subtitle) && (
        <div className={styles.header}>
          <div>
            {title && <h3 className={styles.title}>{title}</h3>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
        </div>
      )}
      <div className={styles.content}>{children}</div>
    </CardComponent>
  );
};
