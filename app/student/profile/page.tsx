
'use client';

/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect } from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import styles from './Profile.module.css';
import { ProfileSettings } from './ProfileSettings';
import { EditProfileModal } from './EditProfileModal';
import { ProjectViewModal } from './ProjectViewModal';

const mockProjects = [
    { id: 1, title: 'E-commerce API', likes: 24, comments: 5, image: 'https://placehold.co/400x400/181b21/FFF?text=API' },
    { id: 2, title: 'Design System', likes: 145, comments: 23, image: 'https://placehold.co/400x400/3b82f6/FFF?text=DS' },
    { id: 3, title: 'AI Chatbot', likes: 56, comments: 8, image: 'https://placehold.co/400x400/8b5cf6/FFF?text=AI' },
    { id: 4, title: 'Fintech Dashboard', likes: 89, comments: 12, image: 'https://placehold.co/400x400/10b981/FFF?text=Fintech' },
    { id: 5, title: 'Mobile App', likes: 32, comments: 4, image: 'https://placehold.co/400x400/f59e0b/FFF?text=App' },
];

export default function ProfilePage() {
    const [user, setUser] = useState<any>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await fetch('/api/student/profile/fetch');
                if (response.ok) {
                    const data = await response.json();
                    setUser({
                        ...data.user,
                        bio: data.user.bio || 'Computer Science Student\nBuilding cool things.\nLooking for Internships! 🚀',
                        username: data.user.username || (data.user.firstName + '_' + data.user.lastName).toLowerCase()
                    });
                }
            } catch (err) {
                console.error('Failed to fetch profile', err);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading profile...</div>;
    if (!user) return <div style={{ padding: '2rem', textAlign: 'center' }}>Profile not found. Please log in.</div>;

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div style={{ position: 'relative' }}>
                    <Avatar size="xl" src={user.profilePhoto} fallback={user.firstName} />
                </div>

                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1rem' }}>
                        <h2 className={styles.name}>{user.username}</h2>
                        <Button
                            variant="outline"
                            style={{ height: '32px', padding: '0 1rem' }}
                            onClick={() => setIsEditModalOpen(true)}
                        >
                            Edit Profile
                        </Button>
                        <ProfileSettings />
                    </div>

                    <div className={styles.stats}>
                        <div className={styles.statItem}><strong>{mockProjects.length}</strong> <span>projects</span></div>
                        <div className={styles.statItem}><strong>346</strong> <span>followers</span></div>
                        <div className={styles.statItem}><strong>12</strong> <span>following</span></div>
                    </div>

                    <div className={styles.bio}>
                        <strong>{user.firstName} {user.lastName}</strong><br />
                        <div style={{ whiteSpace: 'pre-line' }}>{user.bio}</div>
                        {(user.linkedin || user.github) && (
                            <div style={{ marginTop: '0.5rem', display: 'flex', gap: '1rem', fontSize: '0.94rem' }}>
                                {user.linkedin && <a href={user.linkedin.startsWith('http') ? user.linkedin : `https://${user.linkedin}`} target="_blank" style={{ color: 'var(--primary)', textDecoration: 'none' }}>LinkedIn</a>}
                                {user.github && <a href={user.github.startsWith('http') ? user.github : `https://${user.github}`} target="_blank" style={{ color: 'var(--primary)', textDecoration: 'none' }}>GitHub</a>}
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div className={styles.grid}>
                {mockProjects.map((project) => (
                    <div
                        key={project.id}
                        className={styles.projectCard}
                        onClick={() => setSelectedProject(project)}
                    >
                        <img src={project.image} alt={project.title} className={styles.projectImage} />
                        <div className={styles.overlay}>
                            <span>❤️ {project.likes}</span>
                            <span>💬 {project.comments}</span>
                        </div>
                    </div>
                ))}
            </div>

            <EditProfileModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                user={user}
                onUpdate={(updatedUser) => setUser(updatedUser)}
            />

            <ProjectViewModal
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                project={selectedProject}
                user={user}
            />
        </div>
    );
}

