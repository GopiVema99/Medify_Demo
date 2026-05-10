import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
  const { ref, controls } = useScrollAnimation();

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
    <section className={styles.hero} ref={ref} id="top">
      <div className={styles.hero__background}>
        <div className={styles.hero__grid}></div>
        <div className={styles.hero__glow}></div>
      </div>

      <motion.div
        className={styles.hero__content}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <motion.div className={styles.hero__badge} variants={itemVariants}>
          <span className={styles['hero__badge-dot']}>●</span>
          Live on AWS · Self-hosted available
        </motion.div>

        <motion.h1 className={styles.hero__headline} variants={itemVariants}>
          <span>
            The <span className={styles.intelligence}>intelligence</span> layer
          </span>
          <span>your pharmacy group</span>
          <span>has been waiting for.</span>
        </motion.h1>

        <motion.p className={styles.hero__subheadline} variants={itemVariants}>
          Connect your pharmacy management system. Ask plain English questions.
          Get instant, accurate, fully auditable answers — with every SQL query,
          data row, and AI narration verifiable before action is taken.
        </motion.p>

        <motion.div className={styles.hero__actions} variants={itemVariants}>
          <a
            className={styles['hero__button'] + ' ' + styles['hero__button--primary']}
            href="#get-started"
          >
            Start free trial
          </a>
          <a
            className={styles['hero__button'] + ' ' + styles['hero__button--secondary']}
            href="#watch-demo"
          >
            <span className={styles['hero__secondary-label']}>Watch 2-min demo</span>
            <span className={styles['hero__secondary-arrow']} aria-hidden="true">
              →
            </span>
          </a>
        </motion.div>

        <motion.div className={styles['hero__social-proof']} variants={itemVariants}>
          <span className={styles.pill}>Trusted by pharmacy groups across Australia</span>
          <span className={styles.dot} aria-hidden="true">·</span>
          <span className={styles.pill}>7,586 SKUs indexed</span>
          <span className={styles.dot} aria-hidden="true">·</span>
          <span className={styles.pill}>13-month analytics depth</span>
        </motion.div>
      </motion.div>

      <motion.div className={styles.hero__visual} variants={itemVariants}>
        <div className={styles['terminal-card']}>
          <div className={styles['terminal-header']}>
            <div className={styles['terminal-dots']}>
              <span className={styles['dot'] + ' ' + styles['dot--red']}></span>
              <span className={styles['dot'] + ' ' + styles['dot--amber']}></span>
              <span className={styles['dot'] + ' ' + styles['dot--green']}></span>
            </div>
            <span className={styles['terminal-title']}>MedifyAI Intelligence</span>
          </div>

          <div className={styles['terminal-content']}>
            <div className={styles['query-input']}>
              "Which departments have the worst margin trend this quarter?"
            </div>

            <div className={styles.response}>
              <div className={styles.chart}>
                <div className={styles.bar} style={{ height: '60%' }}></div>
                <div className={styles.bar} style={{ height: '75%' }}></div>
                <div className={styles.bar} style={{ height: '90%' }}></div>
              </div>

              <div className={styles.insights}>
                <div>Skin Care: -12.4% margin trend</div>
                <div>Cough & Cold: -8.1% margin trend</div>
                <div>Pain Management: -3.2% margin trend</div>
              </div>
            </div>

            <div className={styles.metadata}>
              SQL: SELECT department, avg_margin... · 3 rows · 0.04s · Audit ID: #9f2e1a
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;