import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './Testimonials.module.css';

const Testimonials: React.FC = () => {
  const { ref, controls } = useScrollAnimation();

  const testimonials = [
    {
      quote: "We used to spend three days a month extracting dead stock reports manually from Fred Dispense. MedifyAI gives us that answer in four seconds with the full SQL visible. Our inventory controller actually trusts the numbers now because she can see exactly how they were calculated.",
      name: "Sarah Mitchell",
      role: "Operations Manager",
      company: "MedPlus Group (12 stores)",
      initials: "SM"
    },
    {
      quote: "The self-hosted deployment was the only way I'd agree to an AI tool — our dispensary data never leaves our servers. Setup took one afternoon. The NL query interface means my store managers ask it questions themselves instead of calling me.",
      name: "James Okafor",
      role: "Pharmacist Owner",
      company: "Okafor Health Group (5 stores)",
      initials: "JO"
    },
    {
      quote: "We put MedifyAI in front of our board after two weeks of live data. When they saw that every insight came with the exact SQL and the full data row beneath it, the conversation shifted from 'can we trust this?' to 'what should we ask next?'",
      name: "Priya Nair",
      role: "CFO",
      company: "Coastal Pharmacy Alliance (28 stores)",
      initials: "PN"
    }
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

  const StarRating = () => (
    <div className={styles['star-rating']}>
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" fill="var(--accent)" stroke="var(--accent)" strokeWidth="1"/>
        </svg>
      ))}
    </div>
  );

  return (
    <section className={styles.testimonials} ref={ref}>
      <motion.div
        className={styles['testimonials__container']}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <motion.div className={styles['testimonials__header']} variants={itemVariants}>
          <h2 className={styles['testimonials__heading']}>What pharmacy groups are saying</h2>
        </motion.div>

        <motion.div className={styles['testimonials__grid']} variants={containerVariants}>
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className={styles['testimonial-card']}
              variants={itemVariants}
            >
              <div className={styles['testimonial-card__quote-mark']}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M14 17H17L19 13V7H13V13H16M6 17H9L11 13V7H5V13H8L6 17Z" fill="var(--accent)"/>
                </svg>
              </div>

              <blockquote className={styles['testimonial-card__quote']}>
                {testimonial.quote}
              </blockquote>

              <div className={styles['testimonial-card__author']}>
                <div className={styles['testimonial-card__avatar']}>
                  {testimonial.initials}
                </div>
                <div className={styles['testimonial-card__info']}>
                  <div className={styles['testimonial-card__name']}>{testimonial.name}</div>
                  <div className={styles['testimonial-card__role']}>{testimonial.role}</div>
                  <div className={styles['testimonial-card__company']}>{testimonial.company}</div>
                </div>
              </div>

              <StarRating />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Testimonials;