// src/components/Hero/Hero.tsx
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const Hero = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Stagger container
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.12, delayChildren: 0.3 },
    },
  };

  // Each child slides up + fades in
  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  // Name letters animate individually
  const letterVariant = {
    hidden: { opacity: 0, y: 60, rotateX: -40 },
    show: (i: number) => ({
      opacity: 1, y: 0, rotateX: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.4 + i * 0.06 },
    }),
  };

  const stats = [
    { num: '9+', label: 'Projects' },
    { num: '80+', label: 'Certificates' },
    { num: '3', label: 'Stacks' },
  ];

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.bg} />
      <div className={styles.grid} />

      <motion.div
        className={styles.content}
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Tag */}
        <motion.span className={styles.tag} variants={item}>
          Available for work · Chile 🇨🇱
        </motion.span>

        {/* Name with per-letter animation */}
        <h1 className={styles.name}>
          <span className={styles.line1}>
            {'Diego'.split('').map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariant}
                initial="hidden"
                animate="show"
                style={{ display: 'inline-block' }}
              >
                {char}
              </motion.span>
            ))}
          </span>
          <span className={styles.line2}>
            {'Romero'.split('').map((char, i) => (
              <motion.span
                key={i}
                custom={i + 5}
                variants={letterVariant}
                initial="hidden"
                animate="show"
                style={{ display: 'inline-block' }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Subtitle */}
        <motion.p className={styles.subtitle} variants={item}>
          <span>Full Stack Developer</span> & <span>Data Scientist</span>
          <br />
          Building apps with React Native, Firebase, Python & ML.
          <br />
          From interfaces to neural networks.
        </motion.p>

        {/* Buttons */}
        <motion.div className={styles.btns} variants={item}>
          <button className={styles.btnPrimary} onClick={() => scrollTo('projects')}>
            View Projects
          </button>
          <button className={styles.btnOutline} onClick={() => scrollTo('contact')}>
            Get in touch
          </button>
          <a
            href="https://github.com/DarkCainDS"
            target="_blank"
            rel="noreferrer"
            className={styles.btnOutline}
          >
            GitHub ↗
          </a>
        </motion.div>
      </motion.div>

      {/* Profile photo */}
      <motion.div
        className={styles.photoWrap}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.photoRing} />
        <img
          src="src\assets\FotoPresentacion.jpeg"
          alt="Diego Romero"
          className={styles.photo}
        />
      </motion.div>

      {/* Stats */}
      <div className={styles.stats}>
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className={styles.stat}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.15, duration: 0.6 }}
          >
            <div className={styles.statNum}>{s.num}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Scroll arrow */}
      <motion.div
        className={styles.arrow}
        onClick={() => scrollTo('projects')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        ↓
      </motion.div>
    </section>
  );
};

export default Hero;
