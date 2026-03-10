// src/components/ScrollRing/ScrollRing.tsx
import { useState } from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

const CIRCUMFERENCE = 125.6;

const ScrollRing = () => {
  const progress = useScrollProgress();
  const offset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;
  const [hovered, setHovered] = useState(false);

  return (
    <div
      id="scroll-ring"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg width="44" height="44" viewBox="0 0 44 44">
        <circle className="track" cx="22" cy="22" r="20" />
        <circle
          className="progress"
          cx="22" cy="22" r="20"
          style={{
            strokeDashoffset: offset,
            stroke: hovered ? 'var(--purple)' : 'var(--cyan)',
          }}
        />
      </svg>
      <span id="scroll-pct" style={{ opacity: hovered ? 1 : 0 }}>
        {progress}%
      </span>
    </div>
  );
};

export default ScrollRing;
