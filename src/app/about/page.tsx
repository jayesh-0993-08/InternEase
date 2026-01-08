'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';
import styles from './AboutUs.module.css';

export default function AboutUsPage() {
    const team = [
        {
            name: "Aarav Sharma",
            role: "Founder & CEO",
            bio: "Tech entrepreneur passionate about reinventing hiring for the next generation.",
            image: "/aarav_sharma.png",
            initials: "AS"
        },
        {
            name: "Ananya Iyer",
            role: "Head of Community",
            bio: "Community builder focused on connecting and inspiring students worldwide.",
            initials: "AI"
        },
        {
            name: "Rohan Verma",
            role: "CTO",
            bio: "Engineering expert creating impactful, ethical AI solutions for talent matching.",
            initials: "RV"
        },
        {
            name: "Diya Nair",
            role: "Lead Product Designer",
            bio: "Product designer dedicated to student-centric innovation and clean UI.",
            initials: "DN"
        }
    ];

    const whyFeatures = [
        {
            title: "Creator Economy for Interns",
            desc: "Creator-style profiles let students showcase their projects just like they would on GitHub or Instagram.",
            image: "/how_it_works_hero_1767563842150.png"
        },
        {
            title: "Transparent and Ethical AI",
            desc: "AI highlights talent based on verified work, with recruiter priorities and ethical transparency at its core.",
            image: "/how_it_works_ai_eval_1767563884536.png"
        },
        {
            title: "Learning and Community",
            desc: "A rich ecosystem where students learn, grow, and connect with peers and mentors aiming for innovation.",
            image: "/about_us_hero.png"
        }
    ];

    return (
        <div className={styles.container}>
            <Navbar />

            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.title}>About Us</h1>
                    <h2 className={styles.subtitle}>Revolutionizing hiring for students and employers.</h2>
                    <p className={styles.description}>
                        InternEase is transforming the way students and employers connect. We believe in a fair and dynamic hiring process that highlights real skills and verified work over static resumes.
                    </p>
                </div>
                <div className={styles.heroImage}>
                    <Image
                        src="/about_us_hero.png"
                        alt="About Us Hero"
                        width={600}
                        height={500}
                        style={{ width: '100%', height: 'auto' }}
                    />
                </div>
            </section>

            <section className={styles.grid}>
                <div className={styles.card}>
                    <div className={styles.cardImage}>
                        <Image src="/how_it_works_showcase_1767563863205.png" alt="Mission" width={300} height={200} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <h3 className={styles.cardTitle}>Our Mission</h3>
                    <p className={styles.cardText}>To advance opportunity by supporting students and empowering employers, creating a portfolio-first community where real abilities shine.</p>
                </div>
                <div className={styles.card}>
                    <div className={styles.cardImage}>
                        <Image src="/how_it_works_hero_1767563842150.png" alt="Vision" width={300} height={200} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <h3 className={styles.cardTitle}>Our Vision</h3>
                    <p className={styles.cardText}>To build the future of hiring by fostering a world where fair, transparent, and portfolio-driven connections reveal genuine potential.</p>
                </div>
                <div className={styles.card}>
                    <div className={styles.cardImage}>
                        <Image src="/how_it_works_ai_eval_1767563884536.png" alt="How We're Different" width={300} height={200} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <h3 className={styles.cardTitle}>How We're Different</h3>
                    <p className={styles.cardText}>We use AI ethically to highlight real student work, moving beyond static keyword filters to offer a fair, continuous showcase of capabilities.</p>
                </div>
            </section>

            <section className={styles.whySection}>
                <h2 className={styles.sectionTitle}>Why InternEase?</h2>
                <div className={styles.whyGrid}>
                    {whyFeatures.map((feature, i) => (
                        <div key={i} className={styles.whyCard}>
                            <div className={styles.whyImage}>
                                <Image
                                    src={feature.image}
                                    alt={feature.title}
                                    width={400}
                                    height={250}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <h3 className={styles.cardTitle} style={{ fontSize: '1.25rem' }}>{feature.title}</h3>
                            <p className={styles.cardText}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.teamSection}>
                <h2 className={styles.sectionTitle}>Meet the Team</h2>
                <p className={styles.teamIntro}>
                    We're a passionate, mission-driven team dedicated to reshaping the hiring landscape for the next generation of builders and creators.
                </p>
                <div className={styles.teamGrid}>
                    {team.map((member, i) => (
                        <div key={i} className={styles.memberCard}>
                            {member.image ? (
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    width={300}
                                    height={300}
                                    className={styles.avatar}
                                />
                            ) : (
                                <div className={styles.placeholderAvatar}>
                                    {member.initials}
                                </div>
                            )}
                            <h3 className={styles.memberName}>{member.name}</h3>
                            <span className={styles.memberRole}>{member.role}</span>
                            <p className={styles.memberBio}>{member.bio}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.ctaSection}>
                <h2 className={styles.ctaTitle}>Build skills. Share projects. Get hired on InternEase.</h2>
                <Link href="/signup">
                    <Button variant="primary" size="lg" style={{ padding: '1rem 3rem', fontSize: '1.2rem', background: '#10b981', border: 'none' }}>Get Started</Button>
                </Link>
            </section>
        </div>
    );
}
