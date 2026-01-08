'use client';

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import styles from './StudentDashboard.module.css';

const mockJobs = [
    {
        id: 1,
        role: 'Frontend Engineering Intern',
        company: 'Vercel',
        match: 98,
        tags: ['React', 'Next.js', 'Typescript'],
    },
    {
        id: 2,
        role: 'Product Design Intern',
        company: 'Linear',
        match: 94,
        tags: ['Figma', 'UI/UX', 'System Design'],
    },
    {
        id: 3,
        role: 'Full Stack Junior Developer',
        company: 'Supabase',
        match: 89,
        tags: ['PostgreSQL', 'React', 'Go'],
    },
];

export default function StudentDashboard() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await fetch('/api/student/profile/fetch');
                if (response.ok) {
                    const data = await response.json();
                    setUser(data.user);
                }
            } catch (err) {
                console.error('Failed to fetch profile', err);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const firstName = user?.firstName || 'Student';

    return (
        <div>
            <header className={styles.header}>
                <h1 className={styles.welcome}>
                    {loading ? 'Welcome back...' : `Welcome back, ${firstName}! 👋`}
                </h1>
                <p style={{ color: 'var(--secondary)' }}>Here&apos;s what&apos;s happening with your applications today.</p>
            </header>

            {/* Stats */}
            <section className={styles.statsGrid}>
                <Card className={styles.statCard}>
                    <span className={styles.statValue}>12</span>
                    <span className={styles.statLabel}>Active Applications</span>
                </Card>
                <Card className={styles.statCard}>
                    <span className={styles.statValue}>4</span>
                    <span className={styles.statLabel}>Interview Requests</span>
                </Card>
                <Card className={styles.statCard}>
                    <span className={styles.statValue}>85%</span>
                    <span className={styles.statLabel}>Profile Completion</span>
                </Card>
            </section>

            {/* Recommended Jobs */}
            <section>
                <h2 className={styles.sectionTitle}>Recommended for You</h2>
                <div className={styles.jobsGrid}>
                    {mockJobs.map((job) => (
                        <Card key={job.id} variant="glass" className={styles.jobCard}>
                            <div className={styles.matchBadge}>{job.match}% Match</div>
                            <h3 className={styles.jobRole}>{job.role}</h3>
                            <p className={styles.companyName}>{job.company}</p>

                            <div className={styles.tags}>
                                {job.tags.map(tag => (
                                    <Badge key={tag} variant="default">{tag}</Badge>
                                ))}
                            </div>

                            <div style={{ marginTop: '1.5rem' }}>
                                <Button fullWidth variant="outline">View Details</Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}
