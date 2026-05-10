import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import styles from './TechStack.module.css';

const TechStack: React.FC = () => {
  const { ref, controls } = useScrollAnimation();

  const stackLayers = [
    { name: 'React + Recharts', tech: 'Presentation layer' },
    { name: 'FastAPI (Python 3.11)', tech: 'API + governance layer' },
    { name: 'Claude API + LangGraph', tech: 'Intelligence + orchestration layer' },
    { name: 'ChromaDB', tech: 'Vector schema store' },
    { name: 'DuckDB (embedded OLAP)', tech: 'Analytics + fuzzy match engine' },
    { name: 'Docker Compose', tech: 'Container runtime' }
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className={styles['tech-stack']} ref={ref}>
      <motion.div
        className={styles['tech-stack__container']}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <motion.div className={styles['tech-stack__header']} variants={itemVariants}>
          <h2 className={styles['tech-stack__heading']}>Built on proven open infrastructure</h2>
        </motion.div>

        <div className={styles['tech-stack__content']}>
          <motion.div className={styles['tech-stack__diagram']} variants={itemVariants}>
            {stackLayers.map((layer, index) => (
              <motion.div
                key={index}
                className={styles['stack-layer']}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.4, delay: index * 0.1 }
                  }
                }}
              >
                <div className={styles['stack-layer__name']}>{layer.name}</div>
                <div className={styles['stack-layer__tech']}>{layer.tech}</div>
              </motion.div>
            ))}
            <div className={styles['stack-connector']}></div>
          </motion.div>

          <motion.div className={styles['tech-stack__prose']} variants={itemVariants}>
            <div className={styles['tech-choice']}>
              <h3>FastAPI: The right API framework for data applications</h3>
              <p>
                FastAPI provides automatic API documentation, type validation, and async support
                out of the box. Its Pydantic integration ensures data validation at the API boundary,
                critical for handling pharmacy data safely.
              </p>
            </div>

            <div className={styles['tech-choice']}>
              <h3>DuckDB: Embedded analytics that scales</h3>
              <p>
                DuckDB is the right choice for embedded columnar analytics at this scale; Postgres
                would be over-engineered for a single-tenant embedded store, and SQLite lacks the
                columnar performance for 13-month aggregations across 7,586 SKUs.
              </p>
            </div>

            <div className={styles['tech-choice']}>
              <h3>ChromaDB: Zero-infrastructure vector storage</h3>
              <p>
                ChromaDB was chosen over Pinecone and Weaviate for its zero-infrastructure embedded
                mode, which is essential for the self-hosted data-sovereign deployment model.
              </p>
            </div>

            <div className={styles['tech-choice']}>
              <h3>LangGraph: Explicit state machines for AI workflows</h3>
              <p>
                LangGraph (over vanilla LangChain) is preferred for the multi-agent orchestration
                roadmap in module 12 — it provides explicit state machines for agent flows, which
                aligns with the governed, traceable architecture philosophy.
              </p>
            </div>

            <div className={styles['tech-choice']}>
              <h3>Langfuse: Production AI observability</h3>
              <p>
                Langfuse is included for LLM observability — prompt versioning, token tracking,
                latency monitoring, and evaluation scoring — all essential for production AI governance.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default TechStack;