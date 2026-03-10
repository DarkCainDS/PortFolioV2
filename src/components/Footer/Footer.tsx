// src/components/Footer/Footer.tsx
import styles from './Footer.module.css';

const Footer = () => (
  <footer className={styles.footer}>
    <div>
      <div className={styles.logo}>
        DarkCain<span className={styles.dot}>.</span>
      </div>
      <div className={styles.sub}>Diego Andrés Romero Sánchez</div>
    </div>

    <div className={styles.links}>
      {['hero','projects','skills','certs','contact'].map(id => (
        <button
          key={id}
          className={styles.link}
          onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
        >
          {id.charAt(0).toUpperCase() + id.slice(1)}
        </button>
      ))}
      <a href="https://github.com/DarkCainDS" target="_blank" rel="noreferrer" className={styles.link}>
        GitHub ↗
      </a>
      <a href="https://linkedin.com/in/diego-romero-175b121ba" target="_blank" rel="noreferrer" className={styles.link}>
        LinkedIn ↗
      </a>
    </div>

    <div className={styles.copy}>© 2025 Diego Romero · Built with ❤️ & IA</div>
  </footer>
);

export default Footer;
