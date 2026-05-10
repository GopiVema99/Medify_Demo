import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './Problem.module.css';

const Problem: React.FC = () => {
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  const painCards = [
    {
      icon: '❌',
      text: '"I need a SQL query for that"',
      subtext: 'Every insight requires developer time'
    },
    {
      icon: '❌',
      text: '"The dashboard shows it but can\'t explain it"',
      subtext: 'Charts without causality'
    },
    {
      icon: '❌',
      text: '"How do I know this number is right?"',
      subtext: 'No query trail, no trust'
    }
  ];

  return (
    <section className={styles.problem} ref={ref}>
      <motion.div
        className={styles['problem__container']}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <div className={styles['problem__content']}>
          <motion.div className={styles['problem__left']} variants={itemVariants}>
            <div className={styles['problem__label']}>THE PROBLEM</div>
            <h2 className={styles['problem__heading']}>
              Pharmacy data exists.<br />
              Insight doesn't.
            </h2>
            <div className={styles['problem__text']}>
              <p>
                Your pharmacy management system holds years of transactional data — stock movements,
                margin history, supplier costs, dead stock. But extracting meaningful insight requires
                a SQL developer, a data analyst, or hours of manual Excel work.
              </p>
              <p>
                Dashboard tools give you charts. They don't give you answers. And they certainly
                don't tell you <em>why</em> Skin Care margin is falling or <em>which</em> 200 SKUs
                haven't moved in 90 days.
              </p>
              <p>
                MedifyAI is different. It's a governed intelligence layer — not a chart builder.
                Ask a question in plain English, receive a verifiable answer backed by the exact
                query and data that produced it.
              </p>
            </div>
          </motion.div>

          <motion.div className={styles['problem__right']} variants={itemVariants}>
            <div className={styles['problem__pain-cards']}>
              {painCards.map((card, index) => (
                <motion.div
                  key={index}
                  className={`${styles['pain-card']} ${styles['pain-card--pain']}`}
                  variants={{
                    hidden: { opacity: 0, x: 30 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.6, delay: index * 0.1 }
                    }
                  }}
                >
                  <div className={styles['pain-card__content']}>
                    <div className={styles['pain-card__text']}>{card.text}</div>
                    <div className={styles['pain-card__subtext']}>{card.subtext}</div>
                  </div>
                </motion.div>
              ))}

              <motion.div
                className={`${styles['pain-card']} ${styles['pain-card--solution']}`}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 0.6, delay: 0.3 }
                  }
                }}
              >
                <div className={styles['pain-card__content']}>
                  <div className={styles['pain-card__text']}>
                    ✓ MedifyAI shows the SQL, the data, and the narration — every time.
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Problem;