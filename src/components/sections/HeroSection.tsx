import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  function scrollToAbout() {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.grid} />
      </div>

      <div className={styles.container}>
        <div className={styles.badge}>Available for work</div>

        <h1 className={styles.heading}>
          Hi, I'm{' '}
          <span className={styles.name}>Alex Johnson</span>
          <br />
          <span className={styles.role}>Full-Stack Developer</span>
        </h1>

        <p className={styles.tagline}>
          I craft high-performance web applications and scalable backend systems.
          Passionate about clean code, great UX, and shipping things that matter.
        </p>

        <div className={styles.actions}>
          <button className={styles.ctaPrimary} onClick={() => {
            const el = document.querySelector('#projects');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}>
            View My Work
          </button>
          <button className={styles.ctaSecondary} onClick={() => {
            const el = document.querySelector('#contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}>
            Get In Touch
          </button>
        </div>

        <div className={styles.socials}>
          <a href="#" aria-label="GitHub" className={styles.socialLink}><Github size={20} /></a>
          <a href="#" aria-label="LinkedIn" className={styles.socialLink}><Linkedin size={20} /></a>
          <a href="#" aria-label="Email" className={styles.socialLink}><Mail size={20} /></a>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>6+</span>
            <span className={styles.statLabel}>Years Experience</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statValue}>50+</span>
            <span className={styles.statLabel}>Projects Shipped</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statValue}>20+</span>
            <span className={styles.statLabel}>Happy Clients</span>
          </div>
        </div>
      </div>

      <button className={styles.scrollDown} onClick={scrollToAbout} aria-label="Scroll down">
        <ArrowDown size={20} />
      </button>
    </section>
  );
}
