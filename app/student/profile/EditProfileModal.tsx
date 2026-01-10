'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import styles from './Profile.module.css';

interface EditProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
    user: any;
    onUpdate: (updatedUser: any) => void;
}

export const EditProfileModal = ({ isOpen, onClose, user, onUpdate }: EditProfileModalProps) => {
    const [formData, setFormData] = useState({
        username: user.username || '',
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        bio: user.bio || '',
        linkedin: user.linkedin || '',
        github: user.github || '',
        profilePhoto: user.profilePhoto || ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // In a real app, you'd upload this to a storage provider
            // For this demo, we'll use a local URL
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, profilePhoto: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch('/api/student/profile/update', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                onUpdate(data.user);
                onClose();
            } else {
                setError(data.error || 'Failed to update profile');
            }
        } catch (err) {
            setError('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.modalOverlay} onClick={onClose}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
                <div className={styles.modalHeader}>
                    <h3>Edit Profile</h3>
                    <button className={styles.closeBtn} onClick={onClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className={styles.settingsContent}>
                    <div className={styles.settingsForm}>
                        {/* Profile Photo Section */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <div style={{
                                width: '100px',
                                height: '100px',
                                borderRadius: '50%',
                                overflow: 'hidden',
                                background: 'var(--glass-bg)',
                                border: '2px solid var(--primary)'
                            }}>
                                {formData.profilePhoto ? (
                                    <img src={formData.profilePhoto} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
                                        {formData.firstName?.[0] || 'U'}
                                    </div>
                                )}
                            </div>
                            <label className={styles.backBtn} style={{ fontSize: '0.9rem', cursor: 'pointer', borderRadius: '20px', padding: '0.5rem 1rem', border: '1px solid var(--card-border)' }}>
                                Change Profile Photo
                                <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
                            </label>
                        </div>

                        {error && <p style={{ color: 'var(--error)', fontSize: '0.85rem' }}>{error}</p>}

                        <Input
                            label="User ID (Username)"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="e.g., jayesh_codes"
                            required
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <Input
                                label="First Name"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Last Name"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <Textarea
                            label="Bio"
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            placeholder="Tell the world about yourself..."
                            rows={4}
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <Input
                                label="LinkedIn URL"
                                name="linkedin"
                                value={formData.linkedin}
                                onChange={handleChange}
                                placeholder="linkedin.com/in/..."
                            />
                            <Input
                                label="GitHub URL"
                                name="github"
                                value={formData.github}
                                onChange={handleChange}
                                placeholder="github.com/..."
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                            <Button type="button" variant="outline" fullWidth onClick={onClose}>Cancel</Button>
                            <Button type="submit" variant="primary" fullWidth disabled={loading}>
                                {loading ? 'Saving...' : 'Save Profile'}
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};
