import { useRef, useState } from 'react';
import { ArrowUpRight, Layers, Server, ShieldCheck, Sprout, Workflow } from 'lucide-react';
import { ASSETS, PROFILE, PROJECTS, type ProjectItem } from '../data/portfolioData';
import { LigatureMelt } from './ui/text-ligature-melt';
import { usePrefersReducedMotion, useScrollProgress } from '../hooks/useScrollMotion';

interface HeroWorkbenchProps {
  onSelectProject: (project: ProjectItem) => void;
}

const WORKBENCH_IDS = ['mana-suraksha', 'task-collaboration', 'agrivision'] as const;

export function HeroWorkbench({ onSelectProject }: HeroWorkbenchProps) {
  const [activeId, setActiveId] = useState<(typeof WORKBENCH_IDS)[number]>('mana-suraksha');
  const [activeLayerIndex, setActiveLayerIndex] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useScrollProgress(frameRef);
  const reducedMotion = usePrefersReducedMotion();

  const activeProject =
    PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  const handleSwitchProject = (id: (typeof WORKBENCH_IDS)[number]) => {
    setActiveId(id);
    setActiveLayerIndex(0);
  };

  const visualSrc =
    activeId === 'mana-suraksha'
      ? ASSETS.manaSuraksha
      : activeId === 'task-collaboration'
      ? ASSETS.taskCollab
      : ASSETS.agrivision;

  const enterProgress = Math.min(scrollProgress * 1.45, 1);
  const liftOffset = reducedMotion ? 0 : (1 - enterProgress) * 34;
  const frameScale = reducedMotion ? 1 : 0.945 + enterProgress * 0.055;
  const tiltDeg = reducedMotion ? 0 : (1 - enterProgress) * 9;

  const getTabIcon = (id: (typeof WORKBENCH_IDS)[number]) => {
    if (id === 'mana-suraksha') return <ShieldCheck className="h-3.5 w-3.5 shrink-0" />;
    if (id === 'task-collaboration') return <Workflow className="h-3.5 w-3.5 shrink-0" />;
    return <Sprout className="h-3.5 w-3.5 shrink-0" />;
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#050505] text-white pt-10 sm:pt-16 lg:pt-20"
    >
      {/* Rich cobalt-blue radial glow matching Salient reference hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[-120px] h-[720px]"
        style={{
          background:
            'radial-gradient(62% 58% at 54% 18%, rgba(28, 78, 255, 0.72) 0%, rgba(11, 28, 130, 0.44) 38%, rgba(5, 5, 5, 0) 76%)',
        }}
      />

      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 items-end gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 panel-fade-in">
            <h1 className="font-display text-[clamp(2.5rem,5.8vw,5.25rem)] font-bold leading-[1.03] tracking-[-0.035em] text-white [text-wrap:balance]">
              <LigatureMelt text="Backend systems" className="text-inherit" />
              <br />
              <LigatureMelt text="with clear craft" className="text-inherit" />
            </h1>
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/75 px-7 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-[1px] hover:border-white hover:bg-white hover:text-[#050505] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                Explore Projects
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[46px] items-center gap-1.5 px-2 text-sm font-medium text-white/80 transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                GitHub Profile
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div
            className="lg:col-span-5 lg:pb-2 panel-fade-in"
            style={{ animationDelay: '90ms' }}
          >
            <div className="flex flex-row items-center gap-4 sm:gap-5">
              <div className="min-w-0 flex-1">
                <p className="max-w-[40ch] text-[15px] leading-[1.55] text-white/88 sm:text-[16px]">
                  {PROFILE.name} — Java backend &amp; full-stack developer building
                  APIs and web apps with Core Java, Spring Boot, React &amp; TypeScript.
                </p>
                <div className="mt-3.5 sm:mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-medium text-white/70 tabular-nums">
                  <span>B.Tech CSE · April 2026</span>
                  <span aria-hidden="true">/</span>
                  <span>CGPA 7.60</span>
                  <span aria-hidden="true">/</span>
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <a
                href="#about"
                aria-label="Jump to About Parakandla Bharath"
                className="about-portrait-frame group relative h-48 w-40 sm:h-56 sm:w-48 shrink-0 overflow-hidden rounded-3xl bg-[#0B1120] shadow-[0_24px_60px_rgba(37,99,235,0.48)] transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <img
                  src={ASSETS.portrait}
                  alt="Portrait of Parakandla Bharath"
                  className="about-portrait-img h-full w-full object-cover object-[50%_4%] scale-[1.08] origin-center transition-transform duration-700 group-hover:scale-[1.14]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-85"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Rising Interactive Architecture Workbench Frame */}
        <div
          ref={frameRef}
          className="mt-10 sm:mt-12 lg:mt-14 pb-0"
          style={{
            transform: `perspective(1400px) rotateX(${tiltDeg.toFixed(2)}deg) translate3d(0, ${liftOffset.toFixed(1)}px, 0) scale(${frameScale.toFixed(3)})`,
            transformOrigin: '50% 100%',
            willChange: 'transform',
          }}
        >
          <div className="rounded-t-[20px] border border-b-0 border-white/15 bg-[#111318] shadow-[0_-24px_80px_rgba(37,99,235,0.22)] overflow-hidden">
            {/* Workbench Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B0D11] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2 overflow-x-auto">
                <span className="mr-2 hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 whitespace-nowrap shrink-0">
                  <Server className="h-3.5 w-3.5 text-[#3B82F6]" />
                  Project Workbench
                </span>
                <div
                  role="tablist"
                  aria-label="Featured architecture previews"
                  className="flex items-center gap-1 rounded-lg bg-white/5 p-1"
                >
                  {WORKBENCH_IDS.map((id) => {
                    const proj = PROJECTS.find((p) => p.id === id)!;
                    const active = activeId === id;
                    return (
                      <button
                        key={id}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => handleSwitchProject(id)}
                        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                          active
                            ? 'bg-[#2563EB] text-white'
                            : 'text-white/70 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {getTabIcon(id)}
                        {proj.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                className="group inline-flex items-center gap-1.5 rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-[#050505] transition-colors hover:bg-blue-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
              >
                Inspect Case Study
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            {/* Workbench 3-Pane Layout */}
            <div key={activeId} className="grid grid-cols-1 lg:grid-cols-12 panel-fade-in">
              {/* Left Pane: Layer Tree */}
              <div className="border-b border-white/10 bg-[#14171D] p-4 lg:col-span-3 lg:border-b-0 lg:border-r">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-white/80">
                  <Layers className="h-3.5 w-3.5 text-[#3B82F6]" />
                  <span>Architecture Layers</span>
                </div>
                <div className="space-y-1">
                  {activeProject.architectureLayers.map((item, idx) => {
                    const selected = activeLayerIndex === idx;
                    return (
                      <button
                        key={item.layer}
                        type="button"
                        onClick={() => setActiveLayerIndex(idx)}
                        className={`w-full rounded-lg px-3 py-2 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                          selected
                            ? 'bg-[#2563EB]/20 text-white translate-x-0.5'
                            : 'text-white/70 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2 text-xs font-medium">
                          <span className="font-mono text-[11px] text-[#60A5FA] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span className="truncate">{item.layer}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Center Pane: Rich Editorial Preview */}
              <div className="relative min-h-[260px] bg-white lg:col-span-6 overflow-hidden">
                <div className="grid h-full grid-cols-1 sm:grid-cols-12">
                  <div className="flex flex-col justify-between bg-[#F7F8FA] p-6 sm:col-span-5">
                    <div>
                      <p className="text-xs font-medium text-neutral-500 tabular-nums">
                        Project {activeProject.index}
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#0A0A0A]">
                        {activeProject.title}
                      </h2>
                      <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                        {activeProject.summary}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-neutral-200 pt-3">
                      <p className="text-[11px] font-medium text-neutral-500">
                        {activeProject.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="relative min-h-[220px] sm:col-span-7 overflow-hidden bg-[#0D1117]">
                    <img
                      src={visualSrc}
                      alt={activeProject.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                    />
                    <div
                      key={activeLayerIndex}
                      className="absolute bottom-4 left-4 right-4 panel-fade-in"
                    >
                      <p className="font-mono text-[11px] text-white/80">
                        Selected layer · 0{activeLayerIndex + 1}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {activeProject.architectureLayers[activeLayerIndex]?.layer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Pane: Layer Inspector */}
              <div className="border-t border-white/10 bg-[#14171D] p-5 lg:col-span-3 lg:border-t-0 lg:border-l">
                <p className="text-xs font-semibold text-white/85">Module Details</p>
                <div
                  key={`${activeId}-${activeLayerIndex}`}
                  className="mt-4 rounded-xl bg-white/[0.04] p-4 border border-white/10 panel-fade-in"
                >
                  <p className="font-mono text-[11px] text-[#60A5FA] tabular-nums">
                    Layer 0{activeLayerIndex + 1}
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-white">
                    {activeProject.architectureLayers[activeLayerIndex]?.layer}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    {activeProject.architectureLayers[activeLayerIndex]?.detail}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold text-white/75">Stack</p>
                  <p className="mt-2 text-xs leading-relaxed text-white/65">
                    {activeProject.stack.join(' · ')}
                  </p>
                </div>

                {activeProject.note && (
                  <p className="mt-4 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-amber-300/90">
                    {activeProject.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
