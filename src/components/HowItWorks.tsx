import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './HowItWorks.module.css';

const HowItWorks: React.FC = () => {
  const { ref, controls } = useScrollAnimation();

  const steps = [
    {
      number: 1,
      title: 'Connect',
      description: 'Upload CSV/Excel or connect your PMS directly. Three connector modes: direct DB, cloud API, watched folder.'
    },
    {
      number: 2,
      title: 'Index',
      description: 'MedifyAI normalises your schema, runs quality checks, and populates the ChromaDB vector store with full schema context.'
    },
    {
      number: 3,
      title: 'Ask',
      description: 'Type a plain English question. Claude API interprets intent, corrects typos via fuzzy matching, and constructs schema-grounded SQL.'
    },
    {
      number: 4,
      title: 'Validate',
      description: 'Multi-gate validation: SQL safety check, schema conformance, result bounds check, role scope enforcement. Nothing unsafe executes.'
    },
    {
      number: 5,
      title: 'Trust',
      description: 'Receive the answer, the SQL, the data rows, and the AI narration. Everything is logged to the immutable audit trail.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section id="how-it-works" className={styles['how-it-works']} ref={ref}>
      <motion.div
        className={styles['how-it-works__container']}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <motion.div className={styles['how-it-works__header']} variants={itemVariants}>
          <h2 className={styles['how-it-works__heading']}>How MedifyAI works</h2>
          <p className={styles['how-it-works__subheading']}>
            From raw pharmacy data to a verified, auditable answer in seconds.
          </p>
        </motion.div>

        <motion.div className={styles['how-it-works__steps']} variants={containerVariants}>
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <motion.div className={styles['step-card']} variants={itemVariants}>
                <div className={styles['step-card__number']}>{step.number}</div>
                <div className={styles['step-card__content']}>
                  <h3 className={styles['step-card__title']}>{step.title}</h3>
                  <p className={styles['step-card__description']}>{step.description}</p>
                </div>
              </motion.div>
              {index < steps.length - 1 && (
                <div className={styles['step-arrow']}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HowItWorks;