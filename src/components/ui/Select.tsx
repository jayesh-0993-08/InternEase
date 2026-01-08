import React from 'react';
import styles from './Select.module.css';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    options: { label: string; value: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ label, options, className = '', ...props }, ref) => {
        return (
            <div className={styles.selectWrapper}>
                {label && <label className={styles.label}>{label}</label>}
                <select
                    ref={ref}
                    className={`${styles.select} ${className}`}
                    {...props}
                >
                    <option value="" disabled>Select an option...</option>
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            </div>
        );
    }
);

Select.displayName = 'Select';
