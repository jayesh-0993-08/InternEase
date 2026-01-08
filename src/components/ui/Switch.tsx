import React from 'react';
import styles from './Switch.module.css';

interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> { }

export const Switch = (props: SwitchProps) => {
    return (
        <label className={styles.switch}>
            <input type="checkbox" {...props} />
            <span className={styles.slider}></span>
        </label>
    );
};
