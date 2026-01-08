import React from 'react';
import styles from './Card.module.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'glass' | 'default' | 'clean';
    children: React.ReactNode;
}

export const Card = ({
    variant = 'default',
    className = '',
    children,
    ...props
}: CardProps) => {
    const getVariantClass = () => {
        switch (variant) {
            case 'glass': return styles.glass;
            case 'clean': return styles.clean;
            default: return styles.card;
        }
    };

    return (
        <div className={`${getVariantClass()} ${className}`} {...props}>
            {children}
        </div>
    );
};
