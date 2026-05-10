import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './TrustBar.module.css';

type Metric = {
  value: string;
  label: string;
  target: number;
  format: (n: number) => string;
};

const TrustBar: React.FC = () => {
  const { ref, controls, inView } = useScrollAnimation();
  const [counts, setCounts] = useState<{ [key: string]: string }>({
    skus: '0',
    months: '0',
    days: '0',
    percent: '0%',
  });

  useEffect(() => {
    const animateCount = (
      start: number,
      end: number,
      duration: number,
      onValue: (value: number) => void,
    ) => {
      const startTime = performance.now();
      const animate = () => {
        const elapsed = performance.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(start + (end - start) * progress);
        onValue(current);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    };

    if (inView) {
      animateCount(0, 7586, 2000, (value) =>
        setCounts((prev) => ({ ...prev, skus: value.toLocaleString() })),
      );
      animateCount(0, 13, 1500, (value) => setCounts((prev) => ({ ...prev, months: String(value) })));
      animateCount(0, 18, 1500, (value) => setCounts((prev) => ({ ...prev, days: String(value) })));
      animateCount(0, 100, 1500, (value) => setCounts((prev) => ({ ...prev, percent: `${value}%` })));
    }
  }, [inView]);

  const logos = [
    { name: 'Chemist Warehouse', mark: '◼' },
    { name: 'Priceline Pharmacy', mark: '◆' },
    { name: 'TerryWhite Chemmart', mark: '●' },
    { name: 'Amcal+', mark: '▲' },
    { name: 'Guardian Pharmacy', mark: '■' },
  ];

  const metrics: Metric[] = [
    {
      value: `${counts.skus} SKUs`,
      label: 'Indexed on day one',
      target: 7586,
      format: (n) => `${n.toLocaleString()} SKUs`,
    },
    { value: `${counts.months} months`, label: 'Sales data depth', target: 13, format: (n) => `${n} months` },
    { value: `${counts.days} days`, label: 'Average deployment', target: 18, format: (n) => `${n} days` },
    { value: counts.percent, label: 'Auditable outputs', target: 100, format: (n) => `${n}%` },
  ];

  return (
    <section className={styles['trust-bar']} ref={ref}>
      <motion.div
        className={styles['trust-bar__content']}
        initial="hidden"
        animate={controls}
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
        }}
      >
        <div className={styles['trust-bar__logos']}>
          <div className={styles['trust-bar__logos-label']}>
            Used by pharmacy groups managing 5–80 stores
          </div>
          <div className={styles['trust-bar__logos-row']} aria-label="Customer logos">
            <div className={styles['trust-bar__logos-track']}>
              {logos.map((logo) => (
                <div key={logo.name} className={styles['trust-bar__logo']}>
                  <span className={styles['trust-bar__logo-mark']} aria-hidden="true">
                    {logo.mark}
                  </span>
                  {logo.name}
                </div>
              ))}
              {logos.map((logo) => (
                <div key={`duplicate-${logo.name}`} className={styles['trust-bar__logo']}>
                  <span className={styles['trust-bar__logo-mark']} aria-hidden="true">
                    {logo.mark}
                  </span>
                  {logo.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles['trust-bar__metrics']}>
          {metrics.map((metric) => (
            <div key={metric.label} className={styles.metric}>
              <div className={styles['metric__number']}>{metric.value}</div>
              <div className={styles['metric__label']}>{metric.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default TrustBar;