import HeroAndRecorder from './sections/hero-and-recorder/HeroAndRecorder';
import { ArrowUpRight, Github, Linkedin, Mail, FileText, Code2, ExternalLink } from 'lucide-react';

const projects = [
  {
    n: '01', name: 'Word Notebook', category: 'Java · Vocabulary management',
    summary: 'A console-based Java application for building and tracking a personal vocabulary list.',
    stack: ['Java 17', 'OOP', 'File handling'],
    built: ['Add noun and verb entries with meanings and example sentences.', 'List saved vocabulary entries and search for words.', 'Track learning state using NEW and LEARNED statuses.', 'Generate a learning progress report.', 'Persist vocabulary locally in data/words.txt.', 'Use an abstract WordEntry type with NounEntry and VerbEntry implementations.'],
    status: 'Console application',
    note: 'Vocabulary data and reports are stored locally in text files; this is not a web or mobile application.',
    repo: 'https://github.com/parakandlabharath/word-notebook'
  },
  {
    n: '02', name: 'Campus Placement Management System', category: 'Java · JDBC · MySQL',
    summary: 'A menu-driven console application for managing student profiles, job opportunities and placement applications.',
    stack: ['Java 21', 'JDBC', 'MySQL 8'],
    built: ['Register students with department, semester marks and skills.', 'Calculate and display academic percentage.', 'Add and browse company job openings.', 'Check minimum-percentage eligibility before applying.', 'Track applications as Pending, Selected or Rejected.', 'Admin menu to review students, jobs and applications and update decisions.', 'Use PreparedStatement, ResultSet, generated keys, batch inserts and transactions.'],
    status: 'Academic console project',
    note: 'The admin menu is for demonstration and does not implement secure admin authentication.',
    repo: 'https://github.com/parakandlabharath/campus-placement-management-system'
  },
  {
    n: '03', name: 'Mana Suraksha', category: 'Java · Digital safety prototype',
    summary: 'A learning prototype that helps users inspect suspicious SMS text, URL structures and Indian phone-number formats.',
    stack: ['Java 17', 'Spring Boot', 'REST API', 'HTML', 'CSS', 'JavaScript', 'JUnit'],
    built: ['Core Java SMS analysis using starter heuristic rules.', 'Local URL structure checks that do not open submitted links.', 'Indian phone-number input normalisation and validation.', 'Spring Boot endpoints for SMS, URL, phone and health checks.', 'Starter browser interface connected to the analysis API.', 'Initial MySQL schema design.'],
    status: 'Early working prototype',
    note: 'Not a production fraud detector. The SQL schema is not connected; authentication, report moderation, trusted threat feeds and Android are not implemented.',
    repo: 'https://github.com/parakandlabharath/Mana-Suraksha',
    demo: 'https://mana-suraksha-web-parakandla-bharath.vercel.app/',
    extra: { label: 'API deployment', url: 'https://mana-suraksha-api-parakandla-bharath.vercel.app/' }
  },
  {
    n: '04', name: 'Code Quest', category: 'React · JavaScript learning',
    summary: 'A browser-based coding-practice application with JavaScript challenges, interactive lessons and learner rewards.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express'],
    built: ['Beginner, intermediate and advanced JavaScript challenges with starter code and hints.', 'Interactive lessons with quizzes and one-time lesson rewards.', 'Local learner profile with XP, ByteCoins, badges and avatar/theme shop.', 'Validated JSON export and import for profile and custom challenges.', 'Express endpoints for a demo leaderboard and optional Gemini learning assistance.', 'Unit tests for reward rules, backup parsing and API input validation.'],
    status: 'Learning prototype',
    note: 'Submitted JavaScript is not executed. The leaderboard is unauthenticated and in-memory; profile data is browser-local with no cross-device account sync.',
    repo: 'https://github.com/parakandlabharath/Code-Quest',
    demo: 'https://code-quest-parakandla-bharath.vercel.app/'
  },
  {
    n: '05', name: 'Task Collaboration', category: 'React · Team task workspace',
    summary: 'A team task workspace prototype with multiple task views, comments, activity history and WebSocket-based updates.',
    stack: ['React 19', 'TypeScript', 'Express', 'Node.js', 'WebSocket'],
    built: ['Create projects and tasks; update, move and delete tasks.', 'Kanban workflow with backlog, to-do, in-progress, review and done states.', 'List, calendar and priority-matrix task views.', 'Task comments and project activity history.', 'WebSocket broadcasts for project updates and connected-user presence.', 'Server-side JSON file persistence with workspace validation.'],
    status: 'Prototype / in development',
    note: 'Demo identities are not authenticated accounts. Project membership is not production-authorised, and JSON file persistence is not a transactional multi-instance database.',
    repo: 'https://github.com/parakandlabharath/Task-Collaboration',
    demo: 'https://task-collaboration-parakandla-bharath.vercel.app/'
  },
  {
    n: '06', name: 'AGRIVISION — Plant Disease Detection', category: 'React · AI-assisted image analysis',
    summary: 'A plant-leaf image analysis application that returns a structured disease prediction and care guidance for supported PlantVillage classes.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express', 'Gemini API'],
    built: ['Upload JPEG, PNG and WebP leaf images.', 'Return a predicted class, confidence and top candidate classes.', 'Display severity, possible causes, remedies, precautions and seasonal-care guidance.', 'Browse the supported PlantVillage class catalogue.', 'Keep scan history locally in the browser.', 'Expose health, class-catalogue and image-prediction API routes.'],
    status: 'Application prototype',
    note: 'The current prediction route uses the Gemini API, not a locally trained Swin Transformer. Predictions and attention-style overlays are not independently validated; this is educational decision support, not expert diagnosis.',
    repo: 'https://github.com/parakandlabharath/parakandlabharath-Agrivision-Plant-Disease-Detection'
  },
  {
    n: '07', name: 'Employee Management System', category: 'Core Java · Console application',
    summary: 'A Java console mini-project for managing employee records as part of the Java Basics Practice repository.',
    stack: ['Java 17', 'OOP', 'ArrayList', 'File handling'],
    built: ['Add and view employee records.', 'Search and update employee information.', 'Delete employee records.', 'Persist records locally and reload them after restart.', 'Practise encapsulation, constructors, exception handling and input validation.'],
    status: 'Java learning mini-project',
    note: 'This is a local console application with file-based persistence, not a web application or database-backed HR system.',
    repo: 'https://github.com/parakandlabharath/Java-Basics-Practice'
  },
  {
    n: '08', name: 'Java Interface Addition', category: 'Core Java · OOP exercise',
    summary: 'A focused Java example demonstrating an Addition interface and implementations for integer and long values.',
    stack: ['Java', 'Interfaces', 'OOP'],
    built: ['Define the add() method in the Addition interface.', 'Implement integer addition in IntAddition.', 'Implement long addition in LongAddition.', 'Call implementations through AdditionOperation.', 'Run both examples from MainProgram.'],
    status: 'Completed practice example',
    note: 'A focused interface exercise rather than a full application.',
    repo: 'https://github.com/parakandlabharath/Java-Interface-Addition'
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
