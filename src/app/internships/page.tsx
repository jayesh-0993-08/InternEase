'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import styles from './Internships.module.css';
import internships from '../../../data/internships.json';

export default function InternshipsPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const [wishlist, setWishlist] = useState<number[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeSearch, setActiveSearch] = useState('');
    const [activeStatus, setActiveStatus] = useState<string | null>(null);

    // Load wishlist from localStorage on mount
    React.useEffect(() => {
        const savedWishlist = localStorage.getItem('internship_wishlist');
        if (savedWishlist) {
            try {
                setWishlist(JSON.parse(savedWishlist));
            } catch (e) {
                console.error('Failed to parse wishlist', e);
            }
        }
    }, []);

    // Save wishlist to localStorage whenever it changes
    React.useEffect(() => {
        localStorage.setItem('internship_wishlist', JSON.stringify(wishlist));
    }, [wishlist]);

    const toggleWishlist = (id: number) => {
        setWishlist(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    interface FilterState {
        workType: string[];
        jobType: string[];
        payment: string[];
        days: string[];
        userType: string[];
        skills: string[];
        location: string;
        category: string;
        datePosted: string;
    }

    const [filters, setFilters] = useState<FilterState>({
        workType: [],
        jobType: [],
        payment: [],
        days: [],
        userType: [],
        skills: [],
        location: 'All',
        category: 'All',
        datePosted: 'Anytime'
    });

    const allSkills = [
        "React", "Node.js", "Python", "Java", "C++", "TypeScript",
        "MongoDB", "SQL", "UI/UX", "Figma", "AWS", "DevOps",
        "Machine Learning", "Data Science", "Marketing", "SEO",
        "Content Writing", "Flutter", "Android", "iOS", "Blockchain",
        "Cybersecurity", "Excel", "Project Management"
    ];

    const locations = ["All", "Mumbai", "Bangalore", "Gurugram", "Noida", "Chennai", "Hyderabad", "Pune", "Remote"];
    const categories = ["All", "Engineering", "Design", "Marketing", "Finance", "Operations", "HR", "Sales"];
    const dateOptions = ["Anytime", "Last 24h", "Last Week", "Last Month"];

    const toggleFilter = (key: keyof FilterState, value: string) => {
        setFilters(prev => {
            const current = (prev[key] as string[]) || [];
            return {
                ...prev,
                [key]: current.includes(value)
                    ? current.filter(v => v !== value)
                    : [...current, value]
            };
        });
        setCurrentPage(1);
    };

    const updateFilter = (key: keyof FilterState, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setCurrentPage(1);
    };

    const toggleSkill = (skill: string) => {
        setFilters(prev => {
            const current = prev.skills || [];
            const newSkills = current.includes(skill)
                ? current.filter((s: string) => s !== skill)
                : [...current, skill];
            return { ...prev, skills: newSkills };
        });
        setCurrentPage(1);
    };

    const selectedSkills = filters.skills || [];

    const filteredInternships = internships.filter(job => {
        const skillMatch = selectedSkills.length === 0 || job.tags.some(tag => selectedSkills.includes(tag));
        const workTypeMatch = filters.workType.length === 0 || filters.workType.includes(job.type);
        const jobTypeMatch = filters.jobType.length === 0 || filters.jobType.includes(job.timing);
        const paymentMatch = filters.payment.length === 0 || filters.payment.includes(job.paymentType);
        const daysMatch = filters.days.length === 0 || filters.days.includes(job.workingDays);
        const userTypeMatch = filters.userType.length === 0 || filters.userType.includes(job.userType);
        const locationMatch = filters.location === 'All' || job.location === filters.location;
        const categoryMatch = filters.category === 'All' || job.category === filters.category;

        // Simple date logic for this mock
        let dateMatch = true;
        if (filters.datePosted === 'Last 24h') dateMatch = job.posted === 'Today';
        if (filters.datePosted === 'Last Week') dateMatch = !job.posted.includes('month');

        const searchMatch = activeSearch === '' ||
            job.company.toLowerCase().includes(activeSearch.toLowerCase()) ||
            job.title.toLowerCase().includes(activeSearch.toLowerCase());

        const statusMatch = activeStatus === null || job.status === activeStatus;

        return skillMatch && workTypeMatch && jobTypeMatch && paymentMatch && daysMatch && userTypeMatch && locationMatch && categoryMatch && dateMatch && searchMatch && statusMatch;
    });

    const totalPages = Math.ceil(filteredInternships.length / itemsPerPage);
    const paginatedInternships = filteredInternships.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className={styles.container}>
            <Navbar />

            <section className={styles.searchHeader}>
                <div className={styles.searchBar}>
                    <span style={{ color: 'var(--secondary)' }}>🔍</span>
                    <input
                        type="text"
                        placeholder="Search internships..."
                        className={styles.searchInput}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && setActiveSearch(searchQuery)}
                    />
                    <div className={styles.skillMultiSelect}>
                        <div className={styles.multiSelectTrigger}>
                            {selectedSkills.length === 0 ? (
                                <span style={{ color: 'var(--secondary)', fontSize: '0.9rem' }}>Select Skills</span>
                            ) : (
                                <div className={styles.selectedTags}>
                                    {selectedSkills.map(skill => (
                                        <span key={skill} className={styles.selectedTag}>
                                            {skill}
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    toggleSkill(skill);
                                                }}
                                                className={styles.removeSkillBtn}
                                            >×</button>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className={styles.skillDropdown}>
                            {allSkills.map(skill => (
                                <div
                                    key={skill}
                                    className={`${styles.skillOption} ${selectedSkills.includes(skill) ? styles.activeOption : ''}`}
                                    onClick={() => toggleSkill(skill)}
                                >
                                    {skill}
                                    {selectedSkills.includes(skill) && <span style={{ marginLeft: 'auto' }}>✓</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                    <select
                        className={styles.filterSelect}
                        value={filters.location}
                        onChange={(e) => updateFilter('location', e.target.value)}
                    >
                        {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                    </select>
                    <select
                        className={styles.filterSelect}
                        value={filters.category}
                        onChange={(e) => updateFilter('category', e.target.value)}
                    >
                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                    <select
                        className={styles.filterSelect}
                        value={filters.datePosted}
                        onChange={(e) => updateFilter('datePosted', e.target.value)}
                    >
                        {dateOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                    <Button
                        variant="primary"
                        style={{ padding: '0.5rem 1.5rem', borderRadius: '12px' }}
                        onClick={() => setActiveSearch(searchQuery)}
                    >
                        Search
                    </Button>
                </div>
            </section>

            <div className={styles.mainLayout}>
                <aside className={styles.sidebarFilters}>
                    <div className={styles.filterTitle}>
                        <span>Filters</span>
                        <span
                            style={{ fontSize: '0.8rem', color: 'var(--primary)', cursor: 'pointer' }}
                            onClick={() => setFilters({
                                workType: [], jobType: [], payment: [], days: [], userType: [], skills: [],
                                location: 'All', category: 'All', datePosted: 'Anytime'
                            })}
                        >Clear All</span>
                    </div>

                    <div className={styles.filterGroup}>
                        <h4 className={styles.filterTitleSub}>Work Type</h4>
                        {["On-site", "Remote", "Hybrid"].map(type => (
                            <label key={type} className={styles.checkboxItem}>
                                <input
                                    type="checkbox"
                                    checked={filters.workType.includes(type)}
                                    onChange={() => toggleFilter('workType', type)}
                                /> {type}
                            </label>
                        ))}
                    </div>

                    <div className={styles.filterGroup}>
                        <h4 className={styles.filterTitleSub}>Job Type</h4>
                        {["Full-time", "Part-time"].map(type => (
                            <label key={type} className={styles.checkboxItem}>
                                <input
                                    type="checkbox"
                                    checked={filters.jobType.includes(type)}
                                    onChange={() => toggleFilter('jobType', type)}
                                /> {type}
                            </label>
                        ))}
                    </div>

                    <div className={styles.filterGroup}>
                        <h4 className={styles.filterTitleSub}>Payment</h4>
                        {["Paid", "Unpaid"].map(p => (
                            <label key={p} className={styles.checkboxItem}>
                                <input
                                    type="checkbox"
                                    checked={filters.payment.includes(p)}
                                    onChange={() => toggleFilter('payment', p)}
                                /> {p}
                            </label>
                        ))}
                    </div>

                    <div className={styles.filterGroup}>
                        <h4 className={styles.filterTitleSub}>Working Days</h4>
                        {["5 Days", "6 Days"].map(d => (
                            <label key={d} className={styles.checkboxItem}>
                                <input
                                    type="checkbox"
                                    checked={filters.days.includes(d)}
                                    onChange={() => toggleFilter('days', d)}
                                /> {d}
                            </label>
                        ))}
                    </div>

                    <div className={styles.filterGroup}>
                        <h4 className={styles.filterTitleSub}>User Type</h4>
                        {["Students", "Graduates"].map(u => (
                            <label key={u} className={styles.checkboxItem}>
                                <input
                                    type="checkbox"
                                    checked={filters.userType.includes(u)}
                                    onChange={() => toggleFilter('userType', u)}
                                /> {u}
                            </label>
                        ))}
                    </div>

                    <div className={styles.sidebarIllustration}>
                        <Image
                            src="/how_it_works_hero_1767563842150.png"
                            alt="Working Illustration"
                            width={200}
                            height={150}
                            style={{ width: '100%', height: 'auto' }}
                        />
                    </div>
                </aside>

                <main className={styles.contentArea}>
                    <div className={styles.welcomeHero}>
                        <div className={styles.heroContent}>
                            <h2 className={styles.heroTitle}>Discover Verified Internship Opportunities</h2>
                            <p className={styles.heroSubtitle}>Find dynamic internship roles at top companies based on real skills, projects, and potential.</p>
                        </div>
                        <div className={styles.heroIllustration}>
                            <Image
                                src="/about_us_hero.png"
                                alt="Collaborative Working"
                                width={300}
                                height={200}
                                style={{ width: '100%', height: 'auto' }}
                            />
                        </div>
                    </div>

                    <div className={styles.quickFilters}>
                        <div
                            className={`${styles.quickFilterCard} ${activeStatus === 'Verified' ? styles.activeQuickFilter : ''}`}
                            onClick={() => setActiveStatus(activeStatus === 'Verified' ? null : 'Verified')}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && setActiveStatus(activeStatus === 'Verified' ? null : 'Verified')}
                        >
                            <div className={styles.quickFilterTitle}>Verified By Trusted</div>
                            <div className={styles.quickFilterLabel}>GitHub, LinkedIn</div>
                        </div>
                        <div
                            className={`${styles.quickFilterCard} ${activeStatus === 'Top Match' ? styles.activeQuickFilter : ''}`}
                            onClick={() => setActiveStatus(activeStatus === 'Top Match' ? null : 'Top Match')}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && setActiveStatus(activeStatus === 'Top Match' ? null : 'Top Match')}
                        >
                            <div className={styles.quickFilterTitle}>Transparent AI Eval</div>
                            <div className={styles.quickFilterLabel}>Average Score: 8.7</div>
                        </div>
                        <div
                            className={styles.quickFilterCard}
                            onClick={() => alert("Connecting to a recruiter...")}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && alert("Connecting to a recruiter...")}
                        >
                            <div className={styles.quickFilterTitle}>Direct Insight</div>
                            <div className={styles.quickFilterLabel}>Real Recruiter Chat</div>
                        </div>
                    </div>

                    {paginatedInternships.map((job) => (
                        <div key={job.id} className={styles.jobCard}>
                            <div className={styles.jobHeader}>
                                <div className={styles.companyInfo}>
                                    <div className={styles.logoBox}>
                                        <Image src={job.logo} alt={job.company} width={120} height={120} unoptimized />
                                    </div>
                                    <div>
                                        <h3 className={styles.jobTitle}>{job.company} {job.title}</h3>
                                        <div className={styles.jobMeta}>
                                            <span>📍 {job.location}</span>
                                            <div className={styles.matchScore}>
                                                <div className={styles.scoreBar}>
                                                    <div className={styles.scoreProgress} style={{ width: `${job.score * 10}%` }}></div>
                                                </div>
                                                <span>{job.score} Match Score</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleWishlist(job.id);
                                    }}
                                    style={{ fontSize: '1.2rem' }}
                                >
                                    {wishlist.includes(job.id) ? '❤️' : '🤍'}
                                </Button>
                            </div>

                            <div className={styles.jobTags}>
                                {job.tags.map(tag => <span key={tag} className={styles.tag}>{tag}</span>)}
                            </div>

                            <div style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--secondary)' }}>
                                <strong>Requirements:</strong> {job.reqs}
                            </div>

                            <div className={styles.jobDetails}>
                                <div className={styles.recruiter}>
                                    <Avatar src="" fallback={job.recruiter.name} size="sm" />
                                    <span style={{ fontSize: '0.9rem', color: 'var(--secondary)' }}>
                                        {job.recruiter.name} (HR) • Posted {job.posted}
                                    </span>
                                </div>
                                <div className={styles.salary}>
                                    {job.salary}
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className={styles.pagination}>
                        <button
                            className={styles.pageBtn}
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        >Prev</button>

                        {[...Array(totalPages)].map((_, i) => (
                            <div
                                key={i}
                                className={`${styles.pageBtn} ${currentPage === i + 1 ? styles.pageBtnActive : ''}`}
                                onClick={() => setCurrentPage(i + 1)}
                            >
                                {i + 1}
                            </div>
                        ))}

                        <button
                            className={styles.pageBtn}
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        >Next</button>
                    </div>
                </main>
            </div>
        </div>
    );
}
