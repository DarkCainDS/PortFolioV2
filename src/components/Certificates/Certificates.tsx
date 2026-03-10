// src/components/Certificates/Certificates.tsx
import { motion } from 'framer-motion';
import { certRows } from '../../data/certificates';
import styles from './Certificates.module.css';

const Certificates = () => (
  <section id="certs" className={styles.section}>
    <motion.div
      className={styles.header}
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="section-tag">// 03 — credentials</div>
      <h2 className="section-title">
        Certifi<span className="accent">cates</span>
      </h2>
      <div className="divider" />
    </motion.div>

    <div className={styles.rows}>
      {certRows.map((row, ri) => (
        <div key={ri} className={styles.row}>
          <div
            className={`${styles.track} ${row.direction === 'left' ? styles.trackLeft : styles.trackRight}`}
            style={{ animationDuration: `${row.speed}s` }}
          >
            {/* Render twice for seamless loop */}
            {[...row.certs, ...row.certs].map((cert, ci) => (
              <div key={ci} className={styles.cert}>
                <div
                  className={styles.dot}
                  style={{ background: cert.color }}
                />
                <div className={styles.certText}>
                  {cert.name}
                  <span>{cert.issuer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>

    <div className={styles.arrowWrap}>
      <div
        className={styles.arrow}
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
      >
        ↓
      </div>
    </div>
  </section>
);

export default Certificates;
