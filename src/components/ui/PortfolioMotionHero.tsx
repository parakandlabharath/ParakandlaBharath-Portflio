import { useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Menu, X } from 'lucide-react';
import './portfolio-motion-hero.css';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Toolkit', href: '#skills' },
  { label: 'Projects', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export default function PortfolioMotionHero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section className="pm-hero" id="top">
      <motion.div className="pm-scroll-progress" style={{ scaleX: progressScale }} />
      <header className="pm-nav">
        <a className="pm-brand" href="#top" aria-label="Parakandla Bharath home">PB<span>.</span></a>
        <button className="pm-menu-toggle" onClick={() => setMenuOpen(value => !value)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'pm-nav-links is-open' : 'pm-nav-links'} aria-label="Main navigation">
          {links.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
        </nav>
        <a className="pm-nav-cta" href="#contact">Let's connect <ArrowUpRight size={15} /></a>
      </header>

      <div className="pm-hero-inner">
        <div className="pm-hero-copy">
          <motion.div className="pm-availability" variants={reveal} initial="hidden" animate="visible">
            <span className="pm-status-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES
          </motion.div>
          <motion.p className="pm-kicker" variants={reveal} initial="hidden" animate="visible" transition={{ delay: 0.08 }}>JAVA BACKEND · FULL-STACK DEVELOPMENT</motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.075, delayChildren: 0.12 } } }}>
            <motion.span variants={reveal}>Building</motion.span>
            <motion.span variants={reveal}>with <em>logic.</em></motion.span>
            <motion.span variants={reveal}>Growing with <em>purpose.</em></motion.span>
          </motion.h1>
          <motion.p className="pm-intro" variants={reveal} initial="hidden" animate="visible" transition={{ delay: 0.42 }}>
            I'm Parakandla Bharath, a Java-focused developer interested in building practical backend services and full-stack applications.
          </motion.p>
          <motion.div className="pm-actions" variants={reveal} initial="hidden" animate="visible" transition={{ delay: 0.52 }}>
            <a className="pm-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="pm-secondary" href="#contact">Get in touch <ArrowDown size={15} /></a>
          </motion.div>
          <motion.div className="pm-socials" variants={reveal} initial="hidden" animate="visible" transition={{ delay: 0.62 }}>
            <a href="https://github.com/parakandlabharath" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
            <a href="https://linkedin.com/in/bharath-kumar-181316296/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
          </motion.div>
        </div>

        <motion.div className="pm-hero-art" initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 1, delay: 0.2 }}>
          <div className="pm-orbit pm-orbit-one"><span /></div>
          <div className="pm-orbit pm-orbit-two"><span /></div>
          <div className="pm-orbit pm-orbit-three" />
          <motion.div className="pm-code-card" animate={reduceMotion ? undefined : { y: [0, -8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
            <div className="pm-card-top"><span /><span /><span /><small>developer.java</small></div>
            <div className="pm-code-lines" aria-hidden="true">
              <i><b>01</b><span className="pm-purple">public class</span> <strong>Developer</strong> {'{'}</i>
              <i><b>02</b>  <span className="pm-purple">private</span> <span className="pm-blue">String</span> focus;</i>
              <i><b>03</b>  <span className="pm-purple">void</span> <span className="pm-yellow">build</span>() {'{'}</i>
              <i><b>04</b>    learn();</i>
              <i><b>05</b>    practice();</i>
              <i><b>06</b>    <span className="pm-green">keepImproving</span>();</i>
              <i><b>07</b>  {'}'}</i>
              <i><b>08</b> {'}'}</i>
            </div>
            <div className="pm-card-footer"><span className="pm-live-dot" /> ALWAYS LEARNING</div>
          </motion.div>
          <div className="pm-orbit-label pm-label-top">JAVA · SPRING BOOT</div>
          <div className="pm-orbit-label pm-label-bottom">BUILD / LEARN / REPEAT</div>
        </motion.div>
      </div>

      <div className="pm-hero-bottom"><span>PORTFOLIO — 2027</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={13} /></a><span>BASED IN INDIA</span></div>
    </section>
  );
}
