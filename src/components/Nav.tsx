import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './Nav.module.css';

const Nav: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Platform', href: '#platform' },
    { name: 'How it Works', href: '#how-it-works' },
    { name: 'Modules', href: '#modules' },
    { name: 'Deployment', href: '#deployment' },
    { name: 'Pricing', href: '#pricing' },
  ];

  return (
    <motion.nav
      className={`${styles.nav} ${isScrolled ? styles['nav--scrolled'] : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      aria-label="Primary"
    >
      <div className={styles.nav__container}>
        <a className={styles.nav__logo} href="#top" aria-label="MedifyAI home">
          <span className={styles['nav__logo-medi']}>Medi</span>
          <span className={styles['nav__logo-ai']}>AI</span>
        </a>

        <div className={styles['nav__desktop-links']}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className={styles.nav__link}>
              {link.name}
            </a>
          ))}
        </div>

        <div className={styles.nav__actions}>
          <a
            className={styles['nav__button'] + ' ' + styles['nav__button--ghost']}
            href="#book-demo"
          >
            Book a Demo
          </a>
          <a
            className={styles['nav__button'] + ' ' + styles['nav__button--filled']}
            href="#get-started"
          >
            Get Started
          </a>
        </div>

        <button
          className={styles['nav__mobile-toggle']}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          className={styles['nav__mobile-menu']}
          id="mobile-menu"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={styles['nav__mobile-link']}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className={styles['nav__mobile-actions']}>
            <a
              className={styles['nav__button'] + ' ' + styles['nav__button--ghost']}
              href="#book-demo"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book a Demo
            </a>
            <a
              className={styles['nav__button'] + ' ' + styles['nav__button--filled']}
              href="#get-started"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get Started
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Nav;