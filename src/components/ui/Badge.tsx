import React from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
    variant?: 'default' | 'primary' | 'success' | 'warning';
    children: React.ReactNode;
}

export const Badge = ({ variant = 'default', children }: BadgeProps) => {
    return <span className={`${styles.badge} ${styles[variant]}`}>{children}</span>;
};
