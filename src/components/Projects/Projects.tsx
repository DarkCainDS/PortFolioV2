// src/components/Projects/Projects.tsx
import { motion } from 'framer-motion';
import { projects } from '../../data/projects';
import ProjectCard from './ProjectCard';
import styles from './Projects.module.css';

const Projects = () => (
  <section id="projects" className={styles.section}>
    <motion.div
      className={styles.header}
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="section-tag">// 01 — work</div>
      <h2 className="section-title">
        Selected <span className="accent">Projects</span>
      </h2>
      <div className="divider" />
    </motion.div>

    <div className={styles.grid}>
      {projects.map((p, i) => (
        <ProjectCard key={p.id} project={p} index={i} />
      ))}
    </div>

    <div className={styles.arrowWrap}>
      <div
        className={styles.arrow}
        onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}
      >
        ↓
      </div>
    </div>
  </section>
);

export default Projects;
