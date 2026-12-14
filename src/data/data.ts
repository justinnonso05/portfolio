export type Work = {
  slug: string;
  title: string;
  year: number;
  category: 'Fullstack' | 'Backend' | 'AI' | 'Web3';
  role: string;
  summary: string;
  stack: string[];
  url?: string;
  repo?: string;
  cover: string;
  featured: boolean;
  caseStudy?: string;
};

export type Experience = {
  company: string;
  role: string;
  type: 'Full time' | 'Contract' | 'Freelance';
  location: string;
  start: string;
  end: string | null;
  bullets: string[];
};

export const profile = {
  name: 'Justin Chinonso',
  title: 'Backend Engineer and Fullstack Developer',
  location: '',
  email: 'chinonsoali2005@gmail.com',
  summary:
    'Backend focused fullstack engineer with 4 years of experience building scalable APIs and web applications. Strong in Python, Django, FastAPI and Node.js, with hands on experience deploying production systems and integrating AI features.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/justinnonso05/', icon: 'github' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/justin-chinonso', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:chinonsoali2005@gmail.com', icon: 'mail' },
  ],
  stats: [
    { value: '4+', label: 'Years experience' },
    { value: '10+', label: 'Projects shipped' },
    { value: '3+', label: 'Companies' },
  ],
};

export const experience: Experience[] = [
  {
    company: 'Sleekabyte Technologies',
    role: 'Software Engineer',
    type: 'Full time',
    location: 'Remote',
    start: '2026-08',
    end: null,
    bullets: [
      'Delivered the Smart Shopper Experience: Built core features for QReceipts, an intelligent shopping platform that enables users to discover regional merchant products, compare effective prices, and manage smart, budget-capped shopping lists.',
      'Streamlined Multi-Currency Expense Tracking: Developed the analytics and receipt-management engine, enabling users across different timezones to automatically track spending, categorize expenses, and view accurate financial insights in their local currencies.',
    ],
  },
  {
    company: 'Regent Microfinance Bank Ltd',
    role: 'Backend Engineer (Contract)',
    type: 'Contract',
    location: 'Remote',
    start: '2026-05',
    end: '2026-07',
    bullets: [
      'Engineered secure NestJS and Node.js backend infrastructure and RESTful APIs for digital banking operations.',
      'Optimized database schemas, executed migrations, and integrated payment gateways with encryption and RBAC security.',
      'Collaborated on CI/CD pipelines, documented systems, and maintained high availability and code quality.',
    ],
  },
  {
    company: 'ULININ',
    role: 'Backend Developer',
    type: 'Full time',
    location: 'Remote',
    start: '2023-08',
    end: '2025-09',
    bullets: [
      'Built and maintained backend services for the Landmark University Student Portal and HR Management Portal using Express.js and Node.js, handling core functionalities such as user management, authentication, and system operations.',
    ],
  },
  {
    company: 'Freelance',
    role: 'Fullstack Developer',
    type: 'Freelance',
    location: 'Remote',
    start: '2022-01',
    end: null,
    bullets: [
      'Designed and developed fullstack systems for clients using Django, FastAPI and Node.js.',
      'Built and optimized RESTful APIs with a focus on security, scalability and clean integration with frontend apps.',
    ],
  },
];

export const works: Work[] = [
  {
    slug: 'cuest',
    title: 'Cuest',
    year: 2026,
    category: 'Fullstack',
    role: 'Fullstack',
    summary:
      'A campus-first survey and research platform for launching targeted studies, business feedback surveys, and campus polls. It connects researchers and creators with verified respondents and provides fraud filtering plus analysis-ready exports.',
    stack: ['Survey Platform', 'Campus Targeting', 'Rewards', 'Data Exports'],
    url: 'https://www.cuest.app/',
    cover: '/projects/cuest.png',
    featured: true,
  },
  {
    slug: 'hotshare',
    title: 'HotShare',
    year: 2026,
    category: 'Fullstack',
    role: 'Fullstack',
    summary:
      'A cross-platform Android and Windows app for direct local file transfers, recursive folders, and encrypted clipboard sync over local Wi-Fi, mobile hotspots, or pocket MiFi with zero cloud servers. Powered by a pure Dart WebSocket byte pipeline achieving 20-40+ MB/s with 12 MB credit-window flow control, automatic offset resumption, Ed25519 QR/PIN pairing, and native OS shell integration.',
    stack: ['Flutter', 'Dart', 'Android', 'Windows', 'WebSockets', 'Ed25519'],
    url: 'https://hotshare.justinch.dev/',
    cover: '/projects/hotshare.png',
    featured: true,
  },
  {
    slug: 'parvo',
    title: 'Parvo',
    year: 2026,
    category: 'AI',
    role: 'Fullstack',
    summary:
      'An open-source, local-first desktop AI assistant built with Tauri (Rust) and React that executes real-world tasks across the web and operating system. Featuring voice wake-word activation, multi-model LLM routing (Gemini, Groq, Ollama), and an intelligent browser automation engine. (In development)',
    stack: ['Tauri', 'Rust', 'React', 'Gemini', 'Groq', 'Ollama'],
    cover: '/projects/parvo.png',
    featured: true,
  },
  {
    slug: 'nacos-ui',
    title: 'NACOS UI',
    year: 2026,
    category: 'Fullstack',
    role: 'Fullstack',
    summary:
      'A dedicated web platform engineered for computer science students at the University of Ibadan to eliminate fragmented group links and manual workflows. Centralizes membership dues verification, election voting, tech events, and a structured course material index linked directly to shared academic drives.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    url: 'https://nacosui.vercel.app/',
    cover: '/projects/nacosui.png',
    featured: true,
  },
  {
    slug: 'tippa',
    title: 'Tippa',
    year: 2026,
    category: 'Fullstack',
    role: 'Fullstack',
    summary:
      'A creator-first monetization tool designed to help social media creators effortlessly turn audience engagement into income. Creators can paste any post link to generate a dedicated tip page with customizable tipping tiers, real-time click tracking, frictionless fan checkout, and instant direct wallet payouts.',
    stack: ['Next.js', 'FastAPI', 'Python', 'Tailwind CSS'],
    url: 'https://tippa-frontend.vercel.app/',
    cover: '/projects/tippa.png',
    featured: false,
  },
  {
    slug: 'patchedlab',
    title: 'PatchedLab',
    year: 2026,
    category: 'Fullstack',
    role: 'Fullstack',
    summary:
      'A full-stack web platform built for a hands-on cybersecurity training academy. Features an interactive Three.js 3D padlock hero canvas, course tracks directory with waitlists, an alumni Hall of Fame for verified CVE writeups, Calendly diagnostic booking, and an admin CMS with Brevo email broadcasts.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Three.js', 'Brevo'],
    url: 'https://www.patchedlab.com/',
    cover: '/projects/patchedlab.png',
    featured: true,
  },
  {
    slug: 'avaomedia',
    title: 'Avaomedia',
    year: 2026,
    category: 'Fullstack',
    role: 'Fullstack',
    summary:
      'A modern digital media and production platform for Avaomedia showcasing published editorial magazines, creative portfolios, and brand stories. Features dynamic content management, interactive media showcases, and integrated editorial newsletters.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
    url: 'https://www.avaomedia.com/',
    cover: '/projects/avaomedia.png',
    featured: false,
  },
  {
    slug: 'payajo',
    title: 'PayAjo',
    year: 2026,
    category: 'Backend',
    role: 'Backend',
    summary:
      'A digital platform for running rotating savings groups, featuring personal wallets, group pool ledgers, automated contribution tracking, and transparent reporting for members and admins. Integrated with Monnifys sandbox environment for payment processing.',
    stack: ['FastAPI', 'Next.js', 'Flutter', 'Monnify'],
    url: 'https://payajo.vercel.app/',
    cover: '/projects/payajo.png',
    featured: false,
  },
  {
    slug: 'researchhub',
    title: 'ResearchHUB',
    year: 2026,
    category: 'Fullstack',
    role: 'Fullstack',
    summary: 'A real time collaborative research management platform for academic research.',
    stack: ['Express', 'Next.js'],
    url: 'https://res-crmp.justinch.dev/',
    cover: '/projects/crmp.png',
    featured: true,
  },
  {
    slug: 'duespay',
    title: 'DuesPay',
    year: 2025,
    category: 'Fullstack',
    role: 'Backend',
    summary:
      'Digital payment platform for organizations to manage dues collection, track member contributions and give treasurers and admins transparent reporting.',
    stack: ['React', 'Django'],
    url: 'https://nacos-duespay.vercel.app/',
    cover: '/projects/duespay.png',
    featured: true,
  },
  {
    slug: 'nacos-poll',
    title: 'NACOS Poll',
    year: 2025,
    category: 'AI',
    role: 'Fullstack',
    summary:
      'AI integrated e-voting web app for the Faculty of Computing, University of Ibadan, with manifesto summarization and Q and A using LangChain and a vector database.',
    stack: ['Next.js', 'LangChain', 'Vector DB'],
    url: 'https://nacospoll.vercel.app',
    cover: '/projects/nacospoll.png',
    featured: true,
  },
  {
    slug: 'meloforge',
    title: 'MeloForge',
    year: 2026,
    category: 'Web3',
    role: 'Fullstack',
    summary:
      'Track every listen, battle genre rivals, get AI song suggestions and mint your listening history as badges on Solana, powered by Google Gemini.',
    stack: ['Next.js', 'Solana', 'Gemini AI'],
    url: 'https://meloforge.vercel.app/',
    cover: '/projects/meloforge.png',
    featured: false,
  },
  {
    slug: 'lumen-blog',
    title: 'LUMEN Blog',
    year: 2024,
    category: 'Backend',
    role: 'Backend',
    summary:
      'A custom blogging platform for the Department of Political Science at Obafemi Awolowo University, for articles, news and departmental updates.',
    stack: ['Django'],
    url: 'https://ifepolitikal.vercel.app/',
    cover: '/projects/lumenblog.png',
    featured: false,
  },
];

export const skills = [
  { group: 'Backend', items: ['Python', 'Django', 'FastAPI', 'Node.js', 'Express', 'NestJS'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Vector DBs'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Postman', 'Swagger'] },
  { group: 'Cloud and DevOps', items: ['Docker', 'AWS', 'CI/CD', 'GitHub Actions'] },
  { group: 'AI', items: ['LangChain', 'Gemini API', 'Prompt Engineering'] },
];
