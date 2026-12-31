import { useState } from "react";
import { ArrowRight, ArrowUpRight, Image as ImageIcon, Clapperboard, Zap, Github, Menu, X } from "lucide-react";
import "./hero-and-recorder.css";

type Mode = "Instant Mode" | "Studio Mode" | "Screenshot Mode";

export default function HeroAndRecorder() {
  const [mode, setMode] = useState<Mode>("Instant Mode");
  const [menuOpen, setMenuOpen] = useState(false);
  const modes: { label: Mode; icon: typeof Zap }[] = [
    { label: "Instant Mode", icon: Zap },
    { label: "Studio Mode", icon: Clapperboard },
    { label: "Screenshot Mode", icon: ImageIcon },
  ];
  return <section className="hero-and-recorder-root">
    <header className="cap-nav">
      <a className="cap-brand" href="#top" aria-label="Cap home"><span className="cap-mark">C</span><span>Cap</span></a>
      <button className="cap-mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "cap-links is-open" : "cap-links"}>
        <a href="#agents">Agents</a><a href="#infra">Infra</a><a href="#testimonials">Testimonials</a>
        <a href="#help">Help <span className="cap-chevron">⌄</span></a><a href="#about">About</a><a href="#blog">Blog</a><a href="#pricing">Pricing</a>
      </nav>
      <div className="cap-nav-actions"><a className="cap-github" href="https://github.com" target="_blank" rel="noreferrer"><Github/> GitHub (25.7k)</a><a className="cap-login" href="#login">Log in</a><a className="cap-signup" href="#signup">Sign Up</a><a className="cap-download" href="#download">Download</a></div>
    </header>
    <div className="cap-hero-panel" id="top">
      <div className="cap-cloud cap-cloud-a"/><div className="cap-cloud cap-cloud-b"/><div className="cap-cloud cap-cloud-c"/>
      <a className="cap-announcement" href="#infra"><span>New</span> Introducing Cap Infra <small>Read the post</small><ArrowRight/></a>
      <div className="cap-mode-switch" role="tablist" aria-label="Recording mode">
        {modes.map(({label,icon:Icon}) => <button key={label} role="tab" aria-selected={mode===label} className={mode===label?"active":""} onClick={()=>setMode(label)}><Icon/> {label}</button>)}
      </div>
      <span className="cap-click-hint">Click me 👀</span>
      <h1>The open source screen recorder<br/><em>for everyone.</em></h1>
      <p className="cap-hero-description">Record your screen, then share it as a link the moment<br className="cap-desktop-break"/> you stop or polish it in the built-in editor. Trusted<br className="cap-desktop-break"/> by 100,000+ teams and creators, and free to start.</p>
      <div className="cap-hero-actions"><a href="#download" className="cap-primary-action">Download Cap <ArrowUpRight/></a><a href="#learn" className="cap-secondary-action">Learn more <ArrowRight/></a></div>
      <div className="cap-recorder-preview" aria-label={mode + " preview"}>
        <div className="cap-preview-top"><span className="cap-window-dot"/><span className="cap-window-dot"/><span className="cap-window-dot"/> <b>{mode}</b><span className="cap-preview-status">● Ready to record</span></div>
        <div className="cap-preview-screen"><div className="cap-preview-orb"/><div className="cap-preview-card"><span className="cap-preview-pill">CAP</span><strong>{mode==="Instant Mode"?"Record instantly.":mode==="Studio Mode"?"Polish every detail.":"Capture any moment."}</strong><small>Screen · Camera · Audio</small></div></div>
        <div className="cap-preview-controls"><span>◉</span><span>00:00</span><span className="cap-record-button"/></div>
      </div>
    </div>
  </section>;
}