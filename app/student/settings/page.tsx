'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Switch } from '@/components/ui/Switch';

export default function StudentSettingsPage() {
    const [theme, setTheme] = useState('dark');
    const [notifications, setNotifications] = useState({
        jobAlerts: true,
        updates: true,
        newsletter: false
    });

    // Load theme from local storage on mount
    React.useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setTheme(savedTheme);
            document.documentElement.setAttribute('data-theme', savedTheme);
        }
    }, []);

    // Apply theme change
    const changeTheme = (newTheme: string) => {
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    const handleToggle = (key: keyof typeof notifications) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Settings</h1>
            <p style={{ color: 'var(--secondary)', marginBottom: '3rem' }}>Manage your account preferences and settings.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                {/* Appearance */}
                <Card variant="glass" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Appearance</h2>
                    <p style={{ color: 'var(--secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>Customize the look and feel of the app.</p>

                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        {['Light', 'Dark', 'System'].map(mode => (
                            <div
                                key={mode}
                                onClick={() => changeTheme(mode.toLowerCase())}
                                style={{
                                    flex: 1,
                                    minWidth: '120px',
                                    padding: '1.5rem',
                                    border: `2px solid ${theme === mode.toLowerCase() ? 'var(--primary)' : 'var(--glass-border)'}`,
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    textAlign: 'center',
                                    background: theme === mode.toLowerCase() ? 'rgba(59, 130, 246, 0.05)' : 'transparent',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                                    {mode === 'Light' ? '☀️' : mode === 'Dark' ? '🌙' : '💻'}
                                </div>
                                <div style={{ fontWeight: 600 }}>{mode}</div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Notifications */}
                <Card variant="glass" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Notifications</h2>
                    <p style={{ color: 'var(--secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>Manage your email and push notification preferences.</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>New Job Alerts</div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>Receive emails about new jobs that match your preferences.</div>
                            </div>
                            <Switch checked={notifications.jobAlerts} onChange={() => handleToggle('jobAlerts')} />
                        </div>
                        <div style={{ width: '100%', height: '1px', background: 'var(--glass-border)' }}></div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>Application Updates</div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>Get notified about the status of your job applications.</div>
                            </div>
                            <Switch checked={notifications.updates} onChange={() => handleToggle('updates')} />
                        </div>
                        <div style={{ width: '100%', height: '1px', background: 'var(--glass-border)' }}></div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>Newsletter</div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>Subscribe to our weekly newsletter with career tips.</div>
                            </div>
                            <Switch checked={notifications.newsletter} onChange={() => handleToggle('newsletter')} />
                        </div>
                    </div >
                </Card >

                {/* Account */}
                < Card variant="glass" style={{ padding: '2rem' }
                }>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Account</h2>
                    <p style={{ color: 'var(--secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>Manage your account settings.</p>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                        <div style={{ color: 'var(--secondary)' }}>Change your account password.</div>
                        <Button variant="outline">Change Password</Button>
                    </div >

                    <div style={{ width: '100%', height: '1px', background: 'var(--glass-border)', marginBottom: '2rem' }}></div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                            <div style={{ fontWeight: 600, color: 'var(--error)', marginBottom: '0.2rem' }}>Delete Account</div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>Permanently delete your account and all associated data.</div>
                        </div>
                        <Button variant="primary" style={{ background: 'var(--error)', border: 'none' }}>Delete Account</Button>
                    </div >
                </Card >
            </div >
        </div >
    );
}
