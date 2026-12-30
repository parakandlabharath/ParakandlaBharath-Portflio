export type ProjectCategory =
  | 'All'
  | 'Java & Spring'
  | 'Full-Stack'
  | 'AI & Tools'
  | 'Practice & Learning';

export type ProjectVisualVariant =
  | 'image'
  | 'code-quest'
  | 'word-notebook'
  | 'calculator'
  | 'portfolio'
  | 'dsa-practice'
  | 'system-design'
  | 'git-learning'
  | 'java-basics'
  | 'java-interface';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  repoName?: string;
  subtitle: string;
  primaryLanguage: string;
  updatedLabel: string;
  category: Exclude<ProjectCategory, 'All'>;
  tags: Exclude<ProjectCategory, 'All'>[];
  summary: string;
  problem: string;
  built: string;
  stack: string[];
  repoUrl?: string;
  repoLabel: string;
  image?: string;
  imageAlt: string;
  visualVariant: ProjectVisualVariant;
  architectureLayers: {
    layer: string;
    detail: string;
  }[];
  note?: string;
}

export interface MilestoneCard {
  id: string;
  kind: string;
  period: string;
  title: string;
  org: string;
  description: string;
  theme: 'light' | 'cobalt' | 'mustard';
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  focus: string;
  details: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
  accent: 'dark' | 'cobalt' | 'light' | 'mustard';
}

export const ASSETS = {
  heroWorkbench: '/src/assets/images/hero_workbench_deep_1798526795645.jpg',
  manaSuraksha: '/src/assets/images/project_mana_suraksha_1798526796571.jpg',
  taskCollab: '/src/assets/images/project_task_collab_1798526795772.jpg',
  pricePulse: '/src/assets/images/project_pricepulse_1798526796462.jpg',
  agrivision: '/src/assets/images/project_agrivision_1798526796430.jpg',
  portrait: '/bharath.jpg',
} as const;

export const PROFILE = {
  name: 'Parakandla Bharath',
  shortName: 'Bharath',
  role: 'Java Backend & Full-Stack Developer',
  location: 'Hyderabad, India',
  timezone: 'IST',
  availability: 'Open to entry-level Java full-stack & backend roles',
  email: 'parakandlabharath@gmail.com',
  mailto:
    'mailto:parakandlabharath@gmail.com?subject=Entry-level%20Java%20developer%20opportunity',
  github: 'https://github.com/parakandlabharath',
  linkedin: 'https://www.linkedin.com/in/bharath-kumar-181316296/',
  resumeUrl: '/resume.pdf',
  educationSummary: 'B.Tech CSE · KKR & KSR Institute of Technology and Sciences',
  graduation: '2022 – April 2026',
  cgpa: '7.60',
  bio: 'I am Parakandla Bharath, a Computer Science and Engineering graduate focused on Java backend and full-stack development. I enjoy understanding problems, strengthening Core Java fundamentals, and building practical applications with Spring Boot, REST APIs, JavaScript, Node.js and modern web tools.',
  approach:
    'My approach is to learn the concept, write readable code, test edge cases, document limitations, and improve through feedback.',
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Java & Spring',
  'Full-Stack',
  'AI & Tools',
  'Practice & Learning',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mana-suraksha',
    index: '01',
    title: 'Mana Suraksha',
    repoName: 'Mana-Suraksha',
    subtitle: 'Java · Spring Boot · Digital Safety',
    primaryLanguage: 'Java',
    updatedLabel: 'Nov 2026',
    category: 'Java & Spring',
    tags: ['Java & Spring', 'Full-Stack'],
    summary:
      'Digital-fraud awareness prototype with Core Java SMS and URL inspection, phone-number normalisation, and Spring Boot REST endpoints.',
    problem:
      'People need a simple way to inspect suspicious SMS text, website links, and phone-number formats before deciding what to do.',
    built:
      'A digital-fraud awareness prototype with Core Java SMS and URL analysis, Indian phone-number normalisation, Spring Boot REST endpoints, and a starter browser interface. An initial SQL schema is included but is not connected to persistence yet.',
    stack: ['Java', 'Spring Boot', 'REST APIs', 'JUnit', 'SQL schema'],
    repoUrl: 'https://github.com/parakandlabharath/Mana-Suraksha',
    repoLabel: 'View Source',
    image: ASSETS.manaSuraksha,
    imageAlt:
      'Obsidian glass prisms refracting amber and cobalt rays representing Mana Suraksha digital verification',
    visualVariant: 'image',
    architectureLayers: [
      { layer: 'REST Controller', detail: 'Accepts SMS text, URL & phone payloads' },
      { layer: 'Core Java Analyzer', detail: 'Rule-based pattern & link risk checks' },
      { layer: 'Phone Normaliser', detail: 'Standardises Indian mobile number formats' },
      { layer: 'JUnit Test Suite', detail: 'Covers valid, malformed & edge-case inputs' },
      { layer: 'SQL Schema Draft', detail: 'Initial relational schema ready for wiring' },
    ],
    note: 'SQL schema is drafted in the repo; database persistence is not connected yet.',
  },
  {
    id: 'task-collaboration',
    index: '02',
    title: 'Task Collaboration',
    repoName: 'Task-Collaboration',
    subtitle: 'React · TypeScript · WebSockets',
    primaryLanguage: 'TypeScript',
    updatedLabel: 'Nov 2026',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    summary:
      'Team task workspace featuring Kanban, list, calendar, and priority views with real-time WebSocket updates and server-side JSON persistence.',
    problem:
      'A team workspace needs shared task views and a way for connected clients to see project updates reliably.',
    built:
      'A team task workspace with Kanban, list, calendar, and priority views, comments, activity history, project switching, WebSocket updates, and server-side JSON persistence.',
    stack: ['React', 'TypeScript', 'Express', 'Node.js', 'WebSockets'],
    repoUrl: 'https://github.com/parakandlabharath/Task-Collaboration',
    repoLabel: 'View Source',
    image: ASSETS.taskCollab,
    imageAlt:
      'Minimalist layered white, cobalt, and charcoal studio cards representing Task Collaboration Kanban views',
    visualVariant: 'image',
    architectureLayers: [
      { layer: 'Multi-View UI', detail: 'Kanban, List, Calendar & Priority boards' },
      { layer: 'WebSocket Sync', detail: 'Broadcasts updates to connected clients' },
      { layer: 'Express API', detail: 'Handles projects, comments & activity logs' },
      { layer: 'JSON Store', detail: 'Server-side file persistence across reloads' },
    ],
  },
  {
    id: 'pricepulse-india',
    index: '03',
    title: 'PricePulse India',
    repoName: 'Online-price-tracking',
    subtitle: 'React · TypeScript · Express',
    primaryLanguage: 'TypeScript',
    updatedLabel: 'Nov 2026',
    category: 'Full-Stack',
    tags: ['Full-Stack', 'AI & Tools'],
    summary:
      'Product watchlist organising items, target prices, favourites, notifications, and JSON backup/restore in one dashboard.',
    problem:
      'It is useful to organise products, target prices, and price observations in one focused watchlist.',
    built:
      'A product watchlist with filters, favourites, target prices, dashboard views, notifications, and JSON backup/restore. The current refresh endpoint is intentionally unavailable until a verified retailer data provider is integrated.',
    stack: ['React', 'TypeScript', 'Vite', 'Express', 'Node.js'],
    repoUrl: 'https://github.com/parakandlabharath/Online-price-tracking',
    repoLabel: 'View Source',
    image: ASSETS.pricePulse,
    imageAlt:
      'Matte black wireless headphones and brushed aluminum smartwatch on light stone for PricePulse India',
    visualVariant: 'image',
    architectureLayers: [
      { layer: 'Watchlist Engine', detail: 'Filters, favourites & target price thresholds' },
      { layer: 'Dashboard Views', detail: 'Tracks saved price observations cleanly' },
      { layer: 'Backup / Restore', detail: 'Portable JSON export and import flow' },
      { layer: 'Express Backend', detail: 'Structured endpoint awaiting retailer feed' },
    ],
    note: 'Live retailer refresh is intentionally disabled until a verified data provider is connected.',
  },
  {
    id: 'agrivision',
    index: '04',
    title: 'AGRIVISION',
    repoName: 'parakandlabharath-Agrivision-Plant-Disease-Detection',
    subtitle: 'React · TypeScript · Gemini API',
    primaryLanguage: 'TypeScript',
    updatedLabel: 'Dec 2026',
    category: 'AI & Tools',
    tags: ['AI & Tools', 'Full-Stack'],
    summary:
      'AI-assisted plant-leaf diagnosis prototype mapping uploads to 38 PlantVillage classes with a disease catalogue and local scan history.',
    problem:
      'Plant leaf symptoms can be difficult to interpret, and growers need an accessible way to explore possible disease categories and care information.',
    built:
      'An AI-assisted plant-leaf diagnosis prototype with image upload, structured predictions mapped to 38 PlantVillage classes, a disease catalogue, browser-local scan history, and care guidance. Live predictions use the Gemini API; the Swin Transformer material is reference information, not the live inference model.',
    stack: ['React', 'TypeScript', 'Vite', 'Express', 'Gemini API'],
    repoUrl:
      'https://github.com/parakandlabharath/parakandlabharath-Agrivision-Plant-Disease-Detection',
    repoLabel: 'View Source',
    image: ASSETS.agrivision,
    imageAlt: 'Macro photograph of emerald botanical plant leaves with morning dew for AGRIVISION',
    visualVariant: 'image',
    architectureLayers: [
      { layer: 'Image Upload', detail: 'Accepts leaf photographs for inspection' },
      { layer: 'Gemini API Proxy', detail: 'Server-side structured disease prediction' },
      { layer: 'Class Catalogue', detail: 'Maps results to 38 PlantVillage categories' },
      { layer: 'Local History', detail: 'Stores scan records & care guidance locally' },
    ],
    note: 'Live inference runs through Gemini API; Swin Transformer material is provided as reference.',
  },
  {
    id: 'code-quest',
    index: '05',
    title: 'Code Quest',
    repoName: 'Code-Quest',
    subtitle: 'TypeScript · React · Express',
    primaryLanguage: 'TypeScript',
    updatedLabel: 'Nov 2026',
    category: 'AI & Tools',
    tags: ['Full-Stack', 'AI & Tools'],
    summary:
      'Coding-practice playground with JavaScript challenges, interactive lessons, learner rewards, a leaderboard, and optional AI hints.',
    problem:
      'Learners need a structured place to explore coding challenges, short lessons, and learning progress.',
    built:
      'A coding-practice playground with JavaScript challenges, interactive lessons, learner rewards, a leaderboard, and optional AI hints. Secure execution of submitted code is not implemented.',
    stack: ['React', 'TypeScript', 'Vite', 'Express', 'Node.js'],
    repoUrl: 'https://github.com/parakandlabharath/Code-Quest',
    repoLabel: 'View Source',
    imageAlt: 'Code Quest coding practice playground interface card',
    visualVariant: 'code-quest',
    architectureLayers: [
      { layer: 'Challenge Tracks', detail: 'Structured JavaScript prompts & lessons' },
      { layer: 'Progress System', detail: 'Tracks completed lessons & learner rewards' },
      { layer: 'Leaderboard', detail: 'Clean ranking view across learners' },
      { layer: 'Optional AI Hints', detail: 'Guides stuck learners without spoiling code' },
    ],
    note: 'Sandboxed execution of user-submitted code is intentionally not implemented.',
  },
  {
    id: 'word-notebook',
    index: '06',
    title: 'Word Notebook',
    repoName: 'word-notebook',
    subtitle: 'Java 17 · OOP · File I/O',
    primaryLanguage: 'Java',
    updatedLabel: 'Nov 2026',
    category: 'Practice & Learning',
    tags: ['Java & Spring', 'Practice & Learning'],
    summary:
      'Console-based Java vocabulary app for adding nouns and verbs, tracking NEW or LEARNED status, and persisting reports locally.',
    problem:
      'A learner needs a simple way to save vocabulary, review meanings, and track which words are learned.',
    built:
      'A console-based Java vocabulary app that adds nouns and verbs, searches saved words, stores meanings and examples, tracks NEW or LEARNED status, and generates a progress report using local text-file persistence.',
    stack: ['Java 17', 'OOP', 'File I/O', 'Abstraction'],
    repoUrl: 'https://github.com/parakandlabharath/word-notebook',
    repoLabel: 'View Source',
    imageAlt: 'Word Notebook Java 17 console vocabulary application preview',
    visualVariant: 'word-notebook',
    architectureLayers: [
      { layer: 'Domain Model', detail: 'Abstract Word base class with Noun & Verb subtypes' },
      { layer: 'Search & Status', detail: 'Finds entries and toggles NEW / LEARNED state' },
      { layer: 'File Persistence', detail: 'Reads and writes local structured text files' },
      { layer: 'Progress Report', detail: 'Summarises vocabulary retention metrics' },
    ],
  },
  {
    id: 'portfolio-site',
    index: '07',
    title: 'Developer Portfolio',
    repoName: 'parakandla-bharath-portfolio',
    subtitle: 'TypeScript · React · Vite',
    primaryLanguage: 'TypeScript',
    updatedLabel: 'Dec 2026',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    summary:
      'Personal developer portfolio presenting projects, engineering fundamentals, certifications, and interactive contact flows.',
    problem:
      'Recruiters and engineering teams need one clear place to review repositories, honest project notes, and contact details.',
    built:
      'A responsive TypeScript, React, and Vite portfolio site deployed on Vercel showcasing projects, stack fundamentals, milestones, and accessible interactive navigation.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
    repoUrl: 'https://github.com/parakandlabharath/parakandla-bharath-portfolio',
    repoLabel: 'View Source',
    imageAlt: 'Parakandla Bharath personal developer portfolio repository preview',
    visualVariant: 'portfolio',
    architectureLayers: [
      { layer: 'Design System', detail: 'Bold editorial typography & cobalt accents' },
      { layer: 'Interactive Views', detail: 'Workbench tabs, filter sidebar & modal viewer' },
      { layer: 'Motion Layer', detail: 'Scroll-linked parallax & reveal transitions' },
      { layer: 'Contact Flow', detail: 'Client-side validation & email draft builder' },
    ],
  },
  {
    id: 'full-stack-calculator',
    index: '08',
    title: 'Full-Stack Calculator',
    subtitle: 'Java · Spring · REST / JSON',
    primaryLanguage: 'Java',
    updatedLabel: 'Résumé',
    category: 'Java & Spring',
    tags: ['Java & Spring', 'Full-Stack'],
    summary:
      'Focused web calculator demonstrating browser-to-Spring server calculation logic over clean REST/JSON endpoints.',
    problem:
      'A focused application is a practical way to understand how a browser interface communicates with a Java backend.',
    built:
      'A calculator application with an HTML, CSS, and JavaScript interface, Java/Spring server-side calculation logic, and REST/JSON communication between frontend and backend.',
    stack: ['Java', 'Spring', 'HTML', 'CSS', 'JavaScript', 'REST/JSON'],
    repoLabel: 'Listed in résumé',
    imageAlt: 'Full-Stack Calculator REST and Spring preview card',
    visualVariant: 'calculator',
    architectureLayers: [
      { layer: 'Browser Client', detail: 'Clean HTML, CSS & JavaScript keypad UI' },
      { layer: 'JSON Contract', detail: 'Sends structured operands & operators' },
      { layer: 'Spring Service', detail: 'Computes results and handles invalid ops' },
      { layer: 'REST Response', detail: 'Returns formatted output back to browser' },
    ],
  },
  {
    id: 'dsa-practice',
    index: '09',
    title: 'DSA Practice',
    repoName: 'DSA-Practice',
    subtitle: 'Java · Algorithms · Data Structures',
    primaryLanguage: 'Java',
    updatedLabel: 'Nov 2026',
    category: 'Practice & Learning',
    tags: ['Java & Spring', 'Practice & Learning'],
    summary:
      'Structured Java repository capturing ongoing solutions for arrays, strings, recursion, sorting, and core problem-solving patterns.',
    problem:
      'Building fluency in technical interviews and backend efficiency requires consistent daily algorithm practice in Java.',
    built:
      'An active GitHub repository documenting data structures and algorithms implementations written in Java with clear, readable logic.',
    stack: ['Java', 'Arrays & Strings', 'Recursion', 'Complexity Analysis'],
    repoUrl: 'https://github.com/parakandlabharath/DSA-Practice',
    repoLabel: 'View Source',
    imageAlt: 'DSA Practice Java algorithms and data structures node diagram card',
    visualVariant: 'dsa-practice',
    architectureLayers: [
      { layer: 'Foundations', detail: 'Arrays, hashing & two-pointer patterns' },
      { layer: 'Core Structures', detail: 'Linked lists, stacks, queues & trees' },
      { layer: 'Problem Notes', detail: 'Readable Java implementations for revision' },
    ],
  },
  {
    id: 'system-design-learning',
    index: '10',
    title: 'System Design Learning',
    repoName: 'System-Design-Learning',
    subtitle: 'Architecture Notes · Scalability',
    primaryLanguage: 'Notes',
    updatedLabel: 'Nov 2026',
    category: 'Practice & Learning',
    tags: ['Practice & Learning'],
    summary:
      'Growing collection of system-design study notes covering scalability fundamentals, API layering, caching, and storage trade-offs.',
    problem:
      'Moving from standalone apps to production backend systems requires structured mental models for reliability and scale.',
    built:
      'A public learning log capturing system-design concepts, architectural building blocks, and trade-off notes studied alongside Spring Boot development.',
    stack: ['System Design', 'REST Architecture', 'Caching', 'Databases'],
    repoUrl: 'https://github.com/parakandlabharath/System-Design-Learning',
    repoLabel: 'View Source',
    imageAlt: 'System Design Learning architecture flow diagram card',
    visualVariant: 'system-design',
    architectureLayers: [
      { layer: 'Client & Edge', detail: 'Load balancing & request routing basics' },
      { layer: 'Service Layer', detail: 'Stateless API servers & horizontal scale' },
      { layer: 'Data & Caching', detail: 'Indexing, read caches & schema trade-offs' },
    ],
  },
  {
    id: 'git-learning',
    index: '11',
    title: 'Git Learning',
    repoName: 'Git-Learning',
    subtitle: 'Git · Branching · Workflows',
    primaryLanguage: 'Git',
    updatedLabel: 'Nov 2026',
    category: 'Practice & Learning',
    tags: ['Practice & Learning'],
    summary:
      'Hands-on version-control sandbox practicing branching strategies, commits, merges, and collaborative GitHub workflows.',
    problem:
      'Clean repository history and confident branching habits are essential for contributing safely to team codebases.',
    built:
      'A dedicated practice repository exploring Git staging, branching, rebasing, merge workflows, and clear commit conventions.',
    stack: ['Git', 'GitHub', 'Branching', 'Version Control'],
    repoUrl: 'https://github.com/parakandlabharath/Git-Learning',
    repoLabel: 'View Source',
    imageAlt: 'Git Learning branching commit graph preview card',
    visualVariant: 'git-learning',
    architectureLayers: [
      { layer: 'Core Commands', detail: 'Init, add, commit, status & history inspection' },
      { layer: 'Branch Flow', detail: 'Feature branches, merges & conflict handling' },
      { layer: 'Remote Sync', detail: 'Push, pull & pull-request collaboration' },
    ],
  },
  {
    id: 'java-basics-practice',
    index: '12',
    title: 'Java Basics Practice',
    repoName: 'Java-Basics-Practice',
    subtitle: 'Java · OOP · Multithreading',
    primaryLanguage: 'Java',
    updatedLabel: 'Nov 2026',
    category: 'Practice & Learning',
    tags: ['Java & Spring', 'Practice & Learning'],
    summary:
      'Java practice programs covering language fundamentals, OOP, collections, interfaces, and multithreading.',
    problem:
      'Strong backend frameworks like Spring Boot depend on rock-solid mastery of Core Java concepts underneath.',
    built:
      'A structured collection of standalone Java programs practicing encapsulation, inheritance, collections framework, interfaces, and basic concurrency.',
    stack: ['Java', 'OOP', 'Collections', 'Interfaces', 'Multithreading'],
    repoUrl: 'https://github.com/parakandlabharath/Java-Basics-Practice',
    repoLabel: 'View Source',
    imageAlt: 'Java Basics Practice OOP and collections editorial card',
    visualVariant: 'java-basics',
    architectureLayers: [
      { layer: 'Syntax & Types', detail: 'Control flow, methods & memory basics' },
      { layer: 'OOP Principles', detail: 'Classes, inheritance, polymorphism & interfaces' },
      { layer: 'Collections & Threads', detail: 'List/Map utilities & multithreading exercises' },
    ],
  },
  {
    id: 'java-interface-addition',
    index: '13',
    title: 'Java Interface Addition',
    repoName: 'Java-Interface-Addition',
    subtitle: 'Java · Interfaces · Abstraction',
    primaryLanguage: 'Java',
    updatedLabel: 'Oct 2026',
    category: 'Practice & Learning',
    tags: ['Java & Spring', 'Practice & Learning'],
    summary:
      'Focused Core Java exercise demonstrating interface-based abstraction and decoupled contract implementation.',
    problem:
      'Understanding how to separate behavior contracts from concrete classes is foundational to maintainable Java services.',
    built:
      'A concise Java project illustrating interface declarations, implementation classes, and clean polymorphic invocation.',
    stack: ['Java', 'Interfaces', 'Abstraction', 'OOP'],
    repoUrl: 'https://github.com/parakandlabharath/Java-Interface-Addition',
    repoLabel: 'View Source',
    imageAlt: 'Java Interface Addition code contract preview card',
    visualVariant: 'java-interface',
    architectureLayers: [
      { layer: 'Interface Contract', detail: 'Declares abstract addition behavior cleanly' },
      { layer: 'Implementation', detail: 'Concrete class fulfilling the method signature' },
      { layer: 'Driver Entry', detail: 'Invokes behavior through interface reference' },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Programming Languages',
    subtitle: 'Coursework & daily problem solving',
    items: ['Java', 'JavaScript', 'C++'],
    accent: 'dark',
  },
  {
    title: 'Backend Development',
    subtitle: 'Server-side logic & REST APIs',
    items: ['Core Java', 'Spring', 'Spring Boot', 'JPA', 'Node.js', 'Express', 'REST APIs'],
    accent: 'cobalt',
  },
  {
    title: 'Frontend Development',
    subtitle: 'Responsive web interfaces',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
    accent: 'light',
  },
  {
    title: 'Database & Tools',
    subtitle: 'Data fundamentals & version control',
    items: ['SQL', 'MySQL', 'Git', 'GitHub'],
    accent: 'mustard',
  },
];

export const MILESTONES: MilestoneCard[] = [
  {
    id: 'internship',
    kind: 'Internship',
    period: 'May – July 2023',
    title: 'Java Full-Stack Development Intern',
    org: 'IIIDT–Blackbucks · Andhra Pradesh',
    description:
      'Worked with Java full-stack development, REST API integration, server-side logic, and debugging across frontend and backend components.',
    theme: 'light',
    highlights: [
      'REST API integration across client and server',
      'Core Java & server-side request handling',
      'End-to-end debugging across UI and backend',
    ],
  },
  {
    id: 'education',
    kind: 'Education',
    period: '2022 – April 2026',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'K K R & K S R Institute of Technology and Sciences',
    description:
      'Completed April 2026 in Vinjanampadu, Andhra Pradesh with a CGPA of 7.60. Built strong foundations across core systems and software engineering.',
    theme: 'cobalt',
    highlights: [
      'Data Structures & Algorithms',
      'Operating Systems & DBMS',
      'Computer Networks & Software Engineering',
    ],
  },
  {
    id: 'leadership',
    kind: 'Leadership',
    period: 'College activity',
    title: 'E-Cell Coordinator',
    org: 'Publicity & Public Relations',
    description:
      'Coordinated publicity and public-relations activities and took part in organising an entrepreneurship event on campus.',
    theme: 'mustard',
    highlights: [
      'Event communication & outreach planning',
      'Student team coordination',
      'Organised campus entrepreneurship event',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'zscaler',
    issuer: 'Zscaler Training',
    title: 'Fundamentals of Cybersecurity (EDU-102)',
    focus: 'Cybersecurity fundamentals',
    details: 'Covered foundational network defense, zero-trust concepts, and threat awareness.',
  },
  {
    id: 'ibm-ai',
    issuer: 'IBM SkillsBuild',
    title: 'Artificial Intelligence Fundamentals',
    focus: 'AI fundamentals',
    details: 'Explored core AI workflows, responsible model usage, and practical applications.',
  },
  {
    id: 'iiidt',
    issuer: 'IIIDT / Blackbuck Engineers / APSCHE',
    title: 'Full Stack Development Internship',
    focus: 'Internship credential',
    details: 'Verified completion of hands-on Java full-stack engineering internship training.',
  },
  {
    id: 'aws-foundations',
    issuer: 'AWS Academy',
    title: 'AWS Academy Graduate — Cloud Foundations',
    focus: 'Cloud foundations',
    details: 'Core cloud compute, storage, networking, IAM security, and pricing fundamentals.',
  },
  {
    id: 'aws-architecting',
    issuer: 'AWS Academy',
    title: 'AWS Academy Graduate — Cloud Architecting',
    focus: 'Cloud architecture',
    details: 'Designing resilient, scalable cloud architectures across core AWS services.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'roles',
    question: 'What roles am I actively looking for?',
    answer:
      'I am looking for entry-level Java backend, Spring Boot, or full-stack software engineering roles where I can contribute readable code, learn from strong code reviews, and grow into production systems.',
  },
  {
    id: 'stack',
    question: 'What is my strongest technical stack?',
    answer:
      'Core Java, Spring Boot, REST APIs, and SQL form my primary backend focus, paired with React, TypeScript, Node.js, and Express for building complete end-to-end interfaces.',
  },
  {
    id: 'honesty',
    question: 'How are prototypes and limitations documented?',
    answer:
      'Every project on this page notes exactly what is live and what is still a prototype — such as drafted SQL schemas in Mana Suraksha, reference-only Swin Transformer notes in AGRIVISION, and disabled retailer refresh endpoints in PricePulse India.',
  },
];
