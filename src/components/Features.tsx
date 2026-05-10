import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './Features.module.css';

const Features: React.FC = () => {
  const { ref, controls } = useScrollAnimation();

  const features = [
    {
      title: 'Full query lineage',
      description: 'Every answer shows the SQL that generated it, the data rows it returned, and the numbers the AI narrated. Nothing is opaque.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: 'Plain English to SQL',
      description: 'Powered by Claude API with schema-grounded prompts. Handles misspellings, department name variations, and ambiguous phrasing via DuckDB\'s native fuzzy matching.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M8 10H16M8 14H16M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: 'Automated insight scheduling',
      description: 'Dead stock alerts, margin flag digests, slow mover reports, and weekly summaries run on schedule — no manual triggering required.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: 'Multi-store isolation',
      description: 'Role-based JWT access with store-level data scoping. Admins, Analysts, and Store Managers each see exactly what they\'re authorised to see.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M17 20H7C5.89543 20 5 19.1046 5 18V10C5 8.89543 5.89543 8 7 8H17C18.1046 8 19 8.89543 19 10V18C19 19.1046 18.1046 20 17 20Z" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 4V8M8 4V8M16 4V8" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: 'Predictive analytics',
      description: 'Six local statistical models for demand forecasting, reorder point calculation, and margin analysis — all pre-computed, never blocking the query path.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M9 19V13C9 11.8954 9.89543 11 11 11H13C14.1046 11 15 11.8954 15 13V19M9 19H15M9 19H7C5.89543 19 5 18.1046 5 17V7C5 5.89543 5.89543 5 7 5H17C18.1046 5 19 5.89543 19 7V17C19 18.1046 18.1046 19 17 19H15" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: 'Provider-agnostic AI',
      description: 'The LLM abstraction factory lets you swap between Claude, OpenAI, or a local model by changing one environment variable. Built for data sovereignty from day one.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8.41421C20 7.88378 19.7893 7.37507 19.4142 7L16 3.58579C15.6249 3.21071 15.1162 3 14.5858 3H6C4.89543 3 4 3.89543 4 5V4Z" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14 3V9H20" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="platform" className={styles.features} ref={ref}>
      <motion.div
        className={styles['features__container']}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <motion.div className={styles['features__header']} variants={itemVariants}>
          <h2 className={styles['features__heading']}>Built for governed intelligence</h2>
          <p className={styles['features__subheading']}>
            Every feature is designed around one principle: insight you can trust before you act.
          </p>
        </motion.div>

        <motion.div className={styles['features__grid']} variants={containerVariants}>
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={styles['feature-card']}
              variants={itemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className={styles['feature-card__icon']}>
                {feature.icon}
              </div>
              <h3 className={styles['feature-card__title']}>{feature.title}</h3>
              <p className={styles['feature-card__description']}>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Features;