/* eslint-disable @next/next/no-img-element */
import React from 'react';
import styles from './Avatar.module.css';

interface AvatarProps {
    src?: string;
    alt?: string;
    fallback?: string; // Initials
    size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Avatar = ({ src, alt = 'Avatar', fallback = '?', size = 'md' }: AvatarProps) => {
    return (
        <div className={`${styles.avatar} ${styles[size]}`}>
            {src ? (
                <img src={src} alt={alt} className={styles.image} />
            ) : (
                <span>{fallback.substring(0, 2).toUpperCase()}</span>
            )}
        </div>
    );
};
