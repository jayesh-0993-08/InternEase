'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import styles from './Profile.module.css';

interface ProfileSettingsProps {
    onLogout?: () => void;
}

export const ProfileSettings = ({ onLogout }: ProfileSettingsProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'main' | 'personal' | 'privacy' | 'notifications' | 'login' | 'help'>('main');

    // Local state for settings (mock)
    const [personalInfo, setPersonalInfo] = useState({
        name: 'Jayesh',
        email: 'jayesh@example.com',
        bio: 'Passionate about coding and design. Interning at InternEase.'
    });

    const [privacy, setPrivacy] = useState({
        isPrivate: false,
        twoFactor: true
    });

    const [notifications, setNotifications] = useState({
        email: true,
        push: false
    });

    const toggleMenu = () => {
        setIsOpen(!isOpen);
        if (!isOpen) setActiveTab('main');
    };

    const renderToggle = (id: string, active: boolean, onToggle: () => void) => (
        <div
            className={`${styles.switch} ${active ? styles.switchActive : ''}`}
            onClick={onToggle}
        >
            <div className={styles.switchHandle} />
        </div>
    );

    const renderMainMenu = () => (
        <div className={styles.menuList}>
            {[
                { label: 'Personal Information', icon: '👤', tab: 'personal' },
                { label: 'Privacy & Security', icon: '🔒', tab: 'privacy' },
                { label: 'Notifications', icon: '🔔', tab: 'notifications' },
                { label: 'Login Activity', icon: '📱', tab: 'login' },
                { label: 'Help & Support', icon: '❓', tab: 'help' },
            ].map((option, idx) => (
                <button
                    key={idx}
                    className={styles.menuItem}
                    onClick={() => setActiveTab(option.tab as any)}
                >
                    <span className={styles.menuIcon}>{option.icon}</span>
                    <span className={styles.menuLabel}>{option.label}</span>
                    <span style={{ marginLeft: 'auto', opacity: 0.3 }}>›</span>
                </button>
            ))}
            <div className={styles.menuDivider} />
            <button
                className={`${styles.menuItem} ${styles.logoutItem}`}
                onClick={() => {
                    if (onLogout) onLogout();
                    else window.location.href = '/login';
                }}
            >
                <span className={styles.menuIcon}>🚪</span>
                <span className={styles.menuLabel}>Log Out</span>
            </button>
        </div>
    );

    const renderPersonal = () => (
        <div className={styles.settingsContent}>
            <div className={styles.settingsForm}>
                <div className={styles.formGroup}>
                    <label>Full Name</label>
                    <input
                        className={styles.formInput}
                        value={personalInfo.name}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>Email Address</label>
                    <input
                        className={styles.formInput}
                        value={personalInfo.email}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>Bio</label>
                    <textarea
                        className={styles.formInput}
                        rows={4}
                        value={personalInfo.bio}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, bio: e.target.value })}
                    />
                </div>
                <Button size="sm" fullWidth onClick={() => setActiveTab('main')}>Save Changes</Button>
            </div>
        </div>
    );

    const renderPrivacy = () => (
        <div className={styles.settingsContent}>
            <div className={styles.toggleGroup}>
                <div className={styles.toggleLabel}>
                    <span>Private Account</span>
                    <span>Only approved people can see your profile</span>
                </div>
                {renderToggle('private', privacy.isPrivate, () => setPrivacy({ ...privacy, isPrivate: !privacy.isPrivate }))}
            </div>
            <div className={styles.toggleGroup}>
                <div className={styles.toggleLabel}>
                    <span>Two-Factor Authentication</span>
                    <span>Enhanced security via email code</span>
                </div>
                {renderToggle('2fa', privacy.twoFactor, () => setPrivacy({ ...privacy, twoFactor: !privacy.twoFactor }))}
            </div>
        </div>
    );

    const renderNotifications = () => (
        <div className={styles.settingsContent}>
            <div className={styles.toggleGroup}>
                <div className={styles.toggleLabel}>
                    <span>Email Notifications</span>
                    <span>Receive internship updates via email</span>
                </div>
                {renderToggle('email', notifications.email, () => setNotifications({ ...notifications, email: !notifications.email }))}
            </div>
            <div className={styles.toggleGroup}>
                <div className={styles.toggleLabel}>
                    <span>Push Notifications</span>
                    <span>Receive instant alerts in browser</span>
                </div>
                {renderToggle('push', notifications.push, () => setNotifications({ ...notifications, push: !notifications.push }))}
            </div>
        </div>
    );

    const renderLogin = () => (
        <div className={styles.settingsContent}>
            {[
                { device: 'Windows PC • Mumbai, India', time: 'Active now', icon: '💻' },
                { device: 'iPhone 13 • Delhi, India', time: '2 hours ago', icon: '📱' },
                { device: 'MacBook Pro • Bangalore, India', time: 'Yesterday', icon: '💻' },
            ].map((login, i) => (
                <div key={i} className={styles.loginItem}>
                    <div className={styles.loginHeader}>
                        <span className={styles.loginDevice}>{login.icon} {login.device}</span>
                        {i === 0 && <span className={styles.loginStatus}>Active</span>}
                    </div>
                    <span className={styles.loginMeta}>{login.time}</span>
                </div>
            ))}
        </div>
    );

    const renderHelp = () => (
        <div className={styles.settingsContent}>
            {[
                { q: 'How do I apply for internships?', a: 'Click on any internship card and press the "Apply Now" button.' },
                { q: 'Can I change my profile picture?', a: 'Currently, profile pictures are tied to your signup data. Editing will be available soon.' },
                { q: 'How does the wishlist work?', a: 'Click the heart icon on any internship to save it to your wishlist page.' },
            ].map((faq, i) => (
                <div key={i} className={styles.faqItem}>
                    <p className={styles.faqQuestion}>{faq.q}</p>
                    <p className={styles.faqAnswer}>{faq.a}</p>
                </div>
            ))}
        </div>
    );

    const getHeaderTitle = () => {
        switch (activeTab) {
            case 'personal': return 'Personal Info';
            case 'privacy': return 'Privacy & Security';
            case 'notifications': return 'Notifications';
            case 'login': return 'Login Activity';
            case 'help': return 'Help & Support';
            default: return 'Settings';
        }
    };

    return (
        <>
            <Button
                variant="ghost"
                style={{ padding: '0.5rem', fontSize: '1.25rem' }}
                onClick={toggleMenu}
            >
                ⚙️
            </Button>

            {isOpen && (
                <div className={styles.modalOverlay} onClick={toggleMenu}>
                    <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.modalHeader}>
                            {activeTab !== 'main' && (
                                <button className={styles.backBtn} onClick={() => setActiveTab('main')}>
                                    ←
                                </button>
                            )}
                            <h3>{getHeaderTitle()}</h3>
                            <button className={styles.closeBtn} onClick={toggleMenu}>×</button>
                        </div>

                        {activeTab === 'main' && renderMainMenu()}
                        {activeTab === 'personal' && renderPersonal()}
                        {activeTab === 'privacy' && renderPrivacy()}
                        {activeTab === 'notifications' && renderNotifications()}
                        {activeTab === 'login' && renderLogin()}
                        {activeTab === 'help' && renderHelp()}
                    </div>
                </div>
            )}
        </>
    );
};
