import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './Modules.module.css';

const Modules: React.FC = () => {
  const { ref, controls } = useScrollAnimation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const modules = [
    {
      number: 1,
      name: 'Data Ingestion',
      shortDesc: 'Excel/CSV upload, quality rules, schema normalisation, PMS-agnostic connector',
      fullDesc: 'Handles multiple data sources with automatic schema detection and validation. Supports Excel, CSV, and direct PMS connections with built-in data quality checks and normalization pipelines.',
      bullets: [
        'Multi-format support (Excel, CSV, JSON)',
        'Automatic schema inference and validation',
        'Data quality rules and cleansing',
        'PMS-agnostic connection adapters'
      ]
    },
    {
      number: 2,
      name: 'Core Analytics API',
      shortDesc: '8 pre-built endpoints: departments, trends, dead stock, suppliers, seasonality',
      fullDesc: 'RESTful API providing instant access to key pharmacy metrics with optimized queries and caching for real-time dashboard performance.',
      bullets: [
        'Department-wise margin analysis',
        'Supplier performance tracking',
        'Seasonal trend identification',
        'Dead stock identification algorithms'
      ]
    },
    {
      number: 3,
      name: 'NL Query Engine',
      shortDesc: 'Plain English to SQL via Claude API with validated query pair library',
      fullDesc: 'Converts natural language questions into optimized SQL queries using AI, with a curated library of validated question-SQL pairs for accuracy.',
      bullets: [
        'Claude API integration for intent parsing',
        'Fuzzy matching for department names',
        'Query validation and optimization',
        'Auditable query generation'
      ]
    },
    {
      number: 4,
      name: 'Automated Insights',
      shortDesc: 'Scheduled: dead stock alerts, margin flags, slow movers, weekly digest',
      fullDesc: 'Automated reporting system that generates and delivers key insights on schedule, reducing manual analysis workload.',
      bullets: [
        'Configurable alert thresholds',
        'Automated email/SMS notifications',
        'Weekly performance digests',
        'Custom insight scheduling'
      ]
    },
    {
      number: 5,
      name: 'Governance Layer',
      shortDesc: 'JWT auth, RBAC, multi-store isolation, immutable audit log',
      fullDesc: 'Comprehensive security and compliance framework ensuring data access is controlled and all actions are fully auditable.',
      bullets: [
        'Role-based access control (RBAC)',
        'JWT token authentication',
        'Multi-tenant data isolation',
        'Immutable audit trail logging'
      ]
    },
    {
      number: 6,
      name: 'React Dashboard',
      shortDesc: '6 views: NL query interface, insight cards, analytics charts, audit trail',
      fullDesc: 'Modern web interface providing intuitive access to all MedifyAI capabilities with real-time data visualization.',
      bullets: [
        'Natural language query interface',
        'Interactive data visualization',
        'Real-time analytics dashboard',
        'Comprehensive audit trail viewer'
      ]
    },
    {
      number: 7,
      name: 'Infrastructure',
      shortDesc: 'Docker Compose, TLS, /health endpoint, schema migration, nightly backups',
      fullDesc: 'Production-ready infrastructure with containerization, security, monitoring, and automated maintenance capabilities.',
      bullets: [
        'Docker containerization',
        'Automated SSL/TLS termination',
        'Health check endpoints',
        'Automated backup and recovery'
      ]
    },
    {
      number: 8,
      name: 'Data Connectors',
      shortDesc: '3 ingestion modes: direct DB read, cloud API, watched folder auto-ingest',
      fullDesc: 'Flexible data ingestion supporting multiple connection methods for seamless integration with existing pharmacy systems.',
      bullets: [
        'Direct database connections',
        'REST API integrations',
        'File system monitoring',
        'Real-time data synchronization'
      ]
    },
    {
      number: 9,
      name: 'Predictive Engine',
      shortDesc: '6 local models: demand forecasting, reorder calculation, margin analysis',
      fullDesc: 'Local statistical models providing predictive analytics without external dependencies or data transmission.',
      bullets: [
        'Demand forecasting algorithms',
        'Automatic reorder point calculation',
        'Margin trend prediction',
        'Seasonal adjustment models'
      ]
    },
    {
      number: 10,
      name: 'Trust + Validation',
      shortDesc: 'Multi-gate validation, result bounds checking, human feedback loop',
      fullDesc: 'Multi-layered validation system ensuring all AI-generated insights meet quality and safety standards.',
      bullets: [
        'SQL injection prevention',
        'Result bounds validation',
        'Schema conformance checking',
        'Human-in-the-loop feedback'
      ]
    },
    {
      number: 11,
      name: 'LLM Abstraction',
      shortDesc: 'Provider-agnostic factory pattern, switchable via environment variable',
      fullDesc: 'Flexible AI provider architecture allowing seamless switching between different LLM services based on requirements.',
      bullets: [
        'Multiple LLM provider support',
        'Environment-based configuration',
        'Unified API interface',
        'Cost optimization routing'
      ]
    },
    {
      number: 12,
      name: 'Platform Architecture',
      shortDesc: 'Multi-agent orchestration roadmap, vertical adapter specification',
      fullDesc: 'Scalable architecture supporting complex multi-agent workflows and specialized pharmacy system integrations.',
      bullets: [
        'Multi-agent orchestration',
        'Vertical adapter framework',
        'Scalable microservices design',
        'Event-driven architecture'
      ]
    },
    {
      number: 13,
      name: 'Operational Policies',
      shortDesc: 'Data retention, privacy compliance, concurrent query management, SLA framing',
      fullDesc: 'Operational framework ensuring reliable, compliant, and performant system operation at scale.',
      bullets: [
        'Data retention policies',
        'Privacy regulation compliance',
        'Query performance management',
        'Service level agreements'
      ]
    }
  ];

  const toggleModule = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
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

  return (
    <section id="modules" className={styles.modules} ref={ref}>
      <motion.div
        className={styles['modules__container']}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <motion.div className={styles['modules__header']} variants={itemVariants}>
          <h2 className={styles['modules__heading']}>13 modules. One governed platform.</h2>
          <p className={styles['modules__subheading']}>
            Sequenced to ensure data integrity before intelligence, and governance before interface.
          </p>
        </motion.div>

        <motion.div className={styles['modules__accordion']} variants={containerVariants}>
          {modules.map((module, index) => (
            <motion.div key={index} className={styles['module-item']} variants={itemVariants}>
              <button
                className={styles['module-item__header']}
                onClick={() => toggleModule(index)}
              >
                <div className={styles['module-item__left']}>
                  <span className={styles['module-item__number']}>{module.number}</span>
                  <span className={styles['module-item__name']}>{module.name}</span>
                </div>
                <div className={styles['module-item__right']}>
                  <span className={styles['module-item__short-desc']}>{module.shortDesc}</span>
                  <motion.div
                    className={styles['module-item__chevron']}
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.div>
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className={styles['module-item__content']}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className={styles['module-item__full-desc']}>
                      <p>{module.fullDesc}</p>
                      <ul>
                        {module.bullets.map((bullet, bulletIndex) => (
                          <li key={bulletIndex}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Modules;