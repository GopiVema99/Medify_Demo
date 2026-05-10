import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './Pricing.module.css';

const Pricing: React.FC = () => {
  const { ref, controls } = useScrollAnimation();
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Starter',
      price: 299,
      stores: 'Up to 3 stores',
      features: [
        'All 13 modules included',
        'AWS hosted',
        'Email support',
        'NL query engine + analytics API',
        '30-day audit log retention'
      ],
      popular: false
    },
    {
      name: 'Growth',
      price: 699,
      stores: 'Up to 12 stores',
      features: [
        'All 13 modules + predictive engine',
        'AWS hosted + self-hosted option',
        'Priority support + onboarding call',
        'Full audit log retention (1 year)',
        'LangFuse observability dashboard',
        'Custom PMS connector (1 included)'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: null,
      stores: 'Unlimited stores',
      features: [
        'Self-hosted / air-gap deployment',
        'Dedicated instance + SLA',
        '24/7 support + SLA guarantee',
        'Multi-agent orchestration (module 12)',
        'Custom vertical adapter build',
        'Annual data retention + compliance pack'
      ],
      popular: false
    }
  ];

  const getPrice = (basePrice: number | null) => {
    if (basePrice === null) return 'Custom';
    const annualPrice = Math.round(basePrice * 12 * 0.8); // 20% discount
    return isAnnual ? annualPrice : basePrice;
  };

  const getPriceLabel = (basePrice: number | null) => {
    if (basePrice === null) return '';
    return isAnnual ? '/year' : '/mo';
  };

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
    <section id="pricing" className={styles.pricing} ref={ref}>
      <motion.div
        className={styles.pricing__container}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <motion.div className={styles.pricing__header} variants={itemVariants}>
          <h2 className={styles.pricing__heading}>Transparent, store-based pricing</h2>
          <p className={styles.pricing__subheading}>
            No per-seat fees. No query limits. Priced on the number of stores you operate.
          </p>

          <div className={styles.pricing__toggle}>
            <span className={!isAnnual ? styles.active : ''}>Monthly</span>
            <button
              className={`${styles.pricing__toggleButton} ${isAnnual ? styles.annual : ''}`}
              onClick={() => setIsAnnual(!isAnnual)}
            >
              <div className={styles.pricing__toggleSlider}></div>
            </button>
            <span className={isAnnual ? styles.active : ''}>
              Annual <span className={styles.pricing__discount}>20% off</span>
            </span>
          </div>
        </motion.div>

        <motion.div className={styles.pricing__cards} variants={containerVariants}>
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`${styles.pricingCard} ${plan.popular ? styles.pricingCardPopular : ''}`}
              variants={itemVariants}
            >
              {plan.popular && (
                <div className={styles.pricingCard__badge}>Most popular</div>
              )}

              <div className={styles.pricingCard__header}>
                <h3 className={styles.pricingCard__name}>{plan.name}</h3>
                <div className={styles.pricingCard__price}>
                  {plan.price ? (
                    <>
                      <span className={styles.pricingCard__amount}>${getPrice(plan.price)}</span>
                      <span className={styles.pricingCard__period}>{getPriceLabel(plan.price)}</span>
                    </>
                  ) : (
                    <span className={styles.pricingCard__amount}>{getPrice(plan.price)}</span>
                  )}
                </div>
                <div className={styles.pricingCard__stores}>{plan.stores}</div>
              </div>

              <ul className={styles.pricingCard__features}>
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className={styles.pricingCard__feature}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13L9 17L19 7" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`${styles.pricingCard__cta} ${plan.popular ? styles.pricingCard__ctaPopular : ''}`}>
                {plan.price ? 'Start free trial' : 'Contact sales'}
              </button>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className={styles.pricing__footer} variants={itemVariants}>
          <p className={styles.pricing__footerText}>
            All plans include: full source access, Docker packaging, schema migration tooling, and no vendor lock-in.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Pricing;