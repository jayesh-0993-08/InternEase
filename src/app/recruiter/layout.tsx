import { Sidebar } from '@/components/layout/Sidebar';
import { cookies } from 'next/headers';
import fs from 'fs';
import path from 'path';

const recruiterNavItems = [
    { label: 'Dashboard', href: '/recruiter/dashboard', active: true },
    { label: 'Discover Talent', href: '/recruiter/discover' },
    { label: 'Jobs', href: '/recruiter/jobs' },
    { label: 'Messages', href: '/recruiter/messages' },
    { label: 'Company', href: '/recruiter/company' },
    { label: 'Settings', href: '/recruiter/settings' },
];

function getRecruiter(email: string) {
    try {
        const filePath = path.join(process.cwd(), 'data', 'recruiters.json');
        if (!fs.existsSync(filePath)) return null;
        const recruiters = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        return recruiters.find((r: any) => r.email === email);
    } catch (error) {
        return null;
    }
}

export default async function RecruiterLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const cookieStore = await cookies();
    const email = cookieStore.get('auth_email')?.value;

    let user = {
        name: 'Guest Recruiter',
        role: 'Recruiter',
        avatar: '',
    };

    if (email) {
        const recruiter = getRecruiter(email);
        if (recruiter) {
            user = {
                name: recruiter.name,
                role: recruiter.jobTitle ? `${recruiter.jobTitle} at ${recruiter.companyName}` : 'Recruiter',
                avatar: ''
            };
        }
    }

    return (
        <div style={{ display: 'flex' }}>
            <Sidebar items={recruiterNavItems} user={user} />
            <main style={{ marginLeft: '250px', flex: 1, padding: '2rem', minHeight: '100vh' }}>
                {children}
            </main>
        </div>
    );
}
