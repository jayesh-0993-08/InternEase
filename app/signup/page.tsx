'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Navbar } from '@/components/layout/Navbar';
import { Card } from '@/components/ui/Card';

export default function SignupSelectionPage() {
    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <Navbar />
            <main style={{ padding: '8rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem', textAlign: 'center' }}>
                    Join <span style={{ background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>InternEase</span>
                </h1>
                <p style={{ color: 'var(--secondary)', marginBottom: '3rem', fontSize: '1.2rem', textAlign: 'center' }}>
                    Choose how you want to use the platform
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', maxWidth: '800px', width: '100%' }}>
                    {/* Student Card */}
                    <Card variant="glass" style={{ padding: '3rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', height: '100%' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>
                            🎓
                        </div>
                        <div style={{ flex: 1 }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>I'm a Student</h2>
                            <p style={{ color: 'var(--secondary)', lineHeight: 1.6 }}>
                                Build your project portfolio, get verified, and land your dream internship.
                            </p>
                        </div>
                        <Link href="/signup/student" style={{ width: '100%' }}>
                            <Button variant="primary" style={{ width: '100%', padding: '1rem' }}>Join as Student</Button>
                        </Link>
                    </Card>

                    {/* Recruiter Card */}
                    <Card variant="glass" style={{ padding: '3rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', height: '100%' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>
                            💼
                        </div>
                        <div style={{ flex: 1 }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>I'm a Recruiter</h2>
                            <p style={{ color: 'var(--secondary)', lineHeight: 1.6 }}>
                                Discover top talent based on real skills and projects, not just resumes.
                            </p>
                        </div>
                        <Link href="/signup/recruiter" style={{ width: '100%' }}>
                            <Button variant="outline" style={{ width: '100%', padding: '1rem' }}>Join as Recruiter</Button>
                        </Link>
                    </Card>
                </div>
            </main>
        </div>
    );
}
