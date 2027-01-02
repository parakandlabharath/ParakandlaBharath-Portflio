import HeroAndRecorder from './sections/hero-and-recorder/HeroAndRecorder';
import { ArrowUpRight, Github, Linkedin, Mail, FileText, Code2, ExternalLink } from 'lucide-react';

const projects = [
  {
    n: '01', name: 'Mana Suraksha', category: 'Digital safety · Java backend',
    summary: 'A digital-safety prototype that helps users inspect suspicious SMS text, website URL structures and Indian phone-number formats, then understand the returned findings.',
    stack: ['Java 17', 'Spring Boot', 'REST API', 'HTML', 'CSS', 'JavaScript'],
    built: ['Core Java SMS analysis using starter heuristic rules, with JUnit tests.', 'URL structure checks that parse links locally and never open them.', 'Indian phone-number input normalisation and validation.', 'Spring Boot endpoints for SMS, URL, phone and API health checks.', 'A starter browser interface connected to the analysis API.', 'An initial MySQL schema design.'],
    status: 'Working prototype',
    note: 'Not a production fraud detector. The SQL schema is not connected; authentication, report moderation, trusted threat feeds and full Telugu localisation are not implemented.',
    repo: 'https://github.com/parakandlabharath/Mana-Suraksha',
    demo: 'https://mana-suraksha-web-parakandla-bharath.vercel.app/',
    extra: { label: 'API deployment', url: 'https://mana-suraksha-api-parakandla-bharath.vercel.app/' }
  },
  {
    n: '02', name: 'PricePulse India', category: 'Product watchlist · Full stack',
    summary: 'A product watchlist and price-analysis demo for Indian shoppers. Users can organise products, set target prices and review sample or AI-estimated price observations.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express', 'Gemini API'],
    built: ['Product watchlist with category, search, sort and favourite filters.', 'Add products using a URL or search phrase for optional AI-assisted analysis.', 'Edit target prices and manage browser-local notifications.', 'Product detail view with price observations and estimated store comparisons.', 'Validated JSON export and import for products, price history and notifications.', 'Optional AI shopping assistant using the current watchlist context.', 'Express API with input validation and serverless Vercel deployment.'],
    status: 'Working demo',
    note: 'Not a live retailer tracker. Sample data and AI estimates are not verified retailer quotes; automatic price refresh is intentionally disabled until a legitimate provider is integrated.',
    repo: 'https://github.com/parakandlabharath/Online-price-tracking',
    demo: 'https://pricepulse-india-parakandla-bharath.vercel.app/'
  },
  {
    n: '03', name: 'Code Quest', category: 'Gamified JavaScript learning',
    summary: 'A browser-based coding-practice application combining JavaScript challenges, short lessons, quizzes and local learner rewards.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Gemini API'],
    built: ['Beginner, intermediate and advanced JavaScript challenges with starter code and hints.', 'Interactive lessons with quizzes and one-time lesson rewards.', 'Local learner profile with XP, ByteCoins, badges and an avatar/theme shop.', 'Validated JSON backup and restore for profile and custom challenges.', 'Express endpoints for a demo leaderboard and optional Gemini learning assistance.', 'Unit tests for reward rules, backup parsing and API input validation.'],
    status: 'Working prototype',
    note: 'Submitted JavaScript is not executed. The leaderboard is unauthenticated and in-memory; profile data is browser-local and there is no cross-device account sync.',
    repo: 'https://github.com/parakandlabharath/Code-Quest',
    demo: 'https://code-quest-parakandla-bharath.vercel.app/'
  },
  {
    n: '04', name: 'Task Collaboration', category: 'Team workspace · Real-time updates',
    summary: 'A team task workspace prototype for organising project work and viewing task changes through multiple layouts.',
    stack: ['React 19', 'TypeScript', 'Express', 'Node.js', 'WebSocket', 'Gemini API'],
    built: ['Create projects and tasks; update, move and delete tasks.', 'Kanban workflow with backlog, to-do, in-progress, review and done states.', 'List, calendar and priority-matrix task views.', 'Task comments and project activity history.', 'WebSocket broadcasts for project updates and connected-user presence.', 'Server-side JSON file persistence with workspace validation.', 'Optional AI task breakdown and project summaries.'],
    status: 'Prototype / in development',
    note: 'Demo identities are not authenticated accounts. Project membership is not production-authorised, and JSON file persistence is not a transactional multi-instance database.',
    repo: 'https://github.com/parakandlabharath/Task-Collaboration',
    demo: 'https://task-collaboration-parakandla-bharath.vercel.app/'
  },
  {
    n: '05', name: 'Java Basics Practice', category: 'Java fundamentals · Practice collection',
    summary: 'An organised collection of Java 17 examples and small exercises used to practise fundamentals, OOP, collections and interview-style problems.',
    stack: ['Java 17', 'OOP', 'Collections', 'JUnit / JDK tests'],
    built: ['Basics: operators, loops, patterns, prime-number and number programs.', 'OOP examples covering inheritance, abstract classes, interfaces and sealed classes.', 'Collections practice with TreeSet, Comparable, HashSet, equals() and hashCode().', 'Employee Management console project with add, view, search, update and delete operations plus local file persistence.', 'Mana Suraksha Core Java learning prototype with SMS, URL and phone-format checks.', 'Organised runnable examples and a GitHub Actions compilation/test workflow.'],
    status: 'Ongoing learning repository',
    note: 'The repository also keeps earlier incomplete source snapshots in an originals archive; use the organised examples for the cleaned-up practice set.',
    repo: 'https://github.com/parakandlabharath/Java-Basics-Practice'
  },
  {
    n: '06', name: 'Java Interface Addition', category: 'Core Java · Interfaces',
    summary: 'A small Java example showing how an interface defines a common addition operation and how different classes implement it for numeric types.',
    stack: ['Java', 'Interfaces', 'Method implementation'],
    built: ['Addition interface declares the add() contract.', 'IntAddition implements addition for int values.', 'LongAddition implements addition for long values.', 'AdditionOperation invokes implementations through the interface.', 'MainProgram demonstrates both implementations.'],
    status: 'Completed practice example',
    note: 'A focused interface/OOP exercise rather than a full application.',
    repo: 'https://github.com/parakandlabharath/Java-Interface-Addition'
  },
  {
    n: '07', name: 'DSA Practice', category: 'Data structures & algorithms',
    summary: 'A Java 17 problem-practice repository currently focused on binary-search patterns and variations.',
    stack: ['Java 17', 'Algorithms', 'Binary Search'],
    built: ['Binary search in sorted integer and string arrays.', 'Ceiling, floor and insertion position of a target.', 'First and last occurrence, including occurrence count.', 'Peak element search.', 'Median of two sorted arrays.'],
    status: 'Ongoing practice',
    note: 'The currently documented coverage is binary search; additional DSA topics can be added as they are practised.',
    repo: 'https://github.com/parakandlabharath/DSA-Practice'
  },
  {
    n: '08', name: 'System Design Learning', category: 'Backend architecture · Study notes',
    summary: 'A structured study journal for understanding how software systems are designed, scaled, protected and operated.',
    stack: ['System Design', 'APIs', 'Databases', 'Scalability'],
    built: ['Client, server, API and database fundamentals.', 'Authentication versus authorisation.', 'Vertical and horizontal scaling, load balancing and auto scaling.', 'Caching and invalidation.', 'Database replication, failover, backup, recovery and sharding.', 'Interview practice notes and conceptual request-flow diagrams.'],
    status: 'Learning journal',
    note: 'These are documented concepts and design exercises, not a deployed system. Availability, reliability, rate limiting, queues and case studies remain on the learning roadmap.',
    repo: 'https://github.com/parakandlabharath/System-Design-Learning'
  }
];

const skills = [['Languages', 'Java', 'JavaScript', 'C++'], ['Backend', 'Core Java', 'Spring Boot', 'REST APIs', 'Node.js'], ['Frontend', 'HTML', 'CSS', 'React', 'TypeScript'], ['Data & Tools', 'SQL', 'MySQL', 'Git', 'GitHub']];
const links = { github: 'https://github.com/parakandlabharath', linkedin: 'https://linkedin.com/in/bharath-kumar-181316296/', email: 'mailto:parakandlabharath@gmail.com', resume: '/resume.pdf' };

export default function App() {
  return <div className="site-shell">
    <HeroAndRecorder />
    <main id="top">
      <section className="intro-band"><span>JAVA & OOP</span><i>✳</i><span>REST API DEVELOPMENT</span><i>✳</i><span>FULL-STACK APPLICATIONS</span><i>✳</i><span>CONTINUOUS LEARNING</span></section>
      <section id="about" className="content-section section-pad"><div className="section-label">01 — ABOUT</div><div className="about-grid"><h2>Curious by nature.<br/><em>Practical by design.</em></h2><div className="about-copy"><p className="lead">I enjoy turning concepts into working applications and understanding how each part fits together.</p><p>My current focus is strengthening Core Java, object-oriented programming and backend development with Spring Boot and REST APIs. I also work with frontend technologies to understand the complete application flow.</p><p>I value readable code, steady practice, clear documentation and learning from feedback.</p><a className="text-link" href={links.resume} target="_blank" rel="noreferrer">View my résumé <ArrowUpRight size={16}/></a></div></div><div className="about-facts"><div><span>EDUCATION</span><strong>B.Tech, Computer Science</strong><small>K K R & K S R Institute of Technology and Sciences</small></div><div><span>GRADUATION</span><strong>2026</strong><small>CGPA 7.60</small></div><div><span>CAREER FOCUS</span><strong>Java Backend</strong><small>Open to full-stack roles too</small></div></div></section>
      <section id="skills" className="content-section section-pad skills-section"><div className="section-label">02 — TOOLKIT</div><div className="section-heading"><h2>Technologies I <em>work with.</em></h2><p>A practical toolkit built through coursework, projects and continued practice.</p></div><div className="skill-grid">{skills.map(([title, ...items], i) => <article className="skill-card" key={title}><div className="skill-index">0{i + 1}</div><h3>{title}</h3><div className="skill-tags">{items.map(s => <span key={s}>{s}</span>)}</div></article>)}</div></section>
      <section id="work" className="content-section section-pad work-section"><div className="section-label">03 — PROJECTS & PRACTICE</div><div className="section-heading"><h2>Work, built <em>step by step.</em></h2><p>Eight repositories covering deployed application prototypes, Java exercises, algorithms and system-design learning. Each entry separates implemented work from current limitations.</p></div><div className="project-list">{projects.map(p => <article className="project-row project-detail" key={p.n}><div className="project-number">{p.n}</div><div className="project-main"><div className="project-meta">{p.category} <span>· {p.status}</span></div><h3>{p.name}</h3><p>{p.summary}</p><div className="project-tags">{p.stack.map(t => <span key={t}>{t}</span>)}</div><div className="project-built"><h4>Implemented scope</h4><ul>{p.built.map(item => <li key={item}>{item}</li>)}</ul></div><p className="project-note"><strong>Status & limitations:</strong> {p.note}</p><div className="project-actions"><a href={p.repo} target="_blank" rel="noreferrer"><Github size={15}/> Source code <ArrowUpRight size={14}/></a>{p.demo && <a href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={15}/> Live demo <ArrowUpRight size={14}/></a>}{p.extra && <a href={p.extra.url} target="_blank" rel="noreferrer"><Code2 size={15}/>{p.extra.label}<ArrowUpRight size={14}/></a>}</div></div></article>)}</div><div className="all-work"><a className="text-link" href={links.github} target="_blank" rel="noreferrer">Explore all GitHub repositories <ExternalLink size={15}/></a></div></section>
      <section id="journey" className="content-section section-pad journey-section"><div className="section-label">04 — JOURNEY</div><div className="section-heading"><h2>Learning is <em>the work.</em></h2><p>Education and early professional experience.</p></div><div className="timeline"><article><span className="timeline-date">MAY — JUL 2023</span><div><h3>Java Full-Stack Development Intern</h3><p className="timeline-org">IIIDT – Blackbucks</p><p>Internship in Java full-stack development.</p></div></article><article><span className="timeline-date">2022 — 2026</span><div><h3>B.Tech — Computer Science & Engineering</h3><p className="timeline-org">K K R & K S R Institute of Technology and Sciences</p><p>Graduated in 2026 · CGPA 7.60</p></div></article></div><div className="learning-note"><Code2 size={20}/><div><strong>Currently growing through practice</strong><p>Core Java, data structures and algorithms, Spring Boot, SQL and system design.</p></div></div></section>
      <section id="contact" className="contact-section section-pad"><div className="section-label">05 — CONTACT</div><div className="contact-grid"><div><p className="hero-kicker">HAVE A ROLE OR PROJECT IN MIND?</p><h2>Let's build<br/><em>something useful.</em></h2><p className="contact-copy">I'm open to entry-level Java backend and full-stack opportunities. Feel free to reach out.</p></div><div className="contact-links"><a href={links.email}><span><Mail size={19}/> EMAIL</span><strong>parakandlabharath@gmail.com</strong><ArrowUpRight/></a><a href={links.linkedin} target="_blank" rel="noreferrer"><span><Linkedin size={19}/> LINKEDIN</span><strong>Connect with me</strong><ArrowUpRight/></a><a href={links.github} target="_blank" rel="noreferrer"><span><Github size={19}/> GITHUB</span><strong>Explore my repositories</strong><ArrowUpRight/></a><a href={links.resume} target="_blank" rel="noreferrer"><span><FileText size={19}/> RÉSUMÉ</span><strong>View / download PDF</strong><ArrowUpRight/></a></div></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#top">PB<span>.</span></a><span>Designed & built by Parakandla Bharath</span><a href="#top">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} · Built with React</small></footer>
  </div>;
}
