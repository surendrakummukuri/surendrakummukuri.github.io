export type PreviewVariant =
  | 'shopkart'
  | 'paai'
  | 'resume'
  | 'architecture'
  | 'terminal';

export interface ProjectCardItem {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  tags: string[];
  arch: string[];
  variant: PreviewVariant;
  badge: string;
  href: string;
}

export interface FocusAreaItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface JourneyItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface AboutStat {
  value: string;
  label: string;
  sublabel: string;
}

export interface ThemePalette {
  id: string;
  name: string;
  heroBg: string;
  aboutBg: string;
  aboutDeep: string;
  archBg: string;
  accentBlue: string;
}

export const THEME_PRESETS: ThemePalette[] = [
  {
    id: 'signature-blue',
    name: 'Signature',
    heroBg: '#0d121f',
    aboutBg: '#8fc0ef',
    aboutDeep: '#6ea7e3',
    archBg: '#0e63dc',
    accentBlue: '#3b82f6',
  },
  {
    id: 'obsidian-ice',
    name: 'Obsidian Ice',
    heroBg: '#090b10',
    aboutBg: '#a6ccf5',
    aboutDeep: '#7ba9db',
    archBg: '#1d4ed8',
    accentBlue: '#60a5fa',
  },
  {
    id: 'cobalt-editorial',
    name: 'Cobalt',
    heroBg: '#0e1629',
    aboutBg: '#7fb5ea',
    aboutDeep: '#5b98da',
    archBg: '#0b53be',
    accentBlue: '#38bdf8',
  },
  {
    id: 'sage-night',
    name: 'Sage & Night',
    heroBg: '#0f1614',
    aboutBg: '#99cbbd',
    aboutDeep: '#73b09f',
    archBg: '#0f766e',
    accentBlue: '#2dd4bf',
  },
];

export const themeConfig = {
  brand: {
    wordmark: 'surendra',
    fullName: 'Surendra Kummukuri',
    accentDot: '.',
    eyebrow: "HI, I'M SURENDRA",
    roleLine1: 'AI/ML & Python',
    roleLine2: 'Backend Dev',
    ctaLabel: 'See my work',
    quote:
      '“Final-year B.Tech student (AI & ML) in Hyderabad, building FastAPI backends and turning small ideas into working products.”',
    signature: 'Surendra',
    // Real transparent PNG cutout served from /public/portrait.png
    portraitUrl: '/portrait.png' as string,
    portraitCaption: 'SURENDRA KUMMUKURI — AI/ML & BACKEND',
  },
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ],
  about: {
    eyebrow: 'ABOUT ME',
    headline: {
      prefix: "I'm Surendra, a backend & AI/ML developer building ",
      highlight: 'clean, working',
      suffix: ' APIs and products from SQL to the last endpoint.',
    },
    body: 'I’m finishing my B.Tech in AI & ML at Sree Vahini Institute of Science and Technology, Tiruvuru (JNTUK). I build REST APIs with Python, FastAPI, and SQL, explore Machine Learning & NLP, and enjoy shipping practical tools for web and Telegram.',
    stats: [
      { value: '7.6', label: 'CGPA · B.TECH', sublabel: 'AI & ML' },
      { value: '2026', label: 'GRADUATING', sublabel: 'JNTUK' },
      { value: 'Hyderabad', label: 'INDIA · OPEN TO', sublabel: 'REMOTE' },
      { value: '3', label: 'FEATURED', sublabel: 'PROJECTS' },
    ] as AboutStat[],
  },
  marqueeCards: [
    { id: 'm1', label: 'ShopKart API', variant: 'shopkart' as PreviewVariant },
    { id: 'm2', label: 'PA AI Assistant', variant: 'paai' as PreviewVariant },
    { id: 'm3', label: 'Resume Builder', variant: 'resume' as PreviewVariant },
    { id: 'm4', label: 'FastAPI Architecture', variant: 'architecture' as PreviewVariant },
    { id: 'm5', label: 'Python Backend CLI', variant: 'terminal' as PreviewVariant },
  ],
  work: [
    {
      id: 'w1',
      index: '01',
      title: 'Python Backend & REST APIs',
      subtitle: 'FastAPI · SQL · Auth',
      period: 'Core Focus',
      summary:
        'Designing clean, predictable REST APIs with authentication, relational SQL schemas, cart/order flows, and solid request validation.',
      highlights: [
        'Built ShopKart with auth, product catalog, cart, and order management.',
        'Structured endpoints cleanly behind FastAPI with relational SQL storage.',
      ],
    },
    {
      id: 'w2',
      index: '02',
      title: 'AI Assistants & NLP',
      subtitle: 'Machine Learning · Bots',
      period: 'AI / ML Track',
      summary:
        'Connecting practical AI/ML and NLP logic to real interfaces that people can talk to every day across the browser and messaging apps.',
      highlights: [
        'Built PA AI bridging a responsive Web UI with a Telegram Bot backend.',
        'Focused on simple, usable personal automation flows powered by Python.',
      ],
    },
    {
      id: 'w3',
      index: '03',
      title: 'Interactive Web Utilities',
      subtitle: 'Alpine.js · JavaScript · PDF',
      period: 'Product Craft',
      summary:
        'Pairing lightweight, reactive frontends with fast Python backends to turn repetitive tasks into smooth live-updating web apps.',
      highlights: [
        'Created Resume Builder where users fill a form and see updates live.',
        'Combined Vanilla JS, Alpine.js, and FastAPI without bloated complexity.',
      ],
    },
  ] as FocusAreaItem[],
  projects: [
    {
      id: 'shopkart',
      title: 'ShopKart',
      category: 'E-commerce Backend',
      year: 'Backend API',
      summary:
        'Auth, products, cart and orders behind a clean REST API powered by Python, FastAPI, and a relational SQL database.',
      tags: ['Python', 'FastAPI', 'SQL', 'REST APIs'],
      arch: ['Client', 'FastAPI', 'Auth', 'SQL DB'],
      variant: 'shopkart',
      badge: 'E-commerce REST API',
      href: 'https://github.com/surendrakummukuri/shopkart',
    },
    {
      id: 'pa-ai',
      title: 'PA AI',
      category: 'Personal Assistant',
      year: 'AI & Bots',
      summary:
        'A personal assistant combining a lightweight web UI and a Telegram bot connected through a FastAPI service layer.',
      tags: ['Python', 'FastAPI', 'Telegram Bot', 'Web UI'],
      arch: ['Web UI', 'FastAPI', 'AI logic', 'Telegram'],
      variant: 'paai',
      badge: 'Web UI + Telegram Bot',
      href: 'https://github.com/surendrakummukuri/pa-ai',
    },
    {
      id: 'resume-builder',
      title: 'Resume Builder',
      category: 'Web App',
      year: 'Full-Stack Tool',
      summary:
        'Fill a form and watch the resume update live, built with Vanilla JS, Alpine.js, and a FastAPI backend for PDF output.',
      tags: ['Vanilla JS', 'Alpine.js', 'FastAPI'],
      arch: ['Form', 'Alpine.js', 'FastAPI', 'PDF'],
      variant: 'resume',
      badge: 'Live Form → PDF',
      href: 'https://github.com/surendrakummukuri/resume-builder',
    },
  ] as ProjectCardItem[],
  skills: [
    {
      title: 'Backend & APIs',
      description: 'Clean, structured REST endpoints backed by relational data.',
      items: ['Python', 'FastAPI', 'SQL', 'REST APIs'],
    },
    {
      title: 'AI & Machine Learning',
      description: 'Core foundation from B.Tech AI & ML coursework and projects.',
      items: ['Machine Learning', 'NLP'],
    },
    {
      title: 'Frontend & UI',
      description: 'Lightweight, reactive interfaces that pair cleanly with APIs.',
      items: ['JavaScript', 'Alpine.js'],
    },
    {
      title: 'Systems & Tooling',
      description: 'Everyday developer environment for building and shipping reliably.',
      items: ['Git', 'Linux / WSL2'],
    },
  ] as SkillGroup[],
  journey: [
    {
      year: '2026',
      title: 'Graduating — B.Tech in AI & ML',
      subtitle: 'Hyderabad · Open to Opportunities',
      description:
        'Looking for Python backend and AI/ML roles as well as practical freelance projects.',
    },
    {
      year: 'Project',
      title: 'Built Resume Builder',
      subtitle: 'Vanilla JS · Alpine.js · FastAPI',
      description:
        'Created a live-preview resume tool that updates immediately as you type and pairs with FastAPI for PDF generation.',
    },
    {
      year: 'Project',
      title: 'Built PA AI',
      subtitle: 'Python · FastAPI · Telegram Bot',
      description:
        'Developed a personal assistant accessible through both a clean web interface and Telegram.',
    },
    {
      year: 'Project',
      title: 'Built ShopKart',
      subtitle: 'Python · FastAPI · SQL',
      description:
        'Engineered an e-commerce REST API covering user auth, products, cart, and order workflows.',
    },
    {
      year: 'B.Tech',
      title: 'Started B.Tech in AI & ML',
      subtitle: 'Sree Vahini Institute of Science & Technology, Tiruvuru',
      description:
        'Studying Artificial Intelligence & Machine Learning under JNTUK while building backend systems and tools.',
    },
  ] as JourneyItem[],
  contact: {
    eyebrow: 'CONTACT',
    headlinePrefix: 'Have an idea? Let’s build it ',
    headlineHighlight: 'calmly',
    headlineSuffix: '.',
    subcopy:
      'Open to Python backend / AI-ML roles and freelance work. Reach out directly by email, phone, GitHub, or LinkedIn.',
    email: 'surendrakummukuri@gmail.com',
    phone: '9014565808',
    location: 'Hyderabad, India · UTC+05:30',
    socials: [
      { label: 'GitHub', href: 'https://github.com/surendrakummukuri' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/surendra-kummukuri-2548762a5' },
    ],
  },
};
