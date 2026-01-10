'use client';

import React from 'react';
import styles from './JobDetailsModal.module.css';

interface JobDetailsModalProps {
    job: any;
    isOpen: boolean;
    onClose: () => void;
}

export const JobDetailsModal: React.FC<JobDetailsModalProps> = ({ job, isOpen, onClose }) => {
    const [isAddingSkill, setIsAddingSkill] = React.useState(false);
    const [newSkill, setNewSkill] = React.useState('');

    if (!isOpen || !job) return null;

    // Handle background click to close
    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const handleAddSkill = () => {
        if (newSkill.trim()) {
            // In a real app, this would update the user's profile
            alert(`Skill "${newSkill}" added to your profile!`);
            setNewSkill('');
            setIsAddingSkill(false);
        }
    };

    return (
        <div className={styles.overlay} onClick={handleBackdropClick}>
            <div className={styles.modal}>
                <button className={styles.closeBtn} onClick={onClose}>✕</button>

                <div className={styles.header}>
                    <h2 className={styles.title}>{job.company} {job.title}</h2>
                    <a href="#" className={styles.companyLink}>
                        {job.company} <span>↗</span>
                    </a>
                    <div className={styles.metaInfo}>
                        <span>{job.location}</span>
                        <span>{job.paymentType}</span>
                    </div>

                    <div className={styles.actions}>
                        <button className={styles.applyBtn}>Apply now</button>
                        <button className={styles.iconBtn} aria-label="Save">🔖</button>
                        <button className={styles.iconBtn} aria-label="Edit">✏️</button>
                        <button className={styles.iconBtn} aria-label="Share">🔗</button>
                    </div>
                </div>

                <div className={styles.content}>
                    {/* Profile Insights Section */}
                    <div className={styles.sectionCard}>
                        <h3 className={styles.sectionTitle}>Profile insights</h3>
                        <p className={styles.sectionSubtitle}>Here's how the job qualifications align with your profile.</p>

                        <div className={styles.insightRow}>
                            <div className={styles.insightIcon}>💡</div>
                            <div className={styles.insightContent}>
                                <span className={styles.insightLabel}>Skills</span>

                                {!isAddingSkill ? (
                                    <button
                                        className={styles.addSkillsBtn}
                                        onClick={() => setIsAddingSkill(true)}
                                    >
                                        <span>+</span> Add Other Skills
                                    </button>
                                ) : (
                                    <div className={styles.skillInputContainer}>
                                        <input
                                            type="text"
                                            className={styles.skillInput}
                                            placeholder="Type a skill (e.g. React, Figma)"
                                            value={newSkill}
                                            onChange={(e) => setNewSkill(e.target.value)}
                                            autoFocus
                                            onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                                        />
                                        <div className={styles.skillInputActions}>
                                            <button className={styles.smallBtn} onClick={handleAddSkill}>Save</button>
                                            <button
                                                className={styles.smallBtn}
                                                onClick={() => {
                                                    setIsAddingSkill(false);
                                                    setNewSkill('');
                                                }}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                )}

                                <p className={styles.experienceQuery}>Do you have experience in {job.tags[0]}?</p>
                                <div className={styles.btnGroup}>
                                    <button className={styles.smallBtn}>Yes</button>
                                    <button className={styles.smallBtn}>No</button>
                                    <button className={styles.smallBtn}>Skip</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Job Details Section */}
                    <div className={styles.sectionCard}>
                        <h3 className={styles.sectionTitle}>Job details</h3>
                        <p className={styles.sectionSubtitle}>Here's how the job details align with your profile.</p>

                        <div className={styles.detailItem}>
                            <div className={styles.insightIcon}>💳</div>
                            <div>
                                <span className={styles.insightLabel} style={{ marginBottom: 0 }}>Pay</span>
                                <div className={styles.labelTag}>{job.paymentType}</div>
                            </div>
                        </div>

                        <div className={styles.detailItem}>
                            <div className={styles.insightIcon}>💼</div>
                            <div>
                                <span className={styles.insightLabel} style={{ marginBottom: 0 }}>Job type</span>
                                <div className={styles.labelTag}>{job.timing}</div>
                            </div>
                        </div>
                    </div>

                    {/* Location Section */}
                    <div className={styles.sectionCard}>
                        <h3 className={styles.sectionTitle}>Location</h3>
                        <div className={styles.detailItem}>
                            <div className={styles.insightIcon}>📍</div>
                            <span className={styles.locationText}>{job.location}</span>
                        </div>
                    </div>

                    {/* History Section */}
                    <div className={styles.sectionCard}>
                        <div className={styles.historySection}>
                            <div className={styles.detailItem}>
                                <div className={styles.insightIcon}>🕒</div>
                                <h3 className={styles.sectionTitle} style={{ margin: 0 }}>History</h3>
                            </div>
                        </div>
                    </div>

                    {/* Full Job Description Section */}
                    <div className={styles.sectionCard}>
                        <h3 className={styles.descriptionTitle}>Full job description</h3>
                        <div className={styles.fullDescription}>
                            <p className={styles.descriptionText}><strong>Join the {job.company} Team as a {job.title}</strong></p>

                            <div className={styles.descriptionText}>
                                <strong>Job Title:</strong> {job.title}<br />
                                <strong>Experience:</strong> {job.score > 9 ? '1 - 3 years' : '0 - 1 years'}<br />
                                <strong>Location:</strong> {job.location} ({job.type})<br />
                                <strong>Position Type:</strong> {job.timing}
                            </div>

                            <div className={styles.descriptionSection}>
                                <h4 className={styles.descriptionSectionTitle}>Your Daily Responsibilities</h4>
                                <p className={styles.descriptionText}>
                                    As a {job.title} at {job.company}, you'll play a crucial role in our mission.
                                    Your creative touch and technical skills will drive our impact across various platforms.
                                </p>
                                <ul className={styles.descriptionList}>
                                    <li>Develop and maintain high-quality solutions that align with brand goals</li>
                                    <li>Collaborate with cross-functional teams to elevate project quality</li>
                                    <li>Perform testing, debugging, and optimization for a seamless experience</li>
                                    <li>Incorporate best practices and innovative technologies to enhance outcomes</li>
                                    <li>Stay updated with trending industry standards and content styles</li>
                                </ul>
                            </div>

                            <div className={styles.descriptionSection}>
                                <h4 className={styles.descriptionSectionTitle}>What Makes You a Great Match for Us</h4>
                                <ul className={styles.descriptionList}>
                                    <li>Hands-on experience with <strong>{job.tags.join(', ')}</strong></li>
                                    <li>A strong portfolio/showreel that highlights your relevant skills</li>
                                    <li>Ability to bring ideas to life through creative problem-solving</li>
                                    <li>Skilled in teamwork, communication, and project management</li>
                                    <li>A proactive thinker who stays current with industry trends</li>
                                </ul>
                            </div>

                            <div className={styles.footerSection}>
                                <h4 className={styles.descriptionSectionTitle}>Ready to Join Us?</h4>
                                <p className={styles.footerText}>
                                    Show us what you've got! Send your resume and portfolio to <span className={styles.footerEmail}>jobs@{job.company.toLowerCase().replace(/\s+/g, '')}.com</span>
                                </p>
                                <div className={styles.descriptionText} style={{ marginTop: '1rem' }}>
                                    <strong>Job Type:</strong> {job.timing}<br />
                                    <strong>Pay:</strong> {job.salary} per month<br />
                                    <strong>Ability to commute/relocate:</strong> {job.type === 'Remote' ? 'Not required (Remote)' : `Must be able to work ${job.type} in ${job.location}`}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
