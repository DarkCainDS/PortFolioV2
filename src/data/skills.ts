// src/data/skills.ts
export interface SkillGroup {
  category: string;
  color: string;
  skills: { name: string; icon: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    color: 'var(--cyan)',
    skills: [
      { name: 'React', icon: '⚛️' },
      { name: 'React Native', icon: '📱' },
      { name: 'JavaScript', icon: '🟨' },
      { name: 'TypeScript', icon: '🔷' },
      { name: 'CSS', icon: '🎨' },
      { name: 'HTML', icon: '🌐' },
    ],
  },
  {
    category: 'Backend & DB',
    color: 'var(--purple)',
    skills: [
      { name: 'Node.js', icon: '🟢' },
      { name: 'Express', icon: '🚂' },
      { name: 'Docker', icon: '🐋' },
      { name: 'SQL', icon: '🗄️' },
      { name: 'MongoDB', icon: '🍃' },
      { name: 'Firebase', icon: '🔥' },
    ],
  },
  {
    category: 'Data Science & ML',
    color: 'var(--pink)',
    skills: [
      { name: 'Python', icon: '🐍' },
      { name: 'Pandas', icon: '🧮' },
      { name: 'Scikit-learn', icon: '📊' },
      { name: 'TensorFlow', icon: '🧠' },
      { name: 'PyTorch', icon: '🔦' },
      { name: 'AWS S3', icon: '☁️' },
    ],
  },
];

// Certificates data moved to src/data/certificates.ts

// (legacy stub — do not use)
export interface CertRow {
  direction: 'left' | 'right';
  speed: number;
  certs: { name: string; issuer: string; color: string }[];
}

export const certRows: CertRow[] = [
  {
    direction: 'left',
    speed: 35,
    certs: [
      { name: 'Master en TypeScript, JS Moderno, ES2022', issuer: 'Noble Work Foundation · 2022', color: 'var(--cyan)' },
      { name: 'Master en Frameworks JS: Angular, React, Vue', issuer: 'Noble Work Foundation · 2022', color: 'var(--purple)' },
      { name: 'Master en Lógica de Programación', issuer: 'Noble Work Foundation · 2022', color: 'var(--cyan)' },
      { name: 'Curso Básico de JavaScript', issuer: 'Platzi · 2022', color: 'var(--purple)' },
      { name: 'Curso Práctico de JavaScript', issuer: 'Platzi · 2022', color: 'var(--cyan)' },
      { name: 'Closures y Scope en JavaScript', issuer: 'Platzi · 2022', color: 'var(--purple)' },
      { name: 'Asincronismo con JavaScript', issuer: 'Platzi · 2022', color: 'var(--cyan)' },
      { name: 'Frontend Developer', issuer: 'Platzi · 2022', color: 'var(--purple)' },
      { name: 'Curso Práctico de Frontend Developer', issuer: 'Platzi · 2022', color: 'var(--cyan)' },
      { name: 'JavaScript Asincronismo', issuer: 'Platzi · Backend', color: 'var(--purple)' },
    ],
  },
  {
    direction: 'right',
    speed: 40,
    certs: [
      { name: 'Backend con Node.js: API REST con Express.js', issuer: 'Platzi · 2023', color: 'var(--pink)' },
      { name: 'Backend con Node.js: PostgreSQL', issuer: 'Platzi · 2023', color: 'var(--cyan)' },
      { name: 'Node.js: MongoDB y WebSockets', issuer: 'Platzi · 2023', color: 'var(--pink)' },
      { name: 'Curso Básico de MongoDB', issuer: 'Platzi · 2022', color: 'var(--cyan)' },
      { name: 'Bases de Datos con MySQL y MariaDB', issuer: 'Platzi · 2023', color: 'var(--pink)' },
      { name: 'Curso de Bases de Datos con SQL', issuer: 'Platzi · 2024', color: 'var(--cyan)' },
      { name: 'Curso Práctico de SQL', issuer: 'Platzi · 2024', color: 'var(--pink)' },
      { name: 'Curso de Base de Datos NoSQL', issuer: 'Platzi · 2024', color: 'var(--cyan)' },
      { name: 'Fundamentos de Bases de Datos', issuer: 'Platzi · 2022', color: 'var(--pink)' },
      { name: 'PHP: Arreglos, Funciones y Estructuras', issuer: 'Platzi · 2023', color: 'var(--cyan)' },
    ],
  },
  {
    direction: 'left',
    speed: 30,
    certs: [
      { name: 'Data Scientist con Python', issuer: 'Platzi · 2024', color: 'var(--cyan)' },
      { name: 'ML Profesional con scikit-learn', issuer: 'Platzi · 2024', color: 'var(--purple)' },
      { name: 'Redes Neuronales con TensorFlow', issuer: 'Platzi · 2023', color: 'var(--cyan)' },
      { name: 'Computer Vision con TensorFlow', issuer: 'Platzi · 2023', color: 'var(--purple)' },
      { name: 'Detección y Segmentación con TensorFlow', issuer: 'Platzi · 2023', color: 'var(--cyan)' },
      { name: 'Clustering con scikit-learn', issuer: 'Platzi · 2024', color: 'var(--purple)' },
      { name: 'Regresión Logística con scikit-learn', issuer: 'Platzi · 2024', color: 'var(--cyan)' },
      { name: 'Manipulación de Datos con Pandas', issuer: 'Platzi · 2024', color: 'var(--purple)' },
      { name: 'MLOPS: Despliegue de Modelos ML', issuer: 'Platzi · 2024', color: 'var(--cyan)' },
      { name: 'Visualización con Matplotlib y Seaborn', issuer: 'Platzi · 2024', color: 'var(--purple)' },
    ],
  },
  {
    direction: 'right',
    speed: 38,
    certs: [
      { name: 'Especialista en Ciberseguridad', issuer: 'Platzi · 2024', color: 'var(--purple)' },
      { name: 'Hacking Ético', issuer: 'Platzi · 2024', color: 'var(--pink)' },
      { name: 'Pentesting con Metasploit', issuer: 'Platzi · 2024', color: 'var(--purple)' },
      { name: 'Hacking: Escalada de Privilegios', issuer: 'Platzi · 2024', color: 'var(--pink)' },
      { name: 'OWASP Top 10: Riesgos en Aplicaciones', issuer: 'Platzi · 2024', color: 'var(--purple)' },
      { name: 'Hacking: Aplicaciones Web Server Side', issuer: 'Platzi · 2024', color: 'var(--pink)' },
      { name: 'Pentesting a Redes', issuer: 'Platzi · 2024', color: 'var(--purple)' },
      { name: 'Fundamentos de Criptografía', issuer: 'Platzi · 2024', color: 'var(--pink)' },
      { name: 'Escaneo Activo y Vulnerabilidades', issuer: 'Platzi · 2024', color: 'var(--purple)' },
      { name: 'Inteligencia para la Ciberseguridad', issuer: 'Platzi · 2023', color: 'var(--pink)' },
    ],
  },
  {
    direction: 'left',
    speed: 32,
    certs: [
      { name: 'Introducción a AWS: Cloud Computing', issuer: 'Platzi · 2024', color: 'var(--pink)' },
      { name: 'AWS: Cómputo, Almacenamiento y DB', issuer: 'Platzi · 2024', color: 'var(--cyan)' },
      { name: 'Bitcoin para Developers', issuer: 'Platzi · 2024', color: 'var(--pink)' },
      { name: 'Bitcoin Core y Script', issuer: 'Platzi · 2024', color: 'var(--cyan)' },
      { name: 'Lightning Network', issuer: 'Platzi · 2024', color: 'var(--pink)' },
      { name: 'Tokens en Ethereum: Fundamentos', issuer: 'Platzi · 2023', color: 'var(--cyan)' },
      { name: 'Introducción a DevOps', issuer: 'Platzi · 2023', color: 'var(--pink)' },
      { name: 'Profesional de Git y GitHub', issuer: 'Platzi · 2024', color: 'var(--cyan)' },
      { name: 'EF SET English C1 Advanced (68/100)', issuer: 'EF SET · 2023', color: 'var(--pink)' },
      { name: 'Excel Intermedio: Tableros y Fórmulas', issuer: 'Platzi · 2024', color: 'var(--cyan)' },
    ],
  },
];
