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
  architectureLayers: { layer: string; detail: string }[];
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

const BASE_URL = import.meta.env?.BASE_URL ?? '/';

export const ASSETS = {
  heroWorkbench: new URL('../assets/images/hero_workbench_deep_1798526795645.jpg', import.meta.url).href,
  manaSuraksha: new URL('../assets/images/project_mana_suraksha_1798526796571.jpg', import.meta.url).href,
  taskCollab: new URL('../assets/images/project_task_collab_1798526795772.jpg', import.meta.url).href,
  pricePulse: new URL('../assets/images/project_pricepulse_1798526796462.jpg', import.meta.url).href,
  agrivision: new URL('../assets/images/project_agrivision_1798526796430.jpg', import.meta.url).href,
  portrait: new URL('../assets/images/bharath_portrait_1798526798110.jpg', import.meta.url).href,
} as const;

export const PROFILE = {
  name: 'Parakandla Bharath',
  shortName: 'Bharath',
  role: 'Java Backend & Full-Stack Developer',
  location: 'Hyderabad, India',
  timezone: 'IST',
  availability: 'Open to entry-level Java full-stack / backend roles',
  email: 'parakandlabharath@gmail.com',
  mailto: 'mailto:parakandlabharath@gmail.com?subject=Java%20developer%20opportunity',
  github: 'https://github.com/parakandlabharath',
  linkedin: 'https://www.linkedin.com/in/bharath-kumar-181316296/',
  resumeUrl: `${BASE_URL}resume.pdf`,
  educationSummary: 'B.Tech CSE · K K R & K S R Institute of Technology and Sciences',
  graduation: 'August 2022 – April 2026',
  cgpa: '7.60',
  bio: 'Computer Science graduate focused on Java backend and full-stack development. I practise Core Java and data structures while building applications with Spring Boot, REST APIs, JavaScript, React and Node.js.',
  approach: 'I prefer readable code, clear boundaries, practical tests and honest documentation of what a project does and does not do.',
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
    updatedLabel: 'Prototype',
    category: 'Java & Spring',
    tags: ['Java & Spring', 'Full-Stack'],
    summary: 'A rule-based prototype for inspecting suspicious SMS text, URL structure and Indian phone-number formats.',
    problem: 'People need understandable warning signs and safer next steps when they receive unexpected messages or links.',
    built: 'Core Java SMS and URL rules, phone-number normalisation, Spring Boot REST endpoints and a starter browser client.',
    stack: ['Java 17', 'Spring Boot', 'REST APIs', 'HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/parakandlabharath/Mana-Suraksha',
    repoLabel: 'View repository',
    image: ASSETS.manaSuraksha,
    imageAlt: 'Abstract digital safety project artwork',
    visualVariant: 'image',
    architectureLayers: [
      { layer: 'REST API', detail: 'Accepts SMS, URL and phone-number requests.' },
      { layer: 'Core Java rules', detail: 'Returns explainable findings and limitations.' },
      { layer: 'Browser client', detail: 'Displays the response and safe next steps.' },
    ],
    note: 'Rule-based only; no trained model, live threat-intelligence provider, authentication or connected database in the current main branch.',
  },
  {
    id: 'task-collaboration',
    index: '02',
    title: 'Task Collaboration',
    repoName: 'Task-Collaboration',
    subtitle: 'React · TypeScript · Express · WebSockets',
    primaryLanguage: 'TypeScript',
    updatedLabel: 'Prototype',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    summary: 'A team task workspace with Kanban, list, calendar and priority views, comments and live update events.',
    problem: 'A small team needs several ways to view tasks and see updates from connected clients.',
    built: 'React views, Express endpoints, WebSocket updates, comments, activity history and JSON-file persistence.',
    stack: ['React', 'TypeScript', 'Express', 'Node.js', 'WebSockets'],
    repoUrl: 'https://github.com/parakandlabharath/Task-Collaboration',
    repoLabel: 'View repository',
    image: ASSETS.taskCollab,
    imageAlt: 'Task collaboration workspace project artwork',
    visualVariant: 'image',
    architectureLayers: [
      { layer: 'React UI', detail: 'Multiple task views and project navigation.' },
      { layer: 'Express API', detail: 'Handles task and comment operations.' },
      { layer: 'WebSockets', detail: 'Broadcasts updates to connected clients.' },
      { layer: 'JSON storage', detail: 'Persists demo data on the server.' },
    ],
    note: 'Demo identities are not secure authentication; project-level authorisation and production database storage are not implemented.',
  },
  {
    id: 'pricepulse-india',
    index: '03',
    title: 'PricePulse India',
    repoName: 'Online-price-tracking',
    subtitle: 'React · TypeScript · Express',
    primaryLanguage: 'TypeScript',
    updatedLabel: 'Prototype',
    category: 'Full-Stack',
    tags: ['Full-Stack', 'AI & Tools'],
    summary: 'A product watchlist dashboard for favourites, target prices, observations, notifications and JSON backup.',
    problem: 'It is useful to organise product targets and saved observations in one place.',
    built: 'React dashboard, Express API, watchlists, favourites, target-price settings, JSON import/export and optional AI product analysis.',
    stack: ['React', 'TypeScript', 'Vite', 'Express', 'Node.js'],
    repoUrl: 'https://github.com/parakandlabharath/Online-price-tracking',
    repoLabel: 'View repository',
    image: ASSETS.pricePulse,
    imageAlt: 'Price tracking project artwork',
    visualVariant: 'image',
    architectureLayers: [
      { layer: 'Watchlist UI', detail: 'Organises saved products and target prices.' },
      { layer: 'Express API', detail: 'Serves the app data and product workflows.' },
      { layer: 'AI analysis', detail: 'Provides optional product analysis.' },
    ],
    note: 'A verified retailer price feed is not connected; live price refresh is not implemented.',
  },
  {
    id: 'code-quest',
    index: '04',
    title: 'Code Quest',
    repoName: 'Code-Quest',
    subtitle: 'React · TypeScript · Express',
    primaryLanguage: 'TypeScript',
    updatedLabel: 'Prototype',
    category: 'AI & Tools',
    tags: ['Full-Stack', 'AI & Tools'],
    summary: 'A coding-practice playground with JavaScript challenges, lessons, learner progress and optional AI hints.',
    problem: 'Learners need a structured place to practise coding concepts and track learning activity.',
    built: 'Challenge and lesson views, progress/reward UI, leaderboard and optional AI hints.',
    stack: ['React', 'TypeScript', 'Vite', 'Express', 'Node.js'],
    repoUrl: 'https://github.com/parakandlabharath/Code-Quest',
    repoLabel: 'View repository',
    imageAlt: 'Code Quest coding practice project',
    visualVariant: 'code-quest',
    architectureLayers: [
      { layer: 'Challenges', detail: 'JavaScript practice prompts and lessons.' },
      { layer: 'Progress', detail: 'Tracks learning activity and rewards.' },
      { layer: 'AI hints', detail: 'Optional hints for selected challenges.' },
    ],
    note: 'Secure execution of submitted code and production-grade user authentication are not implemented.',
  },
  {
    id: 'campus-placement',
    index: '05',
    title: 'Campus Placement Management',
    repoName: 'campus-placement-management-system',
    subtitle: 'Java 21 · JDBC · MySQL',
    primaryLanguage: 'Java',
    updatedLabel: 'Console application',
    category: 'Java & Spring',
    tags: ['Java & Spring'],
    summary: 'A console-based placement workflow for student records, job eligibility and applications.',
    problem: 'A college placement workflow needs structured student, job and application records.',
    built: 'Java JDBC operations with prepared statements and transactions for student records, job postings, applications and eligibility reports.',
    stack: ['Java 21', 'JDBC', 'MySQL'],
    repoUrl: 'https://github.com/parakandlabharath/campus-placement-management-system',
    repoLabel: 'View repository',
    imageAlt: 'Campus placement management console project',
    visualVariant: 'java-basics',
    architectureLayers: [
      { layer: 'Console menus', detail: 'Student and administrator demo workflows.' },
      { layer: 'JDBC', detail: 'Prepared statements and transactions.' },
      { layer: 'MySQL', detail: 'Relational schema for placement records.' },
    ],
    note: 'Academic console application; administrator authentication and student identity verification are not implemented.',
  },
  {
    id: 'word-notebook',
    index: '06',
    title: 'Word Notebook',
    repoName: 'word-notebook',
    subtitle: 'Java 17 · OOP · File I/O',
    primaryLanguage: 'Java',
    updatedLabel: 'Console application',
    category: 'Practice & Learning',
    tags: ['Practice & Learning'],
    summary: 'A console vocabulary notebook for nouns and verbs with search, learned status and local file storage.',
    problem: 'A small vocabulary tool helps practise words, meanings and example sentences.',
    built: 'Java classes for word types, search/list operations, learning status, reports and local text-file persistence.',
    stack: ['Java 17', 'OOP', 'Collections', 'File I/O'],
    repoUrl: 'https://github.com/parakandlabharath/word-notebook',
    repoLabel: 'View repository',
    imageAlt: 'Word Notebook Java practice project',
    visualVariant: 'word-notebook',
    architectureLayers: [
      { layer: 'Word model', detail: 'Noun and verb entry types.' },
      { layer: 'Console workflow', detail: 'Add, search, list and mark words learned.' },
      { layer: 'File storage', detail: 'Persists vocabulary locally.' },
    ],
    note: 'Single-user console learning project; no database or authentication.',
  },
  {
    id: 'java-basics',
    index: '07',
    title: 'Java Basics Practice',
    repoName: 'Java-Basics-Practice',
    subtitle: 'Core Java · OOP · Collections',
    primaryLanguage: 'Java',
    updatedLabel: 'Learning repository',
    category: 'Practice & Learning',
    tags: ['Practice & Learning'],
    summary: 'A collection of Java exercises and small console projects for Core Java, OOP, collections and file handling.',
    problem: 'Interview preparation benefits from small examples that can be compiled, run and explained.',
    built: 'Standalone exercises, an in-memory employee example, a file-backed employee app and a rule-based console prototype.',
    stack: ['Java 17', 'OOP', 'Collections', 'File I/O'],
    repoUrl: 'https://github.com/parakandlabharath/Java-Basics-Practice',
    repoLabel: 'View repository',
    imageAlt: 'Java basics practice repository',
    visualVariant: 'java-basics',
    architectureLayers: [
      { layer: 'Core Java', detail: 'Syntax, OOP and number exercises.' },
      { layer: 'Collections', detail: 'List, set, map and sorting examples.' },
      { layer: 'Mini projects', detail: 'Employee management and Mana Suraksha.' },
    ],
    note: 'Learning repository; examples have different scopes and are not one integrated application.',
  },
  {
    id: 'java-interface',
    index: '08',
    title: 'Java Interface Addition',
    repoName: 'Java-Interface-Addition',
    subtitle: 'Java · Interfaces · Polymorphism',
    primaryLanguage: 'Java',
    updatedLabel: 'Learning project',
    category: 'Practice & Learning',
    tags: ['Practice & Learning'],
    summary: 'A small example of an interface shared by integer and long addition implementations.',
    problem: 'Demonstrate how different classes can implement the same operation contract.',
    built: 'Addition interface, int and long implementations, and an operation class that delegates through the interface.',
    stack: ['Java 17', 'Interfaces', 'Polymorphism'],
    repoUrl: 'https://github.com/parakandlabharath/Java-Interface-Addition',
    repoLabel: 'View repository',
    imageAlt: 'Java interface addition example',
    visualVariant: 'java-interface',
    architectureLayers: [
      { layer: 'Addition interface', detail: 'Defines the common add operation.' },
      { layer: 'Implementations', detail: 'Separate int and long calculations.' },
      { layer: 'Operation class', detail: 'Delegates through an interface reference.' },
    ],
  },
  {
    id: 'dsa-practice',
    index: '09',
    title: 'DSA Practice',
    repoName: 'DSA-Practice',
    subtitle: 'Java · Binary Search',
    primaryLanguage: 'Java',
    updatedLabel: 'Learning repository',
    category: 'Practice & Learning',
    tags: ['Practice & Learning'],
    summary: 'Binary-search exercises covering search, ceiling, floor, insert position, occurrences, peak and median.',
    problem: 'Practise algorithmic thinking with boundary cases and complexity analysis.',
    built: 'Java implementations for eight binary-search problems with tests for empty arrays, duplicates and integer boundaries.',
    stack: ['Java 17', 'Algorithms', 'Binary Search'],
    repoUrl: 'https://github.com/parakandlabharath/DSA-Practice',
    repoLabel: 'View repository',
    imageAlt: 'Binary search DSA practice repository',
    visualVariant: 'dsa-practice',
    architectureLayers: [
      { layer: 'Search patterns', detail: 'Standard binary search and insert position.' },
      { layer: 'Boundary patterns', detail: 'Ceiling, floor and first/last occurrence.' },
      { layer: 'Partition search', detail: 'Median of two sorted arrays.' },
    ],
    note: 'Current repository coverage is focused on binary search, not the full DSA syllabus.',
  },
  {
    id: 'system-design',
    index: '10',
    title: 'System Design Learning',
    repoName: 'System-Design-Learning',
    subtitle: 'Architecture · Scalability · Reliability',
    primaryLanguage: 'Markdown',
    updatedLabel: 'Study notes',
    category: 'Practice & Learning',
    tags: ['Practice & Learning'],
    summary: 'Study notes for scaling, caching, replication, availability, queues and interview case studies.',
    problem: 'System design concepts are easier to explain when trade-offs and failure cases are documented.',
    built: 'Concept guides and first-pass designs for a URL shortener, notification service and product watchlist.',
    stack: ['System Design', 'Markdown', 'Architecture'],
    repoUrl: 'https://github.com/parakandlabharath/System-Design-Learning',
    repoLabel: 'View repository',
    imageAlt: 'System design learning notes',
    visualVariant: 'system-design',
    architectureLayers: [
      { layer: 'Core concepts', detail: 'Requirements, scaling and components.' },
      { layer: 'Data & resilience', detail: 'Caching, replication and recovery.' },
      { layer: 'Case studies', detail: 'URL shortener, notifications and watchlist.' },
    ],
  },
  {
    id: 'git-learning',
    index: '11',
    title: 'Git Learning',
    repoName: 'Git-Learning',
    subtitle: 'Git · GitHub · Collaboration',
    primaryLanguage: 'Markdown',
    updatedLabel: 'Study notes',
    category: 'Practice & Learning',
    tags: ['Practice & Learning'],
    summary: 'Practical notes for Git commands, branches, pull requests, safe history recovery and CI/CD.',
    problem: 'Version control is easier to use safely when common workflows and undo strategies are understood.',
    built: 'Command explanations, branching and collaboration guides, PR review checklists and GitHub Actions notes.',
    stack: ['Git', 'GitHub', 'Markdown', 'GitHub Actions'],
    repoUrl: 'https://github.com/parakandlabharath/Git-Learning',
    repoLabel: 'View repository',
    imageAlt: 'Git learning notes repository',
    visualVariant: 'git-learning',
    architectureLayers: [
      { layer: 'Git basics', detail: 'Working tree, staging, commits and remotes.' },
      { layer: 'Collaboration', detail: 'Branches, merges and pull requests.' },
      { layer: 'Recovery & CI', detail: 'Revert, reflog, Actions and secrets.' },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Programming languages',
    subtitle: 'Coursework and practice',
    items: ['Java', 'JavaScript', 'C++'],
    accent: 'dark',
  },
  {
    title: 'Backend development',
    subtitle: 'Server-side and API fundamentals',
    items: ['Core Java', 'Spring Boot', 'REST APIs', 'Node.js', 'Express'],
    accent: 'cobalt',
  },
  {
    title: 'Frontend development',
    subtitle: 'Web application interfaces',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
    accent: 'light',
  },
  {
    title: 'Database and tools',
    subtitle: 'Data fundamentals and collaboration',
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
    org: 'IIIDT–Blackbucks',
    description: 'Internship experience in Java full-stack development.',
    theme: 'light',
    highlights: ['Java full-stack development internship'],
  },
  {
    id: 'education',
    kind: 'Education',
    period: 'August 2022 – April 2026',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'K K R & K S R Institute of Technology and Sciences',
    description: 'Completed in April 2026 with a CGPA of 7.60.',
    theme: 'cobalt',
    highlights: ['Data Structures & Algorithms', 'Operating Systems & DBMS', 'Computer Networks & Software Engineering'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [];

export const FAQS: FaqItem[] = [
  {
    id: 'roles',
    question: 'What roles am I looking for?',
    answer: 'Entry-level Java backend and Java full-stack developer opportunities.',
  },
  {
    id: 'stack',
    question: 'What is my current technical focus?',
    answer: 'Core Java, Spring Boot, REST APIs, SQL, data structures and frontend fundamentals.',
  },
  {
    id: 'honesty',
    question: 'How are project limitations presented?',
    answer: 'Each project includes a short note describing important limitations, unfinished integrations or learning-only scope.',
  },
];
