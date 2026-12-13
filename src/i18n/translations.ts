export type Lang = 'es' | 'en';

export const translations = {
  es: {
    meta: {
      title: 'Daniel Ramos Montoya | Desarrollador Web Full-Stack',
      description:
        'Portafolio de Daniel Ramos Montoya, Desarrollador Web Full-Stack (Angular, Vue.js, Laravel, Firebase) y Técnico en Telecomunicaciones con nivel C1 de inglés.',
      locale: 'es_ES',
    },
    nav: {
      links: [
        { name: 'Inicio', href: '#inicio' },
        { name: 'Sobre mí', href: '#sobre-mi' },
        { name: 'Experiencia', href: '#experiencia' },
        { name: 'Qué Aporto', href: '#aporto' },
        { name: 'Stack Tecnológico', href: '#tecnologias' },
        { name: 'Proyectos', href: '#proyectos' },
        { name: 'Contacto', href: '#contacto' },
      ],
      cta: 'Hablemos',
      themeAria: 'Cambiar tema',
      langSwitchAria: 'Switch to English',
      menuAria: 'Abrir menú de navegación',
    },
    hero: {
      badge: 'Disponible · Jornada completa',
      greeting: 'Hola, soy',
      subtitlePrefix: 'Desarrollador Web Full-Stack titulado en',
      subtitleDeg1: 'Desarrollo de Aplicaciones Web (DAW)',
      subtitleAnd: 'y',
      subtitleDeg2: 'Sistemas de Telecomunicaciones e Informáticos',
      subtitleSuffix:
        '. Experiencia práctica con Angular, Firebase, Laravel y Vue.js, formación en Cloud (Azure) y Big Data, e inglés C1.',
      ctaTrajectory: 'Ver mi trayectoria',
      ctaCv: 'Descargar CV',
      photoAlt: 'Foto de perfil de Daniel Ramos Montoya',
    },
    about: {
      titleStart: 'Sobre',
      titleAccent: 'mí',
      p1: '¡Hola! Soy Daniel, un profesional residente en Santa Lucía de Tirajana, Gran Canaria. Me considero una persona responsable, comprometida y con una gran capacidad de aprendizaje rápido y autoaprendizaje.',
      p2: 'Tengo facilidad de adaptación a nuevas tecnologías y disfruto trabajando en equipo. Mi objetivo es seguir creciendo profesionalmente, aplicando mi capacidad para priorizar tareas y adaptarme ante diversas circunstancias en el trabajo.',
      languagesLabel: 'Idiomas:',
      languagesValue: 'Español (Nativo) | Inglés (Nivel C1 - Competente)',
      stat1Number: 'C1',
      stat1Label: 'Nivel de Inglés',
      stat2Number: '2',
      stat2Label: 'Ciclos Superiores (DAW + Telecom)',
    },
    experience: {
      expTitleStart: 'Mi',
      expTitleAccent: 'Experiencia',
      eduTitleStart: 'Mi',
      eduTitleAccent: 'Formación',
      experiences: [
        {
          title: 'Desarrollador web',
          company: 'XESTAC SOLUTIONS SL – Las Palmas',
          date: '12/05/2025 – 13/06/2025 | 12/01/2026 – 17/04/2026',
          description:
            'Prácticas formativas participando en el desarrollo, mantenimiento y mejora de aplicaciones web con Angular y Firebase (componentes reactivos, integración de servicios, registros y auditorías).',
        },
        {
          title: 'Técnico de telecomunicación',
          company: 'AEROLASER SYSTEM, S.L. – Las Palmas',
          date: '01/06/2023 – 11/08/2023',
          description:
            'Mantenimiento de equipos, creación de materiales (cables, conectores, etc.), operador de cámara en vuelo y tareas generales de oficina.',
        },
      ],
      education: [
        {
          title: 'Ciclo Superior de Desarrollo de Aplicaciones Multiplataforma (DAM)',
          company: 'CIFP Villa de Agüimes',
          date: '11/09/2026 – Actual',
          description:
            'Desarrollo de aplicaciones multiplataforma, programación orientada a objetos (C#, Python) y acceso a datos.',
        },
        {
          title: 'Ciclo Superior de Desarrollo Web',
          company: 'CIFP Villa de Agüimes',
          date: '11/09/2024 – 06/2026',
          description:
            'Tecnologías de la información y la comunicación (TIC): Desarrollo y análisis de software y aplicaciones.',
        },
        {
          title: 'Administración de Sistemas Cloud Microsoft',
          company: 'Escuela General de Azafatas/os de Las Palmas',
          date: '03/06/2024 – 20/08/2024',
          description: 'Especialización en entornos Cloud de Microsoft.',
        },
        {
          title: 'Especialista en Big Data',
          company: 'Escuela General de Azafatas/os de Las Palmas',
          date: '27/03/2024 – 29/05/2024',
          description:
            'Formación especializada en gestión y análisis de grandes volúmenes de datos.',
        },
        {
          title: 'Ciclo Superior de Sistemas de Telecomunicaciones e Informáticos',
          company: 'IES Profesor Antonio Cabrera Perez',
          date: '2022 - 2024',
          description: 'Formación superior en sistemas de telecomunicaciones.',
        },
      ],
    },
    development: {
      titleStart: 'Qué',
      titleAccent: 'Aporto',
      titleEnd: 'a la Empresa',
      items: [
        {
          title: 'Desarrollo Full-Stack',
          description:
            'Construcción de interfaces reactivas con Angular y Vue.js, conectadas a backends con Laravel, Node.js y Firebase.',
          icon: '💻',
        },
        {
          title: 'Arquitectura, APIs y Datos',
          description:
            'Diseño de bases de datos relacionales (MySQL) y NoSQL (Firebase), consumo de APIs REST y base en entornos Microsoft Azure.',
          icon: '🗄️',
        },
        {
          title: 'Entornos Ágiles e Inglés C1',
          description:
            'Comunicación fluida en equipos técnicos internacionales, lectura de documentación oficial y rápida adaptación a nuevas herramientas.',
          icon: '🌐',
        },
      ],
    },
    technologies: {
      titleStart: 'Stack',
      titleAccent: 'Tecnológico',
      subtitle:
        'Las herramientas y tecnologías que domino para crear soluciones innovadoras.',
      frontendTitle: 'Frontend',
      backendTitle: 'Backend & Sistemas',
      descriptions: {
        HTML5: 'Estructura semántica',
        CSS3: 'Estilos y animaciones',
        JavaScript: 'Lógica interactiva',
        'Vue.js': 'Framework progresivo',
        Angular: 'Aplicaciones web modulares',
        Astro: 'Sitios web ultra rápidos',
        Bootstrap: 'Estilos responsivos rápidos',
        'Node.js': 'Entorno de ejecución JS',
        PHP: 'Lenguaje de servidor',
        'C#': 'Desarrollo de aplicaciones y backend .NET',
        Python: 'Scripting, backend y análisis de datos',
        Laravel: 'Framework de PHP',
        MySQL: 'Bases de datos relacionales',
        Firebase: 'Autenticación y bases de datos en tiempo real',
        'Microsoft Azure': 'Servicios y administración en la nube',
        'Git / GitHub': 'Flujos de trabajo colaborativos',
      } as Record<string, string>,
    },
    projects: {
      titleStart: 'Mis',
      titleAccent: 'Proyectos',
      cta: 'Ver Proyecto en GitHub',
      items: [
        {
          title: 'Taller Coches Management',
          description:
            'Aplicación web completa para la gestión integral de un taller de limpieza. Incluye control de inventario, citas y facturación con peticiones API REST.',
          tags: ['Vue.js', 'Laravel', 'Bootstrap', 'MySQL'],
          link: 'https://github.com/JoseAAN/taller-coches-backend',
        },
        {
          title: 'Portafolio Web',
          description:
            'Portafolio profesional bilingüe (ES/EN) desarrollado con Astro, diseño responsive, modo claro/oscuro y optimización SEO.',
          tags: ['Astro', 'TypeScript', 'CSS3', 'i18n'],
          link: 'https://github.com/pidaisaca/Portfolio',
        },
      ],
    },
    contact: {
      titleStart: '¿Trabajamos',
      titleAccent: 'juntos?',
      text: 'Disponible para incorporación inmediata a jornada completa en desarrollo web o telecomunicaciones. Resido en Santa Lucía de Tirajana, Gran Canaria, y estoy abierto tanto a modalidad presencial como en remoto.',
      emailBtn: 'Correo',
      copyBtn: 'Copiar correo',
      copiedBtn: '¡Correo copiado!',
    },
  },
  en: {
    meta: {
      title: 'Daniel Ramos Montoya | Full-Stack Web Developer',
      description:
        'Portfolio of Daniel Ramos Montoya, Full-Stack Web Developer (Angular, Vue.js, Laravel, Firebase) and Telecommunications Technician with C1 English.',
      locale: 'en_US',
    },
    nav: {
      links: [
        { name: 'Home', href: '#inicio' },
        { name: 'About', href: '#sobre-mi' },
        { name: 'Experience', href: '#experiencia' },
        { name: 'Value', href: '#aporto' },
        { name: 'Tech Stack', href: '#tecnologias' },
        { name: 'Projects', href: '#proyectos' },
        { name: 'Contact', href: '#contacto' },
      ],
      cta: "Let's Talk",
      themeAria: 'Toggle theme',
      langSwitchAria: 'Cambiar a Español',
      menuAria: 'Open navigation menu',
    },
    hero: {
      badge: 'Available · Full-time',
      greeting: "Hi, I'm",
      subtitlePrefix: 'Full-Stack Web Developer holding degrees in',
      subtitleDeg1: 'Web Application Development (DAW)',
      subtitleAnd: 'and',
      subtitleDeg2: 'Telecommunications & IT Systems',
      subtitleSuffix:
        '. Hands-on experience with Angular, Firebase, Laravel, and Vue.js, training in Cloud (Azure) & Big Data, and C1 English.',
      ctaTrajectory: 'View my background',
      ctaCv: 'Download CV',
      photoAlt: 'Profile photo of Daniel Ramos Montoya',
    },
    about: {
      titleStart: 'About',
      titleAccent: 'Me',
      p1: "Hi! I'm Daniel, a developer based in Santa Lucía de Tirajana, Gran Canaria. I'm a responsible, committed professional with strong self-learning skills and a fast learning curve.",
      p2: 'I adapt quickly to new technologies and enjoy collaborating in teams. My goal is to keep growing professionally by prioritizing tasks effectively and delivering reliable results in dynamic environments.',
      languagesLabel: 'Languages:',
      languagesValue: 'Spanish (Native) | English (C1 - Advanced)',
      stat1Number: 'C1',
      stat1Label: 'English Level',
      stat2Number: '2',
      stat2Label: 'Higher Degrees (Web Dev + Telecom)',
    },
    experience: {
      expTitleStart: 'My',
      expTitleAccent: 'Experience',
      eduTitleStart: 'My',
      eduTitleAccent: 'Education',
      experiences: [
        {
          title: 'Web Developer',
          company: 'XESTAC SOLUTIONS SL – Las Palmas',
          date: '12/05/2025 – 13/06/2025 | 12/01/2026 – 17/04/2026',
          description:
            'Internship contributing to the development, maintenance, and improvement of web applications using Angular and Firebase (reactive components, service integration, logging, and audits).',
        },
        {
          title: 'Telecommunications Technician',
          company: 'AEROLASER SYSTEM, S.L. – Las Palmas',
          date: '01/06/2023 – 11/08/2023',
          description:
            'Equipment maintenance, cable and connector assembly, in-flight camera operator, and general office support.',
        },
      ],
      education: [
        {
          title: 'Higher Technician in Multiplatform Application Development (DAM)',
          company: 'CIFP Villa de Agüimes',
          date: '11/09/2026 – Present',
          description:
            'Multiplatform application development, object-oriented programming (C#, Python), and data access.',
        },
        {
          title: 'Higher Technician in Web Application Development (DAW)',
          company: 'CIFP Villa de Agüimes',
          date: '11/09/2024 – 06/2026',
          description:
            'Information and Communication Technologies (ICT): Software and web application design, development, and analysis.',
        },
        {
          title: 'Microsoft Cloud Systems Administration',
          company: 'Escuela General de Azafatas/os de Las Palmas',
          date: '03/06/2024 – 20/08/2024',
          description: 'Specialized training in Microsoft Cloud environments.',
        },
        {
          title: 'Big Data Specialist',
          company: 'Escuela General de Azafatas/os de Las Palmas',
          date: '27/03/2024 – 29/05/2024',
          description:
            'Specialized training in large-scale data management and analysis.',
        },
        {
          title: 'Higher Technician in Telecommunications & IT Systems',
          company: 'IES Profesor Antonio Cabrera Perez',
          date: '2022 - 2024',
          description:
            'Higher vocational training in telecommunications and computer systems.',
        },
      ],
    },
    development: {
      titleStart: 'What I',
      titleAccent: 'Bring',
      titleEnd: 'to Your Team',
      items: [
        {
          title: 'Full-Stack Development',
          description:
            'Building reactive UIs with Angular and Vue.js connected to robust backends in Laravel, Node.js, and Firebase.',
          icon: '💻',
        },
        {
          title: 'Architecture, APIs & Data',
          description:
            'Relational (MySQL) and NoSQL (Firebase) database design, REST API integration, and foundational Microsoft Azure knowledge.',
          icon: '🗄️',
        },
        {
          title: 'Agile Teams & C1 English',
          description:
            'Clear communication in international engineering teams, comfortable with English technical docs, and fast onboarding.',
          icon: '🌐',
        },
      ],
    },
    technologies: {
      titleStart: 'Tech',
      titleAccent: 'Stack',
      subtitle:
        'Tools and technologies I use to build reliable, modern web solutions.',
      frontendTitle: 'Frontend',
      backendTitle: 'Backend & Systems',
      descriptions: {
        HTML5: 'Semantic markup',
        CSS3: 'Styling and animations',
        JavaScript: 'Interactive logic',
        'Vue.js': 'Progressive framework',
        Angular: 'Modular web applications',
        Astro: 'Ultra-fast websites',
        Bootstrap: 'Fast responsive styling',
        'Node.js': 'JS runtime environment',
        PHP: 'Server-side language',
        'C#': 'Application & .NET backend development',
        Python: 'Scripting, backend & data analysis',
        Laravel: 'PHP framework',
        MySQL: 'Relational databases',
        Firebase: 'Authentication & real-time databases',
        'Microsoft Azure': 'Cloud services & administration',
        'Git / GitHub': 'Collaborative version control',
      } as Record<string, string>,
    },
    projects: {
      titleStart: 'My',
      titleAccent: 'Projects',
      cta: 'View Project on GitHub',
      items: [
        {
          title: 'Taller Coches Management',
          description:
            'Full-featured web app for managing a car detailing workshop, including inventory control, appointments, and billing via REST APIs.',
          tags: ['Vue.js', 'Laravel', 'Bootstrap', 'MySQL'],
          link: 'https://github.com/pidaisaca',
        },
        {
          title: 'Web Portfolio',
          description:
            'Bilingual (ES/EN) professional portfolio built with Astro, responsive design, dark/light theme, and SEO optimization.',
          tags: ['Astro', 'TypeScript', 'CSS3', 'i18n'],
          link: 'https://github.com/pidaisaca/Portfolio',
        },
      ],
    },
    contact: {
      titleStart: "Let's work",
      titleAccent: 'together?',
      text: 'Available immediately for full-time roles in web development or telecommunications. Based in Gran Canaria (Spain) and open to both on-site and remote opportunities.',
      emailBtn: 'Email',
      copyBtn: 'Copy email',
      copiedBtn: 'Email copied!',
    },
  },
} as const;
