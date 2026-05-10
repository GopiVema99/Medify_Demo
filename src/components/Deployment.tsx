import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './Deployment.module.css';

const Deployment: React.FC = () => {
  const { ref, controls } = useScrollAnimation();

  const awsFeatures = [
    'One isolated instance per client',
    'Nightly encrypted backups to S3',
    'TLS termination at load balancer',
    'Schema migration on deploy',
    'Health monitoring + alerting',
    'Automatic LLM provider failover'
  ];

  const selfHostedFeatures = [
    'Full data residency — zero external calls',
    'Air-gap compatible with local LLM',
    'Docker Compose single-command deploy',
    'Client controls backup and retention',
    'Swap LLM provider via ENV variable',
    'Vertical adapter for any PMS'
  ];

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
    <section id="deployment" className={styles.deployment} ref={ref}>
      <motion.div
        className={styles['deployment__container']}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <motion.div className={styles['deployment__header']} variants={itemVariants}>
          <h2 className={styles['deployment__heading']}>Two deployment modes. One platform.</h2>
        </motion.div>

        <div className={styles['deployment__cards']}>
          <motion.div
            className={`${styles['deployment-card']} ${styles['deployment-card--aws']}`}
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.6 }
              }
            }}
          >
            <div className={styles['deployment-card__header']}>
              <span className={styles['deployment-card__badge']}>Recommended</span>
              <h3 className={styles['deployment-card__title']}>AWS Hosted</h3>
              <p className={styles['deployment-card__subtitle']}>
                Managed by MedifyAI. Your data, our infrastructure.
              </p>
            </div>

            <ul className={styles['deployment-card__features']}>
              {awsFeatures.map((feature, index) => (
                <li key={index} className={styles['deployment-card__feature']}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13L9 17L19 7" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <button className={styles['deployment-card__cta']}>
              Get started on AWS →
            </button>
          </motion.div>

          <motion.div
            className={`${styles['deployment-card']} ${styles['deployment-card--selfhosted']}`}
            variants={{
              hidden: { opacity: 0, x: 50 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.6, delay: 0.2 }
              }
            }}
          >
            <div className={styles['deployment-card__header']}>
              <span className={`${styles['deployment-card__badge']} ${styles['deployment-card__badge--purple']}`}>Data Sovereign</span>
              <h3 className={styles['deployment-card__title']}>Self-hosted</h3>
              <p className={styles['deployment-card__subtitle']}>
                Run entirely within your environment. No data leaves your network.
              </p>
            </div>

            <ul className={styles['deployment-card__features']}>
              {selfHostedFeatures.map((feature, index) => (
                <li key={index} className={styles['deployment-card__feature']}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13L9 17L19 7" stroke="var(--purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <button className={`${styles['deployment-card__cta']} ${styles['deployment-card__cta--ghost']}`}>
              View self-hosted docs →
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Deployment;