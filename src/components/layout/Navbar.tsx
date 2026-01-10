'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '../ui/Button';
import styles from './Navbar.module.css';

export const Navbar = () => {
    const [isExploreOpen, setIsExploreOpen] = useState(false);

    const exploreItems = [
        {
            title: 'Internships',
            description: 'Browse verified internship opportunities',
            href: '/internships',
            icon: '💼'
        },
        {
            title: 'Mentorship',
            description: 'Connect with industry experts and mentors',
            href: '/student/mentorship',
            icon: '🎓'
        },
        {
            title: 'Wishlist',
            description: 'Your saved internship opportunities',
            href: '/student/wishlist',
            icon: '❤️'
        },
        {
            title: 'Guides',
            description: 'In-depth guides covering career topics',
            href: '/guides',
            icon: '📚'
        },
        {
            title: 'Blog',
            description: 'News, information and community stories',
            href: '/blog',
            icon: '📝'
        }
    ];

    return (
        <nav className={styles.navbar}>
            <Link href="/" className={styles.logo}>
                InternEase.
            </Link>

            <div className={styles.navLinks}>
                <div
                    className={styles.dropdownContainer}
                    onMouseEnter={() => setIsExploreOpen(true)}
                    onMouseLeave={() => setIsExploreOpen(false)}
                >
                    <button className={`${styles.link} ${styles.exploreBtn}`}>
                        Explore
                        <span className={`${styles.chevron} ${isExploreOpen ? styles.chevronOpen : ''}`}>▼</span>
                    </button>

                    {isExploreOpen && (
                        <div className={styles.dropdownMenu}>
                            {exploreItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={styles.dropdownItem}
                                >
                                    <div className={styles.itemIcon}>{item.icon}</div>
                                    <div className={styles.itemContent}>
                                        <div className={styles.itemTitle}>{item.title}</div>
                                        <div className={styles.itemDescription}>{item.description}</div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                <Link href="/how-it-works" className={styles.link}>How it Works</Link>
                <Link href="/about" className={styles.link}>About</Link>
            </div>

            <div className={styles.actions}>
                <Link href="/login">
                    <Button variant="ghost">Log In</Button>
                </Link>
                <Link href="/signup">
                    <Button variant="primary">Get Started</Button>
                </Link>
            </div>
        </nav>
    );
};
