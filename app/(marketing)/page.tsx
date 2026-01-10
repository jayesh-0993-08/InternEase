import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import styles from './Landing.module.css';

export default function LandingPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Hire smarter, not harder.<br />
            The future of <span className={styles.gradientText}>tech recruiting.</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Our AI-powered platform revolutionizes hiring by connecting students and recruiters through a fair, transparent, and portfolio-driven process. We verify skills and projects via linked accounts like GitHub and LinkedIn, moving beyond traditional resumes.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="/signup/student">
              <Button variant="primary" style={{ padding: '0.9rem 2.2rem', fontSize: '1.1rem' }}>
                I'm a Student
              </Button>
            </Link>
            <Link href="/signup/recruiter">
              <Button variant="outline" style={{ padding: '0.9rem 2.2rem', fontSize: '1.1rem' }}>
                I'm a Recruiter
              </Button>
            </Link>
          </div>
        </div>

        <div className={styles.heroImage}>
          {/* Abstract Graphic Placeholder */}
          <div className={styles.heroGraphic}>
            <div style={{ position: 'absolute', top: '20px', left: '20px', right: '20px', bottom: '20px', background: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--glass-border)', boxShadow: 'var(--glass-shadow)' }}>
              {/* Mock UI Elements */}
              <div style={{ display: 'flex', gap: '10px', padding: '15px', borderBottom: '1px solid var(--glass-border)' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--error)' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--warning)' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--success)' }}></div>
              </div>
              <div style={{ padding: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                <div style={{ width: '45%', height: '80px', background: 'rgba(59,130,246,0.1)', borderRadius: '8px', border: '1px solid rgba(59,130,246,0.2)' }}></div>
                <div style={{ width: '45%', height: '80px', background: 'rgba(139,92,246,0.1)', borderRadius: '8px', border: '1px solid rgba(139,92,246,0.2)' }}></div>
                <div style={{ width: '94%', height: '120px', background: 'var(--background)', borderRadius: '8px', marginTop: '10px', border: '1px solid var(--card-border)' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            Resumes Don't Capture Potential—<span className={styles.gradientText}>Real Work Does</span>
          </h2>
        </div>

        <div className={styles.featureGrid}>
          {/* Feature 1 */}
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              👤
            </div>
            <h3 className={styles.featureTitle}>Creator-Style Profiles</h3>
            <p className={styles.featureDesc}>
              Showcase real creations and projects results with portfolio-first design.
            </p>
          </div>

          {/* Feature 2 */}
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              🛡️
            </div>
            <h3 className={styles.featureTitle}>Verified Projects</h3>
            <p className={styles.featureDesc}>
              Certify dedicated, diverse work experiences from reputable sources like GitHub.
            </p>
          </div>

          {/* Feature 3 */}
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              💬
            </div>
            <h3 className={styles.featureTitle}>Transparent Feedback</h3>
            <p className={styles.featureDesc}>
              Understand your growth with detailed skill-gap analysis and feedback.
            </p>
          </div>

          {/* Feature 4 */}
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              📊
            </div>
            <h3 className={styles.featureTitle}>Intelligent Evaluation</h3>
            <p className={styles.featureDesc}>
              AI assists hiring decisions based on your company's specific technical criteria.
            </p>
          </div>
        </div>
      </section>

      {/* Demo / Profiles Section */}
      <section className={styles.demoSection}>
        <div className={styles.sectionHeader} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className={styles.sectionTitle}>
            Top Talent <span className={styles.gradientText}>Already Here</span>
          </h2>
        </div>

        <div className={styles.demoGrid}>
          {/* Card 1: Jake Carter */}
          <div className={styles.profileCard}>
            <div className={styles.profileHeader}>
              <div className={styles.profileInfo}>
                <div className={styles.avatar} style={{ background: 'url(https://i.pravatar.cc/150?u=jake) center/cover' }}></div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Jake Carter</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>Aspiring Full-Stack Developer</div>
                </div>
              </div>
              <div className={`${styles.badge} ${styles.badgeSuccess}`}>
                <span>✓</span> Shortlisted
              </div>
            </div>
            <div className={styles.profileBody}>
              <div style={{ marginBottom: '1rem', fontSize: '0.9rem', fontWeight: 600, color: 'var(--secondary)' }}>Student Developer</div>
              <div style={{ height: '100px', background: 'linear-gradient(to right, #1e293b, #0f172a)', borderRadius: '8px', position: 'relative', overflow: 'hidden', border: '1px solid var(--card-border)' }}>
                {/* Mock Code visuals */}
                <div style={{ position: 'absolute', top: '10px', left: '10px', width: '60%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}></div>
                <div style={{ position: 'absolute', top: '25px', left: '10px', width: '40%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}></div>
              </div>
            </div>
          </div>

          {/* Card 2: Ava Lopez */}
          <div className={styles.profileCard}>
            <div className={styles.profileHeader}>
              <div className={styles.profileInfo}>
                <div className={styles.avatar} style={{ background: 'url(https://i.pravatar.cc/150?u=ava) center/cover' }}></div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Ava Lopez</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--secondary)' }}>UX Designer</div>
                </div>
              </div>
              <div className={`${styles.badge} ${styles.badgeSuccess}`}>
                <span>✓</span> Shortlisted
              </div>
            </div>
            <div className={styles.profileBody}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                <span>Impact</span> <span style={{ fontWeight: 700 }}>9.2</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'var(--card-border)', borderRadius: '3px', marginBottom: '1rem' }}>
                <div style={{ width: '92%', height: '100%', background: 'var(--success)', borderRadius: '3px' }}></div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                <span>Coding Skills</span> <span style={{ fontWeight: 700 }}>9.0</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'var(--card-border)', borderRadius: '3px', marginBottom: '0.5rem' }}>
                <div style={{ width: '90%', height: '100%', background: 'var(--success)', borderRadius: '3px' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
