'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Navbar } from '@/components/layout/Navbar';
import { socialLogin } from '@/app/actions/auth';

export default function LoginPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleTabChange = (tab: 'login' | 'signup') => {
        setActiveTab(tab);
        if (tab === 'signup') {
            router.push('/signup');
        }
    };


    const handleSocialLogin = async (provider: string) => {
        setLoading(true);
        try {
            await socialLogin(provider.toLowerCase());
        } catch (error) {
            console.error('Social login error:', error);
            alert('An unexpected error occurred during login.');
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                if (data.role === 'student') {
                    router.push('/student/dashboard');
                } else if (data.role === 'recruiter') {
                    router.push('/recruiter/dashboard');
                }
            } else {
                alert(data.error || 'Login failed');
            }
        } catch (err) {
            console.error('Login error:', err);
            alert('An unexpected error occurred.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <Navbar />

            <main style={{ padding: '120px 1rem', display: 'flex', justifyContent: 'center' }}>
                <Card className="login-card" style={{ padding: '0', width: '100%', maxWidth: '450px', overflow: 'hidden' }}>

                    {/* Header Section */}
                    <div style={{ padding: '2.5rem 2.5rem 1rem 2.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Welcome to InternEase</h1>
                            <button onClick={() => router.push('/')} style={{ background: 'none', border: 'none', color: 'var(--secondary)', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
                        </div>
                        <p style={{ color: 'var(--secondary)', fontSize: '0.95rem' }}>
                            Access your account or create a new one to get started.
                        </p>
                    </div>

                    {/* Tabs */}
                    <div style={{ display: 'flex', padding: '0 2.5rem', gap: '1rem', marginBottom: '1.5rem' }}>
                        <button
                            onClick={() => handleTabChange('login')}
                            style={{
                                flex: 1,
                                padding: '0.75rem',
                                background: activeTab === 'login' ? 'var(--background)' : 'transparent',
                                border: '1px solid var(--glass-border)',
                                borderRadius: '8px',
                                fontWeight: 600,
                                color: activeTab === 'login' ? 'var(--foreground)' : 'var(--secondary)',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            Login
                        </button>
                        <button
                            onClick={() => handleTabChange('signup')}
                            style={{
                                flex: 1,
                                padding: '0.75rem',
                                background: activeTab === 'signup' ? 'var(--background)' : 'transparent',
                                border: '1px solid transparent', // clean look for inactive
                                borderRadius: '8px',
                                fontWeight: 600,
                                color: 'var(--secondary)',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            Sign Up
                        </button>
                    </div>

                    {/* Form Body */}
                    <div style={{ padding: '0 2.5rem 2.5rem 2.5rem' }}>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>Email</label>
                                <Input
                                    name="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    style={{ width: '100%' }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>Password</label>
                                <Input
                                    name="password"
                                    type="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    style={{ width: '100%' }}
                                />
                            </div>

                            <Button
                                type="submit"
                                style={{
                                    marginTop: '0.5rem',
                                    background: '#10b981', // Green color as requested
                                    color: 'white',
                                    border: 'none',
                                    width: '100%',
                                    padding: '0.8rem',
                                    fontWeight: 600
                                }}
                                disabled={loading}
                            >
                                {loading ? 'Continuing...' : 'Continue'}
                            </Button>
                        </form>

                        {/* Divider */}
                        <div style={{ display: 'flex', alignItems: 'center', margin: '2rem 0', color: 'var(--secondary)', fontSize: '0.8rem' }}>
                            <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }}></div>
                            <span style={{ padding: '0 1rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>OR CONTINUE WITH</span>
                            <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }}></div>
                        </div>

                        {/* Social Buttons */}
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                onClick={() => handleSocialLogin('Google')}
                                style={{
                                    flex: 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    padding: '0.75rem',
                                    background: 'transparent',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: '8px',
                                    color: 'var(--foreground)',
                                    fontWeight: 500,
                                    cursor: 'pointer',
                                    transition: 'background 0.2s'
                                }}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                                Google
                            </button>
                            <button
                                onClick={() => handleSocialLogin('GitHub')}
                                style={{
                                    flex: 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    padding: '0.75rem',
                                    background: 'transparent',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: '8px',
                                    color: 'var(--foreground)',
                                    fontWeight: 500,
                                    cursor: 'pointer',
                                    transition: 'background 0.2s'
                                }}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405 1.02 0 2.04.135 3 .405 2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                </svg>
                                GitHub
                            </button>
                        </div>

                    </div>
                </Card>
            </main>
        </div>
    );
}
