'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import styles from './Wishlist.module.css';
import internshipsData from '../../../../data/internships.json';

export default function WishlistPage() {
    const [wishlistIds, setWishlistIds] = useState<number[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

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

    if (!isLoaded) return null;

    return (
        <div className={styles.container}>
            <Navbar />

            <main className={styles.main}>
                <header className={styles.header}>
                    <h1 className={styles.title}>My Saved Internships</h1>
                    <p className={styles.subtitle}>You have {wishlistedInternships.length} internship{wishlistedInternships.length !== 1 ? 's' : ''} saved in your wishlist.</p>
                </header>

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
                        {wishlistedInternships.map((job) => (
                            <Card key={job.id} variant="glass" className={styles.jobCard}>
                                <div className={styles.jobHeader}>
                                    <div className={styles.companyInfo}>
                                        <div className={styles.logoBox}>
                                            <Image src={job.logo} alt={job.company} width={60} height={60} unoptimized />
                                        </div>
                                        <div>
                                            <h3 className={styles.jobTitle}>{job.title}</h3>
                                            <p className={styles.companyName}>{job.company}</p>
                                        </div>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        onClick={() => removeFromWishlist(job.id)}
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
                                </div>

                                <div className={styles.jobTags}>
                                    {job.tags.slice(0, 3).map(tag => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                    {job.tags.length > 3 && <span className={styles.tag}>+{job.tags.length - 3} more</span>}
                                </div>

                                <div className={styles.cardFooter}>
                                    <Button variant="outline" size="sm" onClick={() => window.location.href = `/internships`}>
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
        </div>
    );
}
