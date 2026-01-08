import Link from 'next/link';
import { Avatar } from '../ui/Avatar';
import styles from './Sidebar.module.css';

interface NavItem {
    label: string;
    href: string;
    icon?: React.ReactNode;
    active?: boolean;
}

interface SidebarProps {
    items: NavItem[];
    user?: { name: string; role: string; avatar?: string };
}

export const Sidebar = ({ items, user }: SidebarProps) => {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.logoArea}>
                <Link href="/" style={{ textDecoration: 'none', cursor: 'pointer' }}>
                    <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--foreground)' }}>InternEase.</div>
                </Link>
            </div>

            <nav className={styles.nav}>
                {items.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`${styles.navItem} ${item.active ? styles.active : ''}`}
                    >
                        {/* Icon placeholder */}
                        {item.label}
                    </Link>
                ))}
            </nav>

            {user && (
                <div className={styles.userProfile}>
                    <Avatar src={user.avatar} fallback={user.name} size="md" />
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--foreground)' }}>{user.name}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>{user.role}</span>
                    </div>
                </div>
            )}
        </aside>
    );
};
