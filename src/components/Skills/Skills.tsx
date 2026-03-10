// src/components/Skills/Skills.tsx
import { motion } from 'framer-motion';
import { skillGroups } from '../../data/skills';
import styles from './Skills.module.css';

const Skills = () => (
  <section id="skills" className={styles.section}>
    <motion.div
      className={styles.header}
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="section-tag">// 02 — stack</div>
      <h2 className="section-title">
        Tech <span className="accent">Skills</span>
      </h2>
      <div className="divider" />
    </motion.div>

    <div className={styles.groups}>
      {skillGroups.map((group, gi) => (
        <motion.div
          key={group.category}
          className={styles.group}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: gi * 0.15 }}
        >
          <div className={styles.groupLabel} style={{ color: group.color }}>
            {group.category}
          </div>
          <div className={styles.pills}>
            {group.skills.map((skill, si) => (
              <motion.div
                key={skill.name}
                className={styles.pill}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: gi * 0.1 + si * 0.05 }}
                whileHover={{ y: -4, borderColor: 'var(--cyan)' }}
              >
                <span className={styles.pillIcon}>{skill.icon}</span>
                <span className={styles.pillName}>{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>

    <div className={styles.arrowWrap}>
      <div
        className={styles.arrow}
        onClick={() => document.getElementById('certs')?.scrollIntoView({ behavior: 'smooth' })}
      >
        ↓
      </div>
    </div>
  </section>
);

export default Skills;
