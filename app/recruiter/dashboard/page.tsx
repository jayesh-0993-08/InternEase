import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import styles from './RecruiterDashboard.module.css';

const mockCandidates = [
    {
        id: '1767554163494',
        name: 'Jayesh Shastri',
        role: 'Full Stack Developer',
        skills: ['React', 'Node.js', 'PostgreSQL'],
        match: 97,
        avatar: 'https://i.pravatar.cc/150?u=jayesh',
    },
    {
        id: '1767552555391',
        name: 'Hitesh Sharma',
        role: 'Data Scientist',
        skills: ['Python', 'TensorFlow', 'SQL'],
        match: 92,
        avatar: 'https://i.pravatar.cc/150?u=hitesh',
    },
    {
        id: '1767554163494', // Using same ID as placeholder for third
        name: 'James Wilson',
        role: 'Backend Engineer',
        skills: ['Go', 'Kubernetes', 'Python'],
        match: 88,
        avatar: 'https://i.pravatar.cc/150?u=james',
    },
];

export default function RecruiterDashboard() {
    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>Talent Pipeline</h1>
                <Button>Post New Job</Button>
            </div>

            <div className={styles.statsRow}>
                <Card className={styles.statCard}>
                    <h3>Active Jobs</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 700 }}>3</p>
                </Card>
                <Card className={styles.statCard}>
                    <h3>New Applications</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>48</p>
                </Card>
                <Card className={styles.statCard}>
                    <h3>Interviews</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 700 }}>12</p>
                </Card>
                <Card className={styles.statCard}>
                    <h3>Shortlisted</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 700 }}>8</p>
                </Card>
            </div>

            <div className={styles.sectionHeader}>
                <h2>Top Matched Candidates</h2>
                <Button variant="ghost">View All</Button>
            </div>

            <div className={styles.candidatesList}>
                {mockCandidates.map((candidate) => (
                    <Card key={candidate.id} className={styles.candidateCard}>
                        <Avatar src={candidate.avatar} fallback={candidate.name} size="lg" />

                        <div className={styles.candidateInfo}>
                            <div className={styles.name}>{candidate.name}</div>
                            <div className={styles.role}>{candidate.role}</div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                {candidate.skills.map(skill => (
                                    <Badge key={skill}>{skill}</Badge>
                                ))}
                            </div>
                        </div>

                        <div className={styles.matchScore}>
                            <span className={styles.scoreVal}>{candidate.match}%</span>
                            <span className={styles.scoreLabel}>Match</span>
                        </div>

                        <Link href={`/student/profile/${candidate.id}`}>
                            <Button variant="outline">View Profile</Button>
                        </Link>
                    </Card>
                ))}
            </div>
        </div>
    );
}
