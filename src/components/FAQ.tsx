import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './FAQ.module.css';

const FAQ: React.FC = () => {
  const { ref, controls } = useScrollAnimation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Does MedifyAI work with any pharmacy management system?',
      answer: 'Yes. The ingestion pipeline is PMS-agnostic with three connector modes: direct database read, cloud API, and watched folder auto-ingest. We have vertical adapters for Fred Dispense, Minfos, Z1, and others. If your PMS isn\'t listed, the CSV/Excel upload path works on day one.'
    },
    {
      question: 'Where is my data stored?',
      answer: 'On AWS-hosted plans, data is stored in an isolated DuckDB instance within your dedicated container. No data is shared between clients. On self-hosted plans, everything runs inside your own environment — nothing leaves your network.'
    },
    {
      question: 'Can I see the SQL behind every answer?',
      answer: 'Yes, always. This is non-negotiable by design. Every NL query answer surfaces the exact SQL that produced it, the data rows it returned, and the numbers passed to the AI for narration. Nothing is opaque.'
    },
    {
      question: 'What happens if the AI generates an incorrect SQL query?',
      answer: 'The multi-gate validation layer catches errors before execution. SQL safety, schema conformance, result bounds, and tenant scope are all checked. If any gate fails, the query is rejected and the reason is returned to the user.'
    },
    {
      question: 'Can I swap out the AI provider?',
      answer: 'Yes. The LLM abstraction factory lets you switch between Claude, OpenAI, or a local model (e.g. Ollama) by changing the LLM_PROVIDER environment variable. No code changes required.'
    },
    {
      question: 'How long does deployment take?',
      answer: 'AWS-hosted deployments are live within 24 hours. Self-hosted Docker deployments typically take one afternoon, including PMS connector configuration and initial data ingestion.'
    },
    {
      question: 'Is MedifyAI HIPAA / Privacy Act compliant?',
      answer: 'MedifyAI is designed with compliance in mind: data residency controls, immutable audit logs, role-based access, and configurable retention policies. We recommend engaging your compliance officer for a formal assessment against your jurisdiction\'s requirements.'
    },
    {
      question: 'What if I have more than one PMS across my store group?',
      answer: 'MedifyAI\'s canonical schema normalises data from multiple PMS sources into a single unified schema. You can run different connector types per store and query across them uniformly.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section className={styles.faq} ref={ref}>
      <motion.div
        className={styles.faq__container}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <motion.div className={styles.faq__header} variants={itemVariants}>
          <h2 className={styles.faq__heading}>Frequently asked questions</h2>
        </motion.div>

        <motion.div className={styles.faq__accordion} variants={containerVariants}>
          {faqs.map((faq, index) => (
            <motion.div key={index} className={styles.faqItem} variants={itemVariants}>
              <button
                className={styles.faqItem__header}
                onClick={() => toggleFAQ(index)}
              >
                <span className={styles.faqItem__question}>{faq.question}</span>
                <motion.div
                  className={styles.faqItem__icon}
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className={styles.faqItem__content}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className={styles.faqItem__answer}>
                      {faq.answer}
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

export default FAQ;