import React from 'react';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
    children: React.ReactNode;
}

export const Button = ({
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className = '',
    children,
    ...props
}: ButtonProps) => {
    const rootClassName = `
    ${styles.button} 
    ${styles[variant]} 
    ${styles[size]}
    ${fullWidth ? styles.fullWidth : ''} 
    ${className}
  `.trim();

    return (
        <button className={rootClassName} {...props}>
            {children}
        </button>
    );
};
