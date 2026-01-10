'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import styles from './Wishlist.module.css';
import internshipsData from '../../../../data/internships.json';
import { JobDetailsModal } from '@/app/internships/JobDetailsModal';

export default function WishlistPage() {
    const [wishlistIds, setWishlistIds] = useState<number[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [selectedJob, setSelectedJob] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filterCategory, setFilterCategory] = useState<string>('All');

    useEffect(() => {
        const savedWishlist = localStorage.getItem('internship_wishlist');
        if (savedWishlist) {
            try {
                setWishlistIds(JSON.parse(savedWishlist));
            } catch (e) {
                console.error('Failed to parse wishlist', e);
            }
        }
        setIsLoaded(true);
    }, []);

    const removeFromWishlist = (id: number) => {
        const newWishlist = wishlistIds.filter(item => item !== id);
        setWishlistIds(newWishlist);
        localStorage.setItem('internship_wishlist', JSON.stringify(newWishlist));
    };

    const wishlistedInternships = internshipsData.filter(job => wishlistIds.includes(job.id));

    // Get unique categories
    const categories = ['All', ...Array.from(new Set(wishlistedInternships.map(job => job.category)))];

    // Filter by category
    const filteredInternships = filterCategory === 'All'
        ? wishlistedInternships
        : wishlistedInternships.filter(job => job.category === filterCategory);

    // Calculate statistics
    const stats = {
        total: wishlistedInternships.length,
        verified: wishlistedInternships.filter(job => job.status === 'Verified').length,
        remote: wishlistedInternships.filter(job => job.type === 'Remote').length,
        paid: wishlistedInternships.filter(job => job.paymentType === 'Paid').length,
    };

    if (!isLoaded) return null;

    return (
        <div className={styles.container}>
            <Navbar />

            <main className={styles.main}>
                <header className={styles.header}>
                    <h1 className={styles.title}>My Saved Internships</h1>
                    <p className={styles.subtitle}>
                        You have {wishlistedInternships.length} internship{wishlistedInternships.length !== 1 ? 's' : ''} saved in your wishlist.
                    </p>
                </header>

                {wishlistedInternships.length > 0 && (
                    <div className={styles.statsGrid}>
                        <Card variant="glass" className={styles.statCard}>
                            <div className={styles.statIcon}>📊</div>
                            <div className={styles.statValue}>{stats.total}</div>
                            <div className={styles.statLabel}>Total Saved</div>
                        </Card>
                        <Card variant="glass" className={styles.statCard}>
                            <div className={styles.statIcon}>✅</div>
                            <div className={styles.statValue}>{stats.verified}</div>
                            <div className={styles.statLabel}>Verified</div>
                        </Card>
                        <Card variant="glass" className={styles.statCard}>
                            <div className={styles.statIcon}>🏠</div>
                            <div className={styles.statValue}>{stats.remote}</div>
                            <div className={styles.statLabel}>Remote</div>
                        </Card>
                        <Card variant="glass" className={styles.statCard}>
                            <div className={styles.statIcon}>💰</div>
                            <div className={styles.statValue}>{stats.paid}</div>
                            <div className={styles.statLabel}>Paid</div>
                        </Card>
                    </div>
                )}

                {wishlistedInternships.length > 0 && (
                    <div className={styles.filterBar}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`${styles.filterBtn} ${filterCategory === cat ? styles.filterBtnActive : ''}`}
                                onClick={() => setFilterCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                )}

                {wishlistedInternships.length === 0 ? (
                    <Card variant="glass" className={styles.emptyCard}>
                        <div className={styles.emptyIcon}>📂</div>
                        <h3>Your wishlist is empty</h3>
                        <p>Start exploring internships and save the ones you like!</p>
                        <Button onClick={() => window.location.href = '/internships'} variant="primary" style={{ marginTop: '1.5rem' }}>
                            Browse Internships
                        </Button>
                    </Card>
                ) : (
                    <div className={styles.wishlistGrid}>
                        {filteredInternships.map((job) => (
                            <Card
                                key={job.id}
                                variant="glass"
                                className={styles.jobCard}
                            >
                                <div className={styles.jobHeader}>
                                    <div className={styles.companyInfo}>
                                        <div className={styles.logoBox}>
                                            <Image src={job.logo} alt={job.company} width={60} height={60} unoptimized />
                                        </div>
                                        <div>
                                            <h3 className={styles.jobTitle}>{job.title}</h3>
                                            <p className={styles.companyName}>{job.company}</p>
                                            {job.status === 'Verified' && (
                                                <span className={styles.verifiedBadge}>✓ Verified</span>
                                            )}
                                        </div>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeFromWishlist(job.id);
                                        }}
                                        className={styles.removeBtn}
                                        title="Remove from wishlist"
                                    >
                                        ❤️
                                    </Button>
                                </div>

                                <div className={styles.jobMeta}>
                                    <span>📍 {job.location}</span>
                                    <span>💰 {job.salary}</span>
                                    <span>🕒 {job.timing}</span>
                                    <span>🏢 {job.type}</span>
                                </div>

                                <div className={styles.jobTags}>
                                    {job.tags.slice(0, 4).map(tag => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                    {job.tags.length > 4 && <span className={styles.tag}>+{job.tags.length - 4}</span>}
                                </div>

                                <div className={styles.jobFooter}>
                                    <div className={styles.recruiterInfo}>
                                        <Avatar src="" fallback={job.recruiter.name} size="sm" />
                                        <span className={styles.recruiterName}>{job.recruiter.name}</span>
                                    </div>
                                    <div className={styles.matchScore}>
                                        <div className={styles.scoreBar}>
                                            <div className={styles.scoreProgress} style={{ width: `${job.score * 10}%` }}></div>
                                        </div>
                                        <span className={styles.scoreText}>{job.score}/10</span>
                                    </div>
                                </div>

                                <div className={styles.cardFooter}>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                            setSelectedJob(job);
                                            setIsModalOpen(true);
                                        }}
                                    >
                                        View Details
                                    </Button>
                                    <Button variant="primary" size="sm">
                                        Apply Now
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </main>

            <JobDetailsModal
                job={selectedJob}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}
