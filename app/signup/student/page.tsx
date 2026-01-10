'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { Navbar } from '@/components/layout/Navbar';
import styles from './SignupWizard.module.css';

const CATEGORIES = [
    "Accounting & Consulting",
    "Admin Support",
    "Customer Service",
    "Data Science & Analytics",
    "Design & Creative",
    "Engineering & Architecture",
    "IT & Networking",
    "Legal",
    "Sales & Marketing",
    "Translation",
    "Web, Mobile & Software Dev",
    "Writing"
];

const SPECIALTIES: Record<string, string[]> = {
    "Accounting & Consulting": [
        "Personal & Professional Coaching",
        "Accounting & Bookkeeping",
        "Financial Planning",
        "Recruiting & Human Resources",
        "Management Consulting & Analysis",
        "Other - Accounting & Consulting"
    ],
    "Web, Mobile & Software Dev": [
        "Front-end Development",
        "Back-end Development",
        "Mobile App Development",
        "Full Stack Development",
        "Software Architecture",
        "DevOps & Cloud",
        "QA & Testing",
        "Desktop Software Development"
    ],
    "Design & Creative": [
        "Graphic Design",
        "UI/UX Design",
        "Web Design",
        "Motion Graphics",
        "Video Production",
        "Brand Identity"
    ],
    "Data Science & Analytics": [
        "Data Mining",
        "Machine Learning",
        "Data Visualization",
        "Statistical Analysis",
        "Big Data"
    ]
};

export default function StudentSignupPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        linkedin: '',
        github: '',
        category: CATEGORIES[10], // Default to Web Dev
        specialties: [] as string[],
        skills: [] as string[],
        title: '',
        bio: '',
        experience: [] as { role: string; company: string; startDate: string; endDate: string; description: string }[],
        education: [] as { school: string; degree: string; graduationDate: string }[],
        hourlyRate: 20,
        serviceFee: 2,
        location: '',
        city: '',
        country: 'United States',
        phone: '',
        profilePhoto: ''
    });

    // Sub-form states
    const [tempExp, setTempExp] = useState({ role: '', company: '', startDate: '', endDate: '', description: '' });
    const [tempEdu, setTempEdu] = useState({ school: '', degree: '', graduationDate: '' });
    const [currentSkill, setCurrentSkill] = useState('');

    const handleNext = () => setStep(s => Math.min(s + 1, 10));
    const handleBack = () => setStep(s => Math.max(s - 1, 1));

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const toggleSpecialty = (spec: string) => {
        setFormData(prev => {
            const exists = prev.specialties.includes(spec);
            if (exists) {
                return { ...prev, specialties: prev.specialties.filter(s => s !== spec) };
            } else {
                if (prev.specialties.length >= 3) return prev;
                return { ...prev, specialties: [...prev.specialties, spec] };
            }
        });
    };

    const addSkill = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && currentSkill.trim()) {
            e.preventDefault();
            if (!formData.skills.includes(currentSkill.trim())) {
                setFormData(prev => ({ ...prev, skills: [...prev.skills, currentSkill.trim()] }));
            }
            setCurrentSkill('');
        }
    };

    const removeSkill = (skill: string) => {
        setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
    };

    const addExperience = () => {
        if (tempExp.role && tempExp.company) {
            setFormData(prev => ({ ...prev, experience: [...prev.experience, tempExp] }));
            setTempExp({ role: '', company: '', startDate: '', endDate: '', description: '' });
        }
    };

    const addEducation = () => {
        if (tempEdu.school && tempEdu.degree) {
            setFormData(prev => ({ ...prev, education: [...prev.education, tempEdu] }));
            setTempEdu({ school: '', degree: '', graduationDate: '' });
        }
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/student/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    skills: formData.skills.join(', '), // Keeping API compatibility
                }),
            });

            if (response.ok) {
                router.push('/student/dashboard');
            } else {
                const error = await response.json();
                alert('Error: ' + error.error);
            }
        } catch (err) {
            alert('Failed to submit profile.');
        } finally {
            setLoading(false);
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className={styles.fadeEnterActive}>
                        <h1 className={styles.title}>Welcome back! Let&apos;s build your profile.</h1>
                        <p className={styles.subtitle}>Import your information to get started quickly, or fill it out manually. You can always edit this later.</p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 380px', gap: '4rem' }}>
                            <div className={styles.importOptions}>
                                <button className={styles.importButton} onClick={handleNext}>
                                    <span style={{ color: '#0077b5', fontSize: '1.5rem', fontWeight: 'bold' }}>in</span>
                                    <span>Import from LinkedIn</span>
                                </button>
                                <button className={styles.importButton} onClick={handleNext}>
                                    <span style={{ fontSize: '1.5rem' }}>📄</span>
                                    <span>Upload your resume</span>
                                </button>
                                <button className={styles.importButton} onClick={handleNext}>
                                    <span>✍️ Fill out manually (15 min)</span>
                                </button>
                            </div>

                            <div className={styles.proTipCard}>
                                <div className={styles.avatarCircle}>
                                    <img src="https://i.pravatar.cc/150?u=jay" alt="Pro" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <p className={styles.quote}>&ldquo;Your profile is your digital handshake. Let&apos;s make it reflect your best self and your career aspirations.&rdquo;</p>
                                <div className={styles.author}>InternEase Career Guide</div>
                            </div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className={styles.fadeEnterActive}>
                        <h1 className={styles.title}>What kind of work excites you?</h1>
                        <p className={styles.subtitle}>Choose your primary category and select up to 3 specialties to help us match you with the right opportunities.</p>

                        <div className={styles.workflowLayout}>
                            <div className={styles.categoryList}>
                                {CATEGORIES.map(cat => (
                                    <button
                                        key={cat}
                                        className={`${styles.categoryItem} ${formData.category === cat ? styles.categoryItem_active : ''}`}
                                        onClick={() => setFormData(prev => ({ ...prev, category: cat, specialties: [] }))}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                            <div>
                                <h3 style={{ marginBottom: '1.5rem', fontWeight: 600, color: 'var(--foreground)' }}>Primary Specialties</h3>
                                <div className={styles.specialtyGrid}>
                                    {(SPECIALTIES[formData.category] || ["General Development", "Other Information Technology"]).map(spec => (
                                        <label key={spec} className={styles.checkboxItem}>
                                            <input
                                                type="checkbox"
                                                className={styles.checkbox}
                                                checked={formData.specialties.includes(spec)}
                                                onChange={() => toggleSpecialty(spec)}
                                            />
                                            <span style={{ color: 'var(--foreground)' }}>{spec}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className={styles.fadeEnterActive}>
                        <h1 className={styles.title}>Showcase your skills.</h1>
                        <p className={styles.subtitle}>Add technical or soft skills that you excel at. We suggest adding at least 5 to stand out.</p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 380px', gap: '4rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 600, color: 'var(--foreground)' }}>Skills List</label>
                                <div style={{
                                    border: '1px solid var(--glass-border)',
                                    background: 'var(--glass-bg)',
                                    borderRadius: '12px',
                                    padding: '1rem',
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '0.75rem',
                                    minHeight: '60px'
                                }}>
                                    {formData.skills.map(skill => (
                                        <span key={skill} className={styles.skillTag}>
                                            {skill}
                                            <button onClick={() => removeSkill(skill)} className={styles.skillRemove}>×</button>
                                        </span>
                                    ))}
                                    <input
                                        type="text"
                                        placeholder="Add a skill (press Enter)"
                                        value={currentSkill}
                                        onChange={(e) => setCurrentSkill(e.target.value)}
                                        onKeyDown={addSkill}
                                        style={{ border: 'none', outline: 'none', flex: 1, fontSize: '1rem', background: 'transparent', color: 'var(--foreground)' }}
                                    />
                                </div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--secondary)', marginTop: '0.75rem' }}>Selected: {formData.skills.length}/15</p>
                            </div>

                            <div className={styles.proTipCard}>
                                <div className={styles.avatarCircle}><img src="https://i.pravatar.cc/150?u=jay" alt="Pro" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                                <p className={styles.quote}>&ldquo;Keywords are key! Most recruiters use skill-based filters to find candidates, so keep yours updated.&rdquo;</p>
                                <div className={styles.author}>Pro Tip</div>
                            </div>
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className={styles.fadeEnterActive}>
                        <h1 className={styles.title}>Give your profile a title.</h1>
                        <p className={styles.subtitle}>This is the first thing recruiters see. Make it clear, professional, and descriptive of your expertise.</p>
                        <Card variant="glass" style={{ padding: '2rem' }}>
                            <Input
                                label="Professional Headline"
                                name="title"
                                placeholder="e.g., Aspiring Full Stack Developer | Final Year CS Student"
                                value={formData.title}
                                onChange={handleChange}
                            />
                        </Card>
                    </div>
                );
            case 5:
                return (
                    <div className={styles.fadeEnterActive}>
                        <h1 className={styles.title}>Tell us your story.</h1>
                        <p className={styles.subtitle}>Summarize your background, interests, and what you&apos;re looking for. Keep it authentic and concise.</p>
                        <Card variant="glass" style={{ padding: '2rem' }}>
                            <Textarea
                                label="Bio / Overview"
                                name="bio"
                                placeholder="Write a few sentences about your journey, projects, and goals..."
                                value={formData.bio}
                                onChange={handleChange}
                                style={{ height: '240px' }}
                            />
                        </Card>
                    </div>
                );
            case 6:
                return (
                    <div className={styles.fadeEnterActive}>
                        <h1 className={styles.title}>Relevant experience.</h1>
                        <p className={styles.subtitle}>Have you had any internships, part-time jobs, or significant projects? Add them here to build trust.</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {formData.experience.map((exp, i) => (
                                <Card key={i} variant="glass" style={{ padding: '1.25rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <div>
                                            <h4 style={{ color: 'var(--primary)', marginBottom: '0.25rem' }}>{exp.role}</h4>
                                            <p style={{ color: 'var(--foreground)', fontWeight: 500 }}>{exp.company}</p>
                                        </div>
                                        <span style={{ color: 'var(--secondary)', fontSize: '0.9rem' }}>
                                            {exp.startDate} — {exp.endDate || 'Present'}
                                        </span>
                                    </div>
                                </Card>
                            ))}

                            <Card variant="glass" style={{ padding: '2rem', borderStyle: 'dashed' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                    <Input label="Role Title" value={tempExp.role} onChange={e => setTempExp(p => ({ ...p, role: e.target.value }))} placeholder="e.g., Marketing Intern" />
                                    <Input label="Organization" value={tempExp.company} onChange={e => setTempExp(p => ({ ...p, company: e.target.value }))} placeholder="e.g., Tech Startup Inc." />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1rem' }}>
                                    <Input
                                        type="date"
                                        label="Start Date"
                                        value={tempExp.startDate}
                                        onChange={e => setTempExp(p => ({ ...p, startDate: e.target.value }))}
                                    />
                                    <Input
                                        type="date"
                                        label="End Date"
                                        value={tempExp.endDate}
                                        onChange={e => setTempExp(p => ({ ...p, endDate: e.target.value }))}
                                        placeholder="Leave blank if current"
                                    />
                                </div>
                                <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                                    <Button variant="outline" onClick={addExperience} size="sm">+ Add Entry</Button>
                                </div>
                            </Card>
                        </div>
                    </div>
                );
            case 7:
                return (
                    <div className={styles.fadeEnterActive}>
                        <h1 className={styles.title}>Education history.</h1>
                        <p className={styles.subtitle}>List your current or past academic institutions and the degrees or certifications you&apos;ve earned.</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {formData.education.map((edu, i) => (
                                <Card key={i} variant="glass" style={{ padding: '1.25rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <div>
                                            <h4 style={{ color: 'var(--primary)', marginBottom: '0.25rem' }}>{edu.degree}</h4>
                                            <p style={{ color: 'var(--foreground)', fontWeight: 500 }}>{edu.school}</p>
                                        </div>
                                        <span style={{ color: 'var(--secondary)', fontSize: '0.9rem' }}>{edu.graduationDate}</span>
                                    </div>
                                </Card>
                            ))}

                            <Card variant="glass" style={{ padding: '2rem', borderStyle: 'dashed' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                    <Input label="Institution Name" value={tempEdu.school} onChange={e => setTempEdu(p => ({ ...p, school: e.target.value }))} placeholder="e.g., MIT" />
                                    <Input label="Field of Study" value={tempEdu.degree} onChange={e => setTempEdu(p => ({ ...p, degree: e.target.value }))} placeholder="e.g., BS in Computer Science" />
                                </div>
                                <Input
                                    type="date"
                                    label="Graduation (or Expected)"
                                    value={tempEdu.graduationDate}
                                    onChange={e => setTempEdu(p => ({ ...p, graduationDate: e.target.value }))}
                                />
                                <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                                    <Button variant="outline" onClick={addEducation} size="sm">+ Add Academic Record</Button>
                                </div>
                            </Card>
                        </div>
                    </div>
                );
            case 8:
                return (
                    <div className={styles.fadeEnterActive}>
                        <h1 className={styles.title}>Set your hourly rate.</h1>
                        <p className={styles.subtitle}>Choose a rate that reflects your skill level. You can adjust this for any individual application.</p>

                        <div className={styles.rateRow}>
                            <div className={styles.rateInfo}>
                                <div className={styles.rateLabel}>Gross Hourly Rate</div>
                                <div className={styles.rateDesc}>The total rate companies will see in your profile.</div>
                            </div>
                            <div className={styles.rateInputWrapper}>
                                <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>$</span>
                                <input
                                    type="number"
                                    className={styles.currencyInput}
                                    value={formData.hourlyRate}
                                    onChange={(e) => setFormData(prev => ({ ...prev, hourlyRate: Number(e.target.value), serviceFee: Number(e.target.value) * 0.1 }))}
                                />
                                <span style={{ color: 'var(--secondary)' }}>/hr</span>
                            </div>
                        </div>

                        <div className={styles.rateRow}>
                            <div className={styles.rateInfo}>
                                <div className={styles.rateLabel}>Platform Contribution (10%)</div>
                                <div className={styles.rateDesc}>Helps us keep InternEase free for students and support the platform.</div>
                            </div>
                            <div className={styles.rateInputWrapper}>
                                <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>$</span>
                                <input
                                    type="number"
                                    className={styles.currencyInput}
                                    value={formData.serviceFee.toFixed(2)}
                                    readOnly
                                />
                                <span style={{ color: 'var(--secondary)' }}>/hr</span>
                            </div>
                        </div>

                        <div className={styles.rateRow} style={{ borderBottom: 'none' }}>
                            <div className={styles.rateInfo}>
                                <div className={styles.rateLabel}>Net Projected Earnings</div>
                                <div className={styles.rateDesc}>The estimated amount you will receive per hour worked.</div>
                            </div>
                            <div className={styles.rateInputWrapper}>
                                <span style={{ color: 'var(--primary)', fontWeight: 700 }}>$</span>
                                <input
                                    type="number"
                                    className={styles.currencyInput}
                                    style={{ color: 'var(--primary)', fontWeight: 700 }}
                                    value={(formData.hourlyRate - formData.serviceFee).toFixed(2)}
                                    readOnly
                                />
                                <span style={{ color: 'var(--primary)', fontWeight: 700 }}>/hr</span>
                            </div>
                        </div>
                    </div>
                );
            case 9:
                return (
                    <div className={styles.fadeEnterActive}>
                        <h1 className={styles.title}>Final touches.</h1>
                        <p className={styles.subtitle}>Add a professional photo and your primary location to help us tailor internships to you.</p>

                        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '4rem' }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{
                                    width: '180px',
                                    height: '180px',
                                    borderRadius: '50%',
                                    background: 'var(--glass-bg)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.5rem',
                                    border: '2px dashed var(--primary)'
                                }}>
                                    <span style={{ fontSize: '3rem' }}>📸</span>
                                </div>
                                <Button variant="outline" size="sm" style={{ borderRadius: '25px' }}>Upload Image</Button>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <Input label="Region / Country" name="country" value={formData.country} onChange={handleChange} />
                                    <Input label="Primary City" name="city" value={formData.city} onChange={handleChange} required />
                                </div>
                                <Input label="Mailing Address" name="location" value={formData.location} onChange={handleChange} />
                                <Input label="Contact Phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
                            </div>
                        </div>
                    </div>
                );
            case 10:
                return (
                    <div className={styles.fadeEnterActive}>
                        <h1 className={styles.title}>Review & Confirm.</h1>
                        <p className={styles.subtitle}>Double-check your details and set up your account credentials to finish your profile.</p>

                        <div className={styles.reviewCard}>
                            <div className={styles.reviewItem}>
                                <span className={styles.reviewLabel}>Headline:</span>
                                <span className={styles.reviewValue}>{formData.title}</span>
                            </div>
                            <div className={styles.reviewItem}>
                                <span className={styles.reviewLabel}>Category:</span>
                                <span className={styles.reviewValue}>{formData.category} ({formData.specialties.join(', ')})</span>
                            </div>
                            <div className={styles.reviewItem}>
                                <span className={styles.reviewLabel}>Base Rate:</span>
                                <span className={styles.reviewValue}>${formData.hourlyRate}/hr</span>
                            </div>
                            <div className={styles.reviewItem} style={{ borderBottom: 'none' }}>
                                <span className={styles.reviewLabel}>Location:</span>
                                <span className={styles.reviewValue}>{formData.city}, {formData.country}</span>
                            </div>
                        </div>

                        <div style={{ marginTop: '2.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} required />
                            <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} required />
                            <Input label="Email address" name="email" type="email" value={formData.email} onChange={handleChange} required />
                            <Input label="Secure Password" name="password" type="password" value={formData.password} onChange={handleChange} required />
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className={styles.container}>
            <Navbar />

            <div className={styles.progressWrapper}>
                <div className={styles.stepInfo}>Profile Milestone {step} of 10</div>
                <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${(step / 10) * 100}%` }}></div>
                </div>
            </div>

            <main className={styles.main}>
                {renderStep()}
            </main>

            <footer className={styles.footer}>
                <button
                    className={styles.backBtn}
                    onClick={handleBack}
                    disabled={step === 1}
                    style={{ visibility: step === 1 ? 'hidden' : 'visible' }}
                >
                    Previous Step
                </button>
                {step < 10 ? (
                    <button className={styles.nextBtn} onClick={handleNext}>
                        Save & Continue
                    </button>
                ) : (
                    <button className={styles.nextBtn} onClick={handleSubmit} disabled={loading}>
                        {loading ? 'Finalizing Profile...' : 'Complete Registration'}
                    </button>
                )}
            </footer>
        </div>
    );
}
