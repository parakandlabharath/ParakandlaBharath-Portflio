import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import {
  ASSETS,
  MILESTONES,
  PROFILE,
  PROJECTS,
  PROJECT_CATEGORIES,
  SKILL_GROUPS,
  type ProjectCategory,
} from './data/portfolioData';

const navigation = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
] as const;

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === activeCategory || project.tags.includes(activeCategory));

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" id="top">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Parakandla Bharath home">PB<span>.</span></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href={PROFILE.mailto} onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        <section className="hero section-wrap">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span className="status-dot" /> {PROFILE.availability}</p>
            <h1>Building thoughtful<br /><em>Java applications.</em></h1>
            <p className="hero-description">
              I'm <strong>{PROFILE.name}</strong>, a Computer Science graduate focused on Java backend and full-stack development.
              I enjoy turning concepts into practical applications and understanding how each layer works.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore projects <ArrowDown size={16} /></a>
              <a className="button button-secondary" href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">
                View résumé <FileText size={16} />
              </a>
            </div>
            <div className="hero-meta">
              <span><Code2 size={15} /> Java · Spring Boot · REST APIs</span>
              <span>{PROFILE.location}</span>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="portrait-panel glass">
              <div className="portrait-topline"><span>DEVELOPER PROFILE</span><span>01 / 01</span></div>
              <div className="portrait-image-wrap">
                <img src={ASSETS.portrait} alt="Portrait of Parakandla Bharath" className="portrait-image" />
              </div>
              <div className="portrait-caption">
                <div><strong>{PROFILE.name}</strong><span>{PROFILE.role}</span></div>
                <span className="portrait-mark">PB.</span>
              </div>
            </div>
            <div className="hero-orbit orbit-one" aria-hidden="true" />
            <div className="hero-orbit orbit-two" aria-hidden="true" />
          </div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap intro-strip-inner">
            <span>CORE JAVA</span><i>✳</i><span>BACKEND DEVELOPMENT</span><i>✳</i><span>REST API DESIGN</span><i>✳</i><span>CONTINUOUS LEARNING</span>
          </div>
        </section>

        <section id="about" className="section-wrap content-section reveal">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="about-layout">
            <h2>Curious by nature.<br /><em>Practical by design.</em></h2>
            <div className="about-copy">
              <p>{PROFILE.bio}</p>
              <p>{PROFILE.approach}</p>
              <div className="about-facts">
                <div><GraduationCap size={18} /><span>{PROFILE.educationSummary}</span></div>
                <div><BriefcaseBusiness size={18} /><span>Java Full-Stack Development Intern · IIIDT–Blackbucks</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-wrap content-section reveal">
          <div className="section-kicker">02 / TOOLKIT</div>
          <div className="section-heading">
            <h2>Tools I use to <em>build.</em></h2>
            <p>A practical toolkit developed through coursework, project work and regular practice.</p>
          </div>
          <div className="skills-grid">
            {SKILL_GROUPS.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <span className="card-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <p>{group.subtitle}</p>
                <div className="skill-tags">
                  {group.items.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section-wrap content-section reveal">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading projects-heading">
            <div><h2>Projects with a <em>purpose.</em></h2><p>Explore the code, implementation choices and current limitations.</p></div>
            <a className="inline-link" href={PROFILE.github} target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={16} /></a>
          </div>
          <div className="filter-row" aria-label="Filter projects">
            {PROJECT_CATEGORIES.map((category) => (
              <button
                className={activeCategory === category ? 'filter-chip active' : 'filter-chip'}
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.id}>
                {project.image ? (
                  <div className="project-image-wrap">
                    <img src={project.image} alt={project.imageAlt} loading="lazy" />
                  </div>
                ) : (
                  <div className="project-placeholder">
                    <span>{project.primaryLanguage}</span>
                    <strong>{project.title}</strong>
                    <small>{project.updatedLabel}</small>
                  </div>
                )}
                <div className="project-card-body">
                  <div className="project-topline"><span>{project.subtitle}</span><span>{project.updatedLabel}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="project-tags">
                    {project.stack.slice(0, 5).map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  {project.note && <p className="project-note"><strong>Current scope:</strong> {project.note}</p>}
                  {project.repoUrl && (
                    <a className="project-link" href={project.repoUrl} target="_blank" rel="noreferrer">
                      View source <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="journey" className="section-wrap content-section reveal">
          <div className="section-kicker">04 / JOURNEY</div>
          <div className="section-heading"><h2>Learning is <em>the work.</em></h2><p>Education and early professional experience.</p></div>
          <div className="timeline">
            {MILESTONES.map((milestone) => (
              <article className="timeline-item" key={milestone.id}>
                <div className="timeline-date">{milestone.period}</div>
                <div className="timeline-content">
                  <span className="timeline-kind">{milestone.kind}</span>
                  <h3>{milestone.title}</h3>
                  <p className="timeline-org">{milestone.org}</p>
                  <p>{milestone.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="education-summary">
            <span>ACADEMIC RESULT</span>
            <strong>{PROFILE.cgpa} <small>/ 10 CGPA</small></strong>
            <p>{PROFILE.graduation}</p>
          </div>
        </section>

        <section id="contact" className="section-wrap contact-section reveal">
          <div className="section-kicker">05 / CONTACT</div>
          <div className="contact-layout">
            <div>
              <p className="eyebrow">OPEN TO ENTRY-LEVEL OPPORTUNITIES</p>
              <h2>Let's build<br /><em>something useful.</em></h2>
              <p className="contact-description">Interested in Java backend or full-stack roles. I would be glad to connect and discuss opportunities.</p>
            </div>
            <div className="contact-links">
              <a href={PROFILE.mailto}><span><Mail size={18} /> EMAIL</span><strong>{PROFILE.email}</strong><ArrowUpRight size={17} /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><span><Linkedin size={18} /> LINKEDIN</span><strong>Connect professionally</strong><ArrowUpRight size={17} /></a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer"><span><Github size={18} /> GITHUB</span><strong>Explore my repositories</strong><ArrowUpRight size={17} /></a>
              <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer"><span><FileText size={18} /> RÉSUMÉ</span><strong>View / download PDF</strong><ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#top">PB<span>.</span></a>
        <span>Designed and built by {PROFILE.name}</span>
        <a href="#top">BACK TO TOP ↑</a>
        <small>© {new Date().getFullYear()} · React · TypeScript</small>
      </footer>
    </div>
  );
}
