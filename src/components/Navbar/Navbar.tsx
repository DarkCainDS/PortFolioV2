// src/components/Navbar/Navbar.tsx
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Navbar.module.css';

const links = ['home', 'projects', 'skills', 'certs', 'contact'];

interface NavbarProps {
  onLinkHover: () => void;
  onLinkLeave: () => void;
}

const Navbar = ({ onLinkHover, onLinkLeave }: NavbarProps) => {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const offsets = links.map(id => {
        const el = document.getElementById(id === 'home' ? 'hero' : id);
        return { id, top: el?.getBoundingClientRect().top ?? Infinity };
      });
      const current = offsets.filter(o => o.top <= 80).at(-1);
      if (current) setActive(current.id);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id === 'home' ? 'hero' : id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      className={styles.nav}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <span className={styles.logo}>
        DarkCain<span className={styles.dot}>.</span>
      </span>
      <div className={styles.links}>
        {links.map(link => (
          <button
            key={link}
            className={`${styles.link} ${active === link ? styles.active : ''}`}
            onClick={() => scrollTo(link)}
            onMouseEnter={onLinkHover}
            onMouseLeave={onLinkLeave}
          >
            {link.charAt(0).toUpperCase() + link.slice(1)}
          </button>
        ))}
      </div>
    </motion.nav>
  );
};

export default Navbar;
