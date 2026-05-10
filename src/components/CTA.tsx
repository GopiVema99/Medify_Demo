import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './CTA.module.css';

const CTA: React.FC = () => {
  const { ref, controls } = useScrollAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section className={styles.cta} ref={ref}>
      <motion.div
        className={styles['cta__container']}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <motion.div className={styles['cta__card']} variants={itemVariants}>
          <motion.h2 className={styles['cta__heading']} variants={itemVariants}>
            Start with real data. Get real answers.
          </motion.h2>

          <motion.p className={styles['cta__text']} variants={itemVariants}>
            A complete synthetic dataset — 7,586 SKUs, 24 columns, 13 months of history — is ready for your evaluation from day one. No data preparation required. Just connect and ask.
          </motion.p>

          <motion.div className={styles['cta__actions']} variants={itemVariants}>
            <button className={`${styles['cta__button']} ${styles['cta__button--primary']}`}>
              Book a demo call
            </button>
            <button className={`${styles['cta__button']} ${styles['cta__button--secondary']}`}>
              Read the technical docs →
            </button>
          </motion.div>

          <motion.div className={styles['cta__trust-signals']} variants={itemVariants}>
            <span>No credit card required</span>
            <span>·</span>
            <span>Deployment in 24 hours</span>
            <span>·</span>
            <span>Full source access</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CTA;