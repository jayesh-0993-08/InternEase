'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import styles from './Mentorship.module.css';

const mentors = [
    { id: 1, name: 'Ishaan Gupta', role: 'AI & ML Expert', match: 98, avatar: 'https://i.pravatar.cc/150?u=ishaan', skills: ['Python', 'TensorFlow'], rating: 5, reviews: ['Incredibly knowledgeable', 'Patient communicator'], online: true },
    { id: 2, name: 'Kavita Reddy', role: 'FinTech Architect', match: 95, avatar: 'https://i.pravatar.cc/150?u=kavita', skills: ['FinTech', 'Blockchain'], rating: 5, reviews: ['Amazing industry insights', 'Pushed me to think bigger'], online: false },
    { id: 3, name: 'Aryan Malhotra', role: 'Lead UX Designer', match: 92, avatar: 'https://i.pravatar.cc/150?u=aryan', skills: ['UI/UX', 'Figma'], rating: 4, reviews: ['Great eye for detail', 'Feedback was a bit direct'], online: true },
    { id: 4, name: 'Priyanka Sharma', role: 'Cloud Solutions Engineer', match: 88, avatar: 'https://i.pravatar.cc/150?u=priyanka', skills: ['AWS', 'DevOps'], rating: 5, reviews: ['AWS wizard!', 'Helped me debug a tricky issue'], online: false },
    { id: 5, name: 'Aditya Verma', role: 'Full Stack Developer', match: 96, avatar: 'https://i.pravatar.cc/150?u=aditya', skills: ['Node.js', 'React'], rating: 5, reviews: ['Solid engineering principles', 'Very approachable'], online: true },
    { id: 6, name: 'Megha Rao', role: 'Data Scientist', match: 94, avatar: 'https://i.pravatar.cc/150?u=megha', skills: ['R', 'Pandas'], rating: 5, reviews: ['Explained complex math simply', 'Data visualization pro'], online: true },
    { id: 7, name: 'Rohan Deshmukh', role: 'Cybersecurity Analyst', match: 91, avatar: 'https://i.pravatar.cc/150?u=rohan', skills: ['Network Security', 'Pentesting'], rating: 4, reviews: ['Deep security knowledge', 'Intensive sessions'], online: false },
    { id: 8, name: 'Sneha Patil', role: 'Mobile App Lead', match: 89, avatar: 'https://i.pravatar.cc/150?u=sneha', skills: ['Flutter', 'Dart'], rating: 5, reviews: ['Excellent code quality', 'Helpful career advice'], online: true },
    { id: 9, name: 'Varun Kulkarni', role: 'Backend Engineer', match: 87, avatar: 'https://i.pravatar.cc/150?u=varun', skills: ['Go', 'Kubernetes'], rating: 4, reviews: ['Distributed systems expert', 'Practical examples'], online: true },
    { id: 10, name: 'Ananya Joshi', role: 'Frontend Architect', match: 97, avatar: 'https://i.pravatar.cc/150?u=ananya', skills: ['TypeScript', 'Next.js'], rating: 5, reviews: ['Great design sense', 'Clean code evangelist'], online: false },
    { id: 11, name: 'Vikram Singh', role: 'Product Manager', match: 85, avatar: 'https://i.pravatar.cc/150?u=vikram', skills: ['Agile', 'Product Strategy'], rating: 5, reviews: ['Strategic thinker', 'Helped with my resume'], online: true },
    { id: 12, name: 'Nisha Hegde', role: 'Quality Assurance Lead', match: 82, avatar: 'https://i.pravatar.cc/150?u=nisha', skills: ['Selenium', 'Cypress'], rating: 4, reviews: ['Detail-oriented', 'Bug hunting master'], online: false },
    { id: 13, name: 'Rahul Nair', role: 'Database Administrator', match: 90, avatar: 'https://i.pravatar.cc/150?u=rahul', skills: ['PostgreSQL', 'NoSQL'], rating: 5, reviews: ['Query optimization pro', 'Scaling expert'], online: true },
    { id: 14, name: 'Sakshi Mittal', role: 'Marketing Technologist', match: 83, avatar: 'https://i.pravatar.cc/150?u=sakshi', skills: ['SEO', 'Growth Hacking'], rating: 5, reviews: ['Creative strategies', 'Data-driven marketing'], online: true },
    { id: 15, name: 'Karan Mehra', role: 'Game Developer', match: 86, avatar: 'https://i.pravatar.cc/150?u=karan', skills: ['Unity', 'C#'], rating: 4, reviews: ['Great game design tips', 'Knows Unity inside out'], online: false },
    { id: 16, name: 'Jaya Lakshmi', role: 'Embedded Systems Engineer', match: 93, avatar: 'https://i.pravatar.cc/150?u=jaya', skills: ['C++', 'IoT'], rating: 5, reviews: ['Low-level coding expert', 'Passionate about IoT'], online: true },
    { id: 17, name: 'Siddharth Bose', role: 'HR Director', match: 80, avatar: 'https://i.pravatar.cc/150?u=siddharth', skills: ['Recruitment', 'Leadership'], rating: 5, reviews: ['Insider hiring tips', 'Great mock interviews'], online: true },
    { id: 18, name: 'Pooja Agarwal', role: 'Content Strategist', match: 84, avatar: 'https://i.pravatar.cc/150?u=pooja', skills: ['Copywriting', 'Branding'], rating: 4, reviews: ['Master storyteller', 'Sharp editing skills'], online: false },
    { id: 19, name: 'Mayank Chauhan', role: 'DevOps Manager', match: 92, avatar: 'https://i.pravatar.cc/150?u=mayank', skills: ['Docker', 'Terraform'], rating: 5, reviews: ['CI/CD wizard', 'Infrastructure as code pro'], online: true },
    { id: 20, name: 'Riya Sen', role: 'E-commerce Specialist', match: 81, avatar: 'https://i.pravatar.cc/150?u=riya', skills: ['Shopify', 'Magento'], rating: 4, reviews: ['Practical e-comm advice', 'Strong sales focus'], online: true },
];

const filters = ['#Python', '#UI/UX', '#FinTech', '#DevOps', '#AI & ML'];

export default function MentorshipPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeSearch, setActiveSearch] = useState('');
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

    const filteredMentors = mentors.filter(mentor => {
        const matchesSearch = activeSearch === '' ||
            mentor.name.toLowerCase().includes(activeSearch.toLowerCase()) ||
            mentor.role.toLowerCase().includes(activeSearch.toLowerCase()) ||
            mentor.skills.some(s => s.toLowerCase().includes(activeSearch.toLowerCase()));

        const matchesSkills = selectedSkills.length === 0 ||
            mentor.skills.some(s => selectedSkills.includes(s));

        return matchesSearch && matchesSkills;
    });

    const toggleSkill = (skill: string) => {
        const skillName = skill.startsWith('#') ? skill.slice(1) : skill;
        setSelectedSkills(prev =>
            prev.includes(skillName) ? prev.filter(s => s !== skillName) : [...prev, skillName]
        );
    };

    const handleBookCall = (name: string) => {
        alert(`Booking a video call with ${name}... Connecting to mentor.`);
    };
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Theme & Mentor Matching</h1>

                <div className={styles.controls}>
                    <div className={styles.searchWrapper}>
                        <span className={styles.searchIcon}>🔍</span>
                        <input
                            type="text"
                            placeholder="Search by name, skill, or industry"
                            className={styles.searchInput}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && setActiveSearch(searchQuery)}
                        />
                    </div>

                    <div className={styles.filterTags}>
                        {filters.map((filter) => {
                            const skillName = filter.slice(1);
                            const isActive = selectedSkills.includes(skillName);
                            return (
                                <button
                                    key={filter}
                                    className={`${styles.filterTag} ${isActive ? styles.activeFilter : ''}`}
                                    onClick={() => toggleSkill(filter)}
                                >
                                    {filter}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </header>

            <div className={styles.grid}>
                {filteredMentors.map((mentor) => (
                    <Card key={mentor.id} className={styles.mentorCard} variant="glass">

                        {/* Header: User & Status */}
                        <div className={styles.h1Header}>
                            <div className={styles.userInfo}>
                                <Avatar src={mentor.avatar} size="lg" />
                                <div className={styles.userText}>
                                    <h3>{mentor.name}</h3>
                                    <p>{mentor.role}</p>
                                </div>
                            </div>
                            {mentor.online && (
                                <div className={styles.onlineStatus}>
                                    <div className={styles.statusDot}></div>
                                    Online
                                </div>
                            )}
                        </div>

                        {/* Match Score */}
                        <div className={styles.section}>
                            <span className={styles.sectionLabel}>Compatibility Score</span>
                            <div className={styles.matchScore}>
                                {mentor.match}% <span className={styles.matchLabel}>Match</span>
                            </div>
                            <div className={styles.tags}>
                                {mentor.skills.map(skill => (
                                    <Badge key={skill} variant="success">#{skill}</Badge>
                                ))}
                            </div>
                        </div>

                        {/* Reviews */}
                        <div className={styles.section}>
                            <span className={styles.sectionLabel}>Last Call Review</span>
                            <div className={styles.stars}>
                                {'★'.repeat(mentor.rating)}
                                {'☆'.repeat(5 - mentor.rating)}
                            </div>
                            <div className={styles.feedbackTags}>
                                {mentor.reviews.map(review => (
                                    <span key={review} className={styles.feedbackTag}>{review}</span>
                                ))}
                            </div>
                        </div>

                        {/* Action */}
                        <button
                            className={styles.bookButton}
                            style={{ backgroundColor: 'var(--primary)' }}
                            onClick={() => handleBookCall(mentor.name)}
                        >
                            Book Video Call 📹
                        </button>

                    </Card>
                ))}
            </div>
        </div>
    );
}
