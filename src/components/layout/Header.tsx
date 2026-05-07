import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/data/portfolio';
import styles from './Header.module.css';
import clsx from 'clsx';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function handleNavClick(href: string) {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <header className={clsx(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.container}>
        <a href="#" className={styles.logo}>
          <span className={styles.logoAccent}>{'<'}</span>
          Alex.dev
          <span className={styles.logoAccent}>{'/>'}</span>
        </a>

        <nav className={clsx(styles.nav, menuOpen && styles.navOpen)}>
          {navItems.map((item) => (
            <button
              key={item.href}
              className={styles.navLink}
              onClick={() => handleNavClick(item.href)}
            >
              {item.label}
            </button>
          ))}
          <a href="#contact" className={styles.navCta} onClick={() => setMenuOpen(false)}>
            Hire Me
          </a>
        </nav>

        <button
          className={styles.menuBtn}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
