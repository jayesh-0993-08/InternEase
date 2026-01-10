'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';
import styles from './HowItWorks.module.css';

export default function HowItWorksPage() {
    return (
        <div className={styles.container}>
            <Navbar />

            <header className={styles.hero}>
                <h1 className={styles.title}>How It Works</h1>
                <p className={styles.subtitle}>
                    Move beyond static resumes and keyword filters. InternEase helps you hire through real, <span className={styles.verifiable}>verifiable work</span>.
                </p>
            </header>

            <main>
                {/* Step 1 */}
                <section className={styles.section}>
                    <div className={styles.content}>
                        <div className={styles.stepNumber}>1</div>
                        <h2 className={styles.sectionTitle}>Create Your Profile</h2>
                        <ul className={styles.bulletList}>
                            <li className={styles.bullet}>Set up a creator-style profile where you can share projects, code, prototypes and ideas. Connect through GitHub and LinkedIn for verification.</li>
                            <li className={styles.bullet}>Recruiters can search for talent by skills, interests, or projects.</li>
                        </ul>
                        <div className={styles.buttonGroup}>
                            <Link href="/signup">
                                <Button variant="primary" style={{ background: '#10b981', border: 'none' }}>Sign Up</Button>
                            </Link>
                            <Button variant="outline">Explore Projects</Button>
                        </div>
                    </div>
                    <div className={styles.imageWrapper}>
                        <Image
                            src="/how_it_works_hero_1767563842150.png"
                            alt="Create Your Profile"
                            width={600}
                            height={600}
                            style={{ width: '100%', height: 'auto' }}
                        />
                    </div>
                </section>

                {/* Step 2 */}
                <section className={`${styles.section} ${styles.sectionReverse}`}>
                    <div className={styles.content}>
                        <div className={styles.stepNumber}>2</div>
                        <h2 className={styles.sectionTitle}>Showcase <span className={styles.highlight}>Verified Work</span></h2>
                        <ul className={styles.bulletList}>
                            <li className={styles.bullet}>Continuously post projects, prototypes, and learning milestones.</li>
                            <li className={styles.bullet}>Verify your projects through reputable networks like GitHub, LinkedIn, and custom company challenges.</li>
                            <li className={styles.bullet}>Build up a portfolio that recruiters can explore like a highlight reel.</li>
                        </ul>
                    </div>
                    <div className={styles.imageWrapper}>
                        <Image
                            src="/how_it_works_showcase_1767563863205.png"
                            alt="Showcase Verified Work"
                            width={600}
                            height={600}
                            style={{ width: '100%', height: 'auto' }}
                        />
                    </div>
                </section>

                {/* Step 3 */}
                <section className={styles.section}>
                    <div className={styles.content}>
                        <div className={styles.stepNumber}>3</div>
                        <h2 className={styles.sectionTitle}>AI Evaluation & <span className={styles.highlight}>Feedback</span></h2>
                        <ul className={styles.bulletList}>
                            <li className={styles.bullet}>Recruiters evaluate candidates based on real work with multi-dimensional AI-assisted scoring.</li>
                            <li className={styles.bullet}>Company-defined weightings ensure evaluations align with recruiter priorities, assisted but never replaced by AI.</li>
                            <li className={styles.bullet}>Receive transparent feedback on key strengths and areas for improvement.</li>
                        </ul>
                    </div>
                    <div className={styles.imageWrapper}>
                        <Image
                            src="/how_it_works_ai_eval_1767563884536.png"
                            alt="AI Evaluation & Feedback"
                            width={600}
                            height={600}
                            style={{ width: '100%', height: 'auto' }}
                        />
                    </div>
                </section>

                {/* Step 4 */}
                <section className={`${styles.section} ${styles.sectionReverse}`}>
                    <div className={styles.content}>
                        <div className={styles.stepNumber}>4</div>
                        <h2 className={styles.sectionTitle}>Hire with <span className={styles.highlight}>Confidence</span></h2>
                        <ul className={styles.bulletList}>
                            <li className={styles.bullet}>Trust is built through fair evaluators of real contributions, not just resumes.</li>
                            <li className={styles.bullet}>Recruiters can shortlist, message, and extend offers with confidence.</li>
                            <li className={styles.bullet}>Reference a student's verified track record of innovation and growth.</li>
                        </ul>
                    </div>
                    <div className={styles.imageWrapper}>
                        <Image
                            src="/how_it_works_hire_1767563903557.png"
                            alt="Hire with Confidence"
                            width={600}
                            height={600}
                            style={{ width: '100%', height: 'auto' }}
                        />
                    </div>
                </section>
            </main>

            <section className={styles.bottomBanner}>
                <h2 className={styles.bannerTitle}>Empowering tomorrow's innovators, proven by today's work.</h2>
                <Link href="/signup">
                    <Button variant="primary" size="lg" style={{ padding: '1rem 3rem', fontSize: '1.2rem', background: '#10b981', border: 'none' }}>Get Started</Button>
                </Link>
            </section>

            <footer className={styles.footer}>
                <div>© 2026 InternEase. All rights reserved.</div>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <Link href="/terms">Terms</Link>
                    <Link href="/privacy">Privacy</Link>
                </div>
            </footer>
        </div>
    );
}
