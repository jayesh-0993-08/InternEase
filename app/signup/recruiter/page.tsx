'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { Navbar } from '@/components/layout/Navbar';

export default function RecruiterSignupPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        companyName: '',
        jobTitle: '',
        jobDescription: '',
        password: ''
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/recruiter/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                console.log('Recruiter registered!');
                // Auto-login logic would go here
                router.push('/recruiter/dashboard');
            } else {
                const error = await response.json();
                alert('Error: ' + error.error);
            }
        } catch (err) {
            console.error('Submission error:', err);
            alert('Failed to submit form.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <Navbar /> {/* Reusing Navbar for context */}

            <main style={{ padding: '120px 2rem 4rem', maxWidth: '800px', margin: '0 auto' }}>
                <Card className="profile-form-card" style={{ padding: '2.5rem' }}>
                    <div style={{ marginBottom: '2rem' }}>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Recruiter Registration</h1>
                        <p style={{ color: 'var(--secondary)' }}>
                            Create your company profile and post your first job opportuniy.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                        {/* Name & Mobile */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <Input
                                label="Full Name"
                                name="name"
                                placeholder="Jane Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Mobile Number"
                                name="mobile"
                                placeholder="+1 234 567 890"
                                value={formData.mobile}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Email & Password */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <Input
                                label="Work Email"
                                name="email"
                                type="email"
                                placeholder="jane@company.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Create Password"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <Input
                            label="Company Name"
                            name="companyName"
                            placeholder="Tech Corp Inc."
                            value={formData.companyName}
                            onChange={handleChange}
                            required
                        />

                        <hr style={{ border: 0, borderTop: '1px solid var(--glass-border)', margin: '1rem 0' }} />

                        <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Post Your First Job</h2>

                        <Input
                            label="Job Title"
                            name="jobTitle"
                            placeholder="Senior Software Engineer"
                            value={formData.jobTitle}
                            onChange={handleChange}
                            required
                        />

                        <Textarea
                            label="Job Description"
                            name="jobDescription"
                            placeholder="Describe the role, responsibilities, and requirements..."
                            value={formData.jobDescription}
                            onChange={handleChange}
                            required
                        />

                        <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                            <Button
                                type="submit"
                                variant="primary"
                                style={{ background: '#10b981', color: 'white' }}
                                disabled={loading}
                            >
                                {loading ? 'Register & Post Job' : 'Register & Post Job'}
                            </Button>
                        </div>

                    </form>
                </Card>
            </main>
        </div>
    );
}
