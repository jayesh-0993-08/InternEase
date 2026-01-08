import Link from 'next/link';
import { Button } from '../ui/Button';
import styles from './Navbar.module.css';

export const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <Link href="/" className={styles.logo}>
                InternEase.
            </Link>

            <div className={styles.navLinks}>
                <Link href="/internships" className={styles.link}>Internships</Link>
                <Link href="/student/mentorship" className={styles.link}>Mentorship</Link>
                <Link href="/how-it-works" className={styles.link}>How it Works</Link>
                <Link href="/about" className={styles.link}>About</Link>
            </div>

            <div className={styles.actions}>
                <Link href="/login">
                    <Button variant="ghost">Log In</Button>
                </Link>
                <Link href="/signup">
                    <Button variant="primary">Get Started</Button>
                </Link>
            </div>
        </nav>
    );
};
