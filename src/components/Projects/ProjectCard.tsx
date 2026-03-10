// src/components/Projects/ProjectCard.tsx

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import type { Project } from "../../data/projects";
import styles from "./Projects.module.css";

interface Props {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: Props) => {
  const [flipped, setFlipped] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setFlipped(true);
  };

  const handleLeave = () => {
    leaveTimer.current = setTimeout(() => setFlipped(false), 200);
  };

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div
        className={styles.cardInner}
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        {/* FRONT */}
        <div className={styles.front}>
          <div className={styles.frontBg}>
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className={styles.bgImg}
              />
            ) : (
              <span className={styles.emoji}>{project.emoji}</span>
            )}
          </div>

          <div className={styles.frontContent}>
            <span className={styles.techTag}>{project.tech}</span>
            <div className={styles.cardTitle}>{project.title}</div>
            <div className={styles.shortDesc}>{project.shortDesc}</div>
          </div>
        </div>

        {/* BACK */}
        <div className={styles.back}>
          <div className={styles.backTitle}>{project.title}</div>

          <p className={styles.backDesc}>{project.desc}</p>

          <div className={styles.cardLinks}>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.cardLink} ${styles.github}`}
              >
                ↗ GitHub
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.cardLink} ${styles.live}`}
              >
                Live →
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;