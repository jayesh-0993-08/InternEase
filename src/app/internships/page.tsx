'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import styles from './Internships.module.css';
import internships from '../../../data/internships.json';
import { JobDetailsModal } from './JobDetailsModal';

export default function InternshipsPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const [wishlist, setWishlist] = useState<number[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeSearch, setActiveSearch] = useState('');
    const [activeStatus, setActiveStatus] = useState<string | null>(null);
    const [selectedJob, setSelectedJob] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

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
        status: string[];
        rating: number | null;
        workType: string[];
        jobType: string[];
        payment: string[];
        days: string[];
        userType: string[];
        skills: string[];
        location: string[];
        category: string[];
        datePosted: string;
    }

    const [filters, setFilters] = useState<FilterState>({
        status: [],
        rating: null,
        workType: [],
        jobType: [],
        payment: [],
        days: [],
        userType: [],
        skills: [],
        location: [],
        category: [],
        datePosted: 'Anytime'
    });

    const [openSections, setOpenSections] = useState<string[]>(['Status', 'Type', 'Locations']);

    const toggleSection = (section: string) => {
        setOpenSections(prev =>
            prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
        );
    };

    const allSkills = [
        "React", "Node.js", "Python", "Java", "C++", "TypeScript",
        "MongoDB", "SQL", "UI/UX", "Figma", "AWS", "DevOps",
        "Machine Learning", "Data Science", "Marketing", "SEO",
        "Content Writing", "Flutter", "Android", "iOS", "Blockchain",
        "Cybersecurity", "Excel", "Project Management"
    ];

    const locationsList = ["Mumbai", "Bangalore", "Gurugram", "Noida", "Chennai", "Hyderabad", "Pune", "Remote"];
    const categoriesList = ["Engineering", "Design", "Marketing", "Finance", "Operations", "HR", "Sales"];
    const dateOptions = ["Anytime", "Last 24h", "Last Week", "Last Month"];
    const statuses = ["Verified", "New", "Top Match"];
    const ratings = [4.5, 4.0, 3.5];

    const toggleFilter = (key: keyof FilterState, value: any) => {
        setFilters(prev => {
            const current = (prev[key] as any[]) || [];
            return {
                ...prev,
                [key]: current.includes(value)
                    ? current.filter(v => v !== value)
                    : [...current, value]
            };
        });
        setCurrentPage(1);
    };

    const updateFilter = (key: keyof FilterState, value: any) => {
        setFilters(prev => ({ ...prev, [key]: value }));
        setCurrentPage(1);
    };

    const filteredInternships = internships.filter(job => {
        const statusMatch = filters.status.length === 0 || filters.status.includes(job.status);
        const ratingMatch = filters.rating === null || job.score >= filters.rating;
        const workTypeMatch = filters.workType.length === 0 || filters.workType.includes(job.type);
        const jobTypeMatch = filters.jobType.length === 0 || filters.jobType.includes(job.timing);
        const paymentMatch = filters.payment.length === 0 || filters.payment.includes(job.paymentType);
        const daysMatch = filters.days.length === 0 || filters.days.includes(job.workingDays);
        const userTypeMatch = filters.userType.length === 0 || filters.userType.includes(job.userType);
        const locationMatch = filters.location.length === 0 || filters.location.includes(job.location);
        const categoryMatch = filters.category.length === 0 || filters.category.includes(job.category);
        const skillMatch = filters.skills.length === 0 || job.tags.some(tag => filters.skills.includes(tag));

        let dateMatch = true;
        if (filters.datePosted === 'Last 24h') dateMatch = job.posted === 'Today';
        if (filters.datePosted === 'Last Week') dateMatch = !job.posted.includes('month');

        const searchMatch = activeSearch === '' ||
            job.company.toLowerCase().includes(activeSearch.toLowerCase()) ||
            job.title.toLowerCase().includes(activeSearch.toLowerCase());

        const quickStatusMatch = activeStatus === null || job.status === activeStatus;

        return statusMatch && ratingMatch && workTypeMatch && jobTypeMatch && paymentMatch && daysMatch && userTypeMatch && locationMatch && categoryMatch && skillMatch && dateMatch && searchMatch && quickStatusMatch;
    });

    const totalPages = Math.ceil(filteredInternships.length / itemsPerPage);
    const paginatedInternships = filteredInternships.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const CollapsibleFilter = ({ title, children }: { title: string, children: React.ReactNode }) => {
        const isOpen = openSections.includes(title);
        return (
            <div className={styles.collapsibleFilter}>
                <div className={styles.collapsibleHeader} onClick={() => toggleSection(title)}>
                    <h4>{title}</h4>
                    <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}>▼</span>
                </div>
                {isOpen && <div className={styles.collapsibleContent}>{children}</div>}
            </div>
        );
    };

    return (
        <div className={styles.container}>
            <Navbar />

            <section className={styles.searchHeader}>
                <div className={styles.searchBar}>
                    <span style={{ color: 'var(--secondary)' }}>🔍</span>
                    <input
                        type="text"
                        placeholder="Search for companies, roles, or keywords..."
                        className={styles.searchInput}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && setActiveSearch(searchQuery)}
                    />
                    <Button
                        variant="primary"
                        style={{ padding: '0.6rem 2rem', borderRadius: '12px' }}
                        onClick={() => setActiveSearch(searchQuery)}
                    >
                        Search
                    </Button>
                </div>
            </section>

            <div className={styles.mainLayout}>
                <aside className={styles.sidebarFilters}>
                    <div className={styles.filterHeader}>
                        <span>All Filters</span>
                        <span
                            className={styles.clearAllBtn}
                            onClick={() => setFilters({
                                status: [], rating: null, workType: [], jobType: [], payment: [], days: [], userType: [], skills: [],
                                location: [], category: [], datePosted: 'Anytime'
                            })}
                        >Reset</span>
                    </div>

                    <div className={styles.filtersScrollArea}>
                        <CollapsibleFilter title="Status">
                            {statuses.map(s => (
                                <label key={s} className={styles.checkboxItem}>
                                    <input
                                        type="checkbox"
                                        checked={filters.status.includes(s)}
                                        onChange={() => toggleFilter('status', s)}
                                    /> {s}
                                </label>
                            ))}
                        </CollapsibleFilter>

                        <CollapsibleFilter title="Rating">
                            {ratings.map(r => (
                                <label key={r} className={styles.checkboxItem}>
                                    <input
                                        type="radio"
                                        name="rating"
                                        checked={filters.rating === r}
                                        onChange={() => updateFilter('rating', r)}
                                    />
                                    <div className={styles.ratingItem}>
                                        <span className={styles.stars}>{"★".repeat(Math.floor(r))}</span>
                                        <span>{r} & up</span>
                                    </div>
                                </label>
                            ))}
                        </CollapsibleFilter>

                        <CollapsibleFilter title="Type">
                            {["On-site", "Remote", "Hybrid"].map(type => (
                                <label key={type} className={styles.checkboxItem}>
                                    <input
                                        type="checkbox"
                                        checked={filters.workType.includes(type)}
                                        onChange={() => toggleFilter('workType', type)}
                                    /> {type}
                                </label>
                            ))}
                        </CollapsibleFilter>

                        <CollapsibleFilter title="Locations">
                            {locationsList.map(loc => (
                                <label key={loc} className={styles.checkboxItem}>
                                    <input
                                        type="checkbox"
                                        checked={filters.location.includes(loc)}
                                        onChange={() => toggleFilter('location', loc)}
                                    /> {loc}
                                </label>
                            ))}
                        </CollapsibleFilter>

                        <CollapsibleFilter title="Skills">
                            {allSkills.map(skill => (
                                <label key={skill} className={styles.checkboxItem}>
                                    <input
                                        type="checkbox"
                                        checked={filters.skills.includes(skill)}
                                        onChange={() => toggleFilter('skills', skill)}
                                    /> {skill}
                                </label>
                            ))}
                        </CollapsibleFilter>

                        <CollapsibleFilter title="Timing">
                            {["Full-time", "Part-time"].map(type => (
                                <label key={type} className={styles.checkboxItem}>
                                    <input
                                        type="checkbox"
                                        checked={filters.jobType.includes(type)}
                                        onChange={() => toggleFilter('jobType', type)}
                                    /> {type}
                                </label>
                            ))}
                        </CollapsibleFilter>

                        <CollapsibleFilter title="Categories">
                            {categoriesList.map(cat => (
                                <label key={cat} className={styles.checkboxItem}>
                                    <input
                                        type="checkbox"
                                        checked={filters.category.includes(cat)}
                                        onChange={() => toggleFilter('category', cat)}
                                    /> {cat}
                                </label>
                            ))}
                        </CollapsibleFilter>

                        <CollapsibleFilter title="Working Days">
                            {["5 Days", "6 Days"].map(d => (
                                <label key={d} className={styles.checkboxItem}>
                                    <input
                                        type="checkbox"
                                        checked={filters.days.includes(d)}
                                        onChange={() => toggleFilter('days', d)}
                                    /> {d}
                                </label>
                            ))}
                        </CollapsibleFilter>

                        <CollapsibleFilter title="Date Posted">
                            {dateOptions.map(opt => (
                                <label key={opt} className={styles.checkboxItem}>
                                    <input
                                        type="radio"
                                        name="datePosted"
                                        checked={filters.datePosted === opt}
                                        onChange={() => updateFilter('datePosted', opt)}
                                    /> {opt}
                                </label>
                            ))}
                        </CollapsibleFilter>

                        <CollapsibleFilter title="User Type">
                            {["Students", "Graduates"].map(u => (
                                <label key={u} className={styles.checkboxItem}>
                                    <input
                                        type="checkbox"
                                        checked={filters.userType.includes(u)}
                                        onChange={() => toggleFilter('userType', u)}
                                    /> {u}
                                </label>
                            ))}
                        </CollapsibleFilter>

                        <CollapsibleFilter title="Payment">
                            {["Paid", "Unpaid"].map(p => (
                                <label key={p} className={styles.checkboxItem}>
                                    <input
                                        type="checkbox"
                                        checked={filters.payment.includes(p)}
                                        onChange={() => toggleFilter('payment', p)}
                                    /> {p}
                                </label>
                            ))}
                        </CollapsibleFilter>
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
                        <div
                            key={job.id}
                            className={styles.jobCard}
                            onClick={() => {
                                setSelectedJob(job);
                                setIsModalOpen(true);
                            }}
                        >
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

            <JobDetailsModal
                job={selectedJob}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}
