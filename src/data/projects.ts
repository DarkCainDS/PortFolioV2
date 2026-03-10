// src/data/projects.ts
export interface Project {
  id: number;
  title: string;
  shortDesc: string;
  desc: string;
  tech: string;
  image: string;
  github: string;
  live?: string;
  emoji: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'ChefSkills',
    shortDesc: 'Cooking education app · hover to flip',
    desc: 'App de cocina con clases interactivas, recetas personalizadas, login Google, Redux, suscripciones y pasarela de pagos.',
    tech: 'React Native · Firebase · AWS',
    image: 'ChefSkillsApp.png',
    github: 'https://chefskills-67c0d.web.app/',
    live: 'https://play.google.com/store/apps/details?id=com.darkcainds.chefskills',
    emoji: '🍳',
  },
  {
    id: 2,
    title: 'Deep Learning Lab',
    shortDesc: 'ML notebooks · Google Colab',
    desc: 'Notebooks con clasificación binaria/múltiple, detección de objetos, NLP con NLTK, y visualización de métricas con TensorFlow y PyTorch.',
    tech: 'Python · TensorFlow · PyTorch',
    image: 'DeepLearningLab.png',
    github: 'https://github.com/DarkCainDS/Collab-Script-in-order',
    emoji: '🧠',
  },
  {
    id: 3,
    title: 'Image Transformer',
    shortDesc: 'Web app de procesamiento de imágenes',
    desc: 'Herramienta web para transformar imágenes y asistir en entrenamiento de modelos de ML. Filtros, contraste, rotación y más.',
    tech: 'React · CSS · JavaScript',
    image: 'Image_Transformer.png',
    github: 'https://github.com/DarkCainDS/imageTransformer',
    live: 'https://image-transformer-a72b4.web.app/',
    emoji: '🖼️',
  },
  {
    id: 4,
    title: 'PSX Intro Showcase',
    shortDesc: 'PlayStation intro recreada en CSS puro',
    desc: 'Recreación exacta de la intro de PlayStation 1 usando solo CSS y animaciones web. Un flex creativo.',
    tech: 'CSS · Animation · Web',
    image: 'PSX_intro.png',
    github: 'https://github.com/DarkCainDS/Ps1-CSS',
    live: 'https://psx-intro.web.app/',
    emoji: '🎮',
  },
  {
    id: 5,
    title: 'Poke-API',
    shortDesc: 'Pokédex interactiva con datos en tiempo real',
    desc: 'Pokédex clásica consumiendo la PokeAPI. Búsqueda, stats, tipos y datos completos de cada Pokémon.',
    tech: 'React · PokeAPI · JavaScript',
    image: 'Poke-Api.png',
    github: 'https://github.com/DarkCainDS/Poke-project',
    live: 'https://poke-project-826c0.web.app/',
    emoji: '⚡',
  },
  {
    id: 6,
    title: 'Weather Web',
    shortDesc: 'App del clima en tiempo real',
    desc: 'Aplicación del clima con búsqueda por ciudad, temperatura, humedad y condiciones actuales en tiempo real.',
    tech: 'React · Weather API',
    image: 'Weather.jpg',
    github: 'https://github.com/DarkCainDS/Weather-web',
    live: 'https://weather-by-diegoromero.web.app/home',
    emoji: '🌦️',
  },
  {
    id: 7,
    title: 'Web Quiz',
    shortDesc: 'Quiz interactivo de programación',
    desc: 'Quiz para programadores con preguntas sobre desarrollo web, JS, CSS y más. Puntuación y feedback en tiempo real.',
    tech: 'React · JavaScript',
    image: 'Quiz-Web.gif',
    github: 'https://github.com/DarkCainDS/Web-Quiz',
    live: 'https://webquiz-by-darkcainds.web.app/',
    emoji: '❓',
  },
  {
    id: 8,
    title: 'To-Do List',
    shortDesc: 'Gestor de tareas simple y eficiente',
    desc: 'Aplicación de gestión de tareas con agregar, completar y eliminar. Interfaz limpia con estado local en React.',
    tech: 'React · Local State',
    image: 'To-do-list.png',
    github: 'https://github.com/DarkCainDS/project-To-do-list',
    live: 'https://to-do-list-by-diegoromero.web.app/',
    emoji: '✅',
  },
  {
    id: 9,
    title: 'Countdown Timer',
    shortDesc: 'Mi primer proyecto web',
    desc: 'Primer proyecto web. Cuenta regresiva animada con HTML, CSS y JavaScript puro. El inicio de todo 🚀',
    tech: 'HTML · CSS · JavaScript',
    image: 'Countdown Timer.png',
    github: 'https://github.com/DarkCainDS/project-CountdownV2',
    live: 'https://countdown-by-diegoromero.web.app/',
    emoji: '⏱️',
  },
];
