'use client';

import { Sidebar } from '@/components/layout/Sidebar';
import { useState, useEffect } from 'react';

const studentNavItems = [
    { label: 'Dashboard', href: '/student/dashboard', active: true },
    { label: 'Profile', href: '/student/profile' },
    { label: 'Internships', href: '/internships' },
    { label: 'Mentorship', href: '/student/mentorship' },
    { label: 'Settings', href: '/student/settings' },
];

export default function StudentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [user, setUser] = useState({
        name: 'Guest User',
        role: 'Student',
        avatar: '',
    });

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch('/api/student/profile/fetch');
                if (response.ok) {
                    const data = await response.json();
                    setUser({
                        name: `${data.user.firstName} ${data.user.lastName}`,
                        role: 'Student',
                        avatar: data.user.profilePhoto || ''
                    });
                }
            } catch (err) {
                console.error('Failed to fetch user for layout', err);
            }
        };

        fetchUser();
    }, []);

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar items={studentNavItems} user={user} />
            <main style={{ marginLeft: '250px', flex: 1, padding: '2rem', minHeight: '100vh' }}>
                {children}
            </main>
        </div>
    );
}
