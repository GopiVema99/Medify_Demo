import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  const { ref, controls } = useScrollAnimation();

  const footerLinks = {
    platform: ['Features', 'How it Works', 'Modules', 'Deployment', 'Pricing'],
    resources: ['Technical docs', 'API reference', 'Self-hosted guide', 'Changelog', 'Status page'],
    company: ['About', 'Contact', 'Privacy policy', 'Terms of service', 'Book a demo']
  };

  const socialIcons = [
    { name: 'GitHub', icon: 'github' },
    { name: 'LinkedIn', icon: 'linkedin' },
    { name: 'Twitter', icon: 'twitter' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  const renderSocialIcon = (icon: string) => {
    switch (icon) {
      case 'github':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M9 19C4 20.5 4 16.5 4 16.5M15 22V18C15.1392 16.7473 14.78 15.4901 14 14.5C17 14.5 20 12.5 20 9.5C20 8.5 19.5 7.5 18.5 7C19.5 6 20 4.5 20 4.5C20 4.5 18.5 4 16.5 5.5C14.5 5 12.5 5 12.5 5C10.5 4 9 4.5 9 4.5C9 4.5 9.5 6 10.5 7C9.5 7.5 9 8.5 9 9.5C9 12.5 12 14.5 15 14.5C14.22 15.4901 13.8608 16.7473 14 18V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'linkedin':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6 9H2V21H6V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 2 4 6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case 'twitter':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M23 3C22.0424 3.67548 20.9821 4.19211 19.86 4.53C19.2577 3.83751 18.4573 3.34669 17.567 3.12393C16.6767 2.90116 15.7395 2.9572 14.8821 3.28445C14.0247 3.61171 13.2884 4.1944 12.773 4.95372C12.2576 5.71303 11.9877 6.61234 12 7.53V8.53C10.2426 8.57557 8.50127 8.18586 6.93101 7.39545C5.36074 6.60504 4.01032 5.43864 3 4.03C3 4.03 -0.5 12.03 8 16.03C6.2 17.23 4.1 17.83 2 18C10 22.03 19.5 18.83 19.5 8.53C19.5 8.33 19.5 8.13 19.5 7.93C20.4467 7.05646 21.129 5.92485 21.5 4.67C20.6435 5.05508 19.7142 5.25077 18.76 5.24C19.736 4.66976 20.4944 3.83523 21 2.92C20.1698 3.32716 19.2582 3.55629 18.32 3.59Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <footer className={styles.footer} ref={ref}>
      <motion.div
        className={styles.footer__container}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <div className={styles.footer__content}>
          <motion.div className={`${styles.footer__column} ${styles.footer__columnBrand}`} variants={itemVariants}>
            <div className={styles.footer__logo}>
              <span className={styles.footer__logoMedi}>Medi</span>
              <span className={styles.footer__logoAi}>AI</span>
            </div>
            <p className={styles.footer__tagline}>Governed intelligence for pharmacy groups.</p>
            <p className={styles.footer__copyright}>© 2025 MedifyAI. All rights reserved.</p>
            <div className={styles.footer__social}>
              {socialIcons.map((social) => (
                <a key={social.name} href="#" className={styles.footer__socialLink} aria-label={social.name}>
                  {renderSocialIcon(social.icon)}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div className={styles.footer__column} variants={itemVariants}>
            <h4 className={styles.footer__columnTitle}>Platform</h4>
            <ul className={styles.footer__links}>
              {footerLinks.platform.map((link) => (
                <li key={link}>
                  <a href="#" className={styles.footer__link}>{link}</a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className={styles.footer__column} variants={itemVariants}>
            <h4 className={styles.footer__columnTitle}>Resources</h4>
            <ul className={styles.footer__links}>
              {footerLinks.resources.map((link) => (
                <li key={link}>
                  <a href="#" className={styles.footer__link}>{link}</a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className={styles.footer__column} variants={itemVariants}>
            <h4 className={styles.footer__columnTitle}>Company</h4>
            <ul className={styles.footer__links}>
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a href="#" className={styles.footer__link}>{link}</a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;