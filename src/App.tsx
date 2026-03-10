// src/App.tsx
import { useEffect, useRef } from 'react';
import './styles/globals.css';

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import Certificates from './components/Certificates/Certificates';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import ScrollRing from './components/ScrollRing/ScrollRing';

function App() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringPos = useRef({ x: 0, y: 0 });
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX - 6 + 'px';
        cursorRef.current.style.top = e.clientY - 6 + 'px';
      }
    };

    const animateRing = () => {
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = ringPos.current.x - 18 + 'px';
        ringRef.current.style.top = ringPos.current.y - 18 + 'px';
      }
      requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', moveCursor);
    const raf = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      cancelAnimationFrame(raf);
    };
  }, []);

  const expandCursor = () => {
    if (ringRef.current) {
      ringRef.current.style.width = '54px';
      ringRef.current.style.height = '54px';
      ringRef.current.style.borderColor = 'var(--purple)';
    }
  };
  const shrinkCursor = () => {
    if (ringRef.current) {
      ringRef.current.style.width = '36px';
      ringRef.current.style.height = '36px';
      ringRef.current.style.borderColor = 'var(--cyan)';
    }
  };

  return (
    <div onMouseEnter={shrinkCursor}>
      <div id="cursor" ref={cursorRef} />
      <div id="cursor-ring" ref={ringRef} />
      <ScrollRing />
      <Navbar onLinkHover={expandCursor} onLinkLeave={shrinkCursor} />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
