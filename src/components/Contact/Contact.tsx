// src/components/Contact/Contact.tsx
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import styles from './Contact.module.css';

const contactLinks = [
  { icon: '✉️', label: 'diego.romero.s@hotmail.com', href: 'mailto:diego.romero.s@hotmail.com' },
  { icon: '💼', label: 'linkedin.com/in/diego-romero-175b121ba', href: 'https://linkedin.com/in/diego-romero-175b121ba' },
  { icon: '🐙', label: 'github.com/DarkCainDS', href: 'https://github.com/DarkCainDS' },
  { icon: '📱', label: '+56 9 3051 6090', href: 'tel:+56930516090' },
];

type Status = 'idle' | 'sending' | 'success' | 'error';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus('sending');
    try {
      await emailjs.sendForm(
        'service_qxg3yy1',
        'template_rzmhder',
        formRef.current,
        '1OqIpGj6L12uo-LXE'
      );
      setStatus('success');
      formRef.current.reset();
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-tag">// 04 — contact</div>
        <h2 className="section-title">
          Get in <span className="accent">Touch</span>
        </h2>
        <div className="divider" />
      </motion.div>

      <div className={styles.wrapper}>
        {/* Info */}
        <motion.div
          className={styles.info}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className={styles.intro}>
            ¿Tenés un proyecto en mente o querés trabajar juntos?<br />
            Escribime, siempre estoy abierto a nuevas oportunidades.
          </p>
          {contactLinks.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className={styles.contactLine}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              whileHover={{ x: 6 }}
            >
              <span className={styles.contactIcon}>{l.icon}</span>
              {l.label}
            </motion.a>
          ))}
        </motion.div>

        {/* Form */}
        <motion.div
          className={styles.formWrap}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label>Name</label>
              <input type="text" name="name" placeholder="John Doe" required />
            </div>
            <div className={styles.field}>
              <label>Email</label>
              <input type="email" name="email" placeholder="john@example.com" required />
            </div>
            <div className={styles.field}>
              <label>Message</label>
              <textarea name="message" rows={4} placeholder="Tu mensaje acá..." required />
            </div>

            <motion.button
              type="submit"
              className={`${styles.sendBtn} ${status === 'success' ? styles.success : ''} ${status === 'error' ? styles.error : ''}`}
              whileHover={status === 'idle' ? { scale: 1.02, boxShadow: '0 8px 30px rgba(0,245,212,0.25)' } : {}}
              whileTap={status === 'idle' ? { scale: 0.98 } : {}}
              disabled={status === 'sending'}
            >
              {status === 'idle' && 'Send Message →'}
              {status === 'sending' && 'Sending...'}
              {status === 'success' && '✅ Sent!'}
              {status === 'error' && '❌ Error — Try again'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
