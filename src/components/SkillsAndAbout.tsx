import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  Layers,
  Layout,
  MapPin,
  Server,
  X,
} from 'lucide-react';
import { ASSETS, PROFILE, PROJECTS, SKILL_GROUPS, type SkillGroup } from '../data/portfolioData';
import { usePrefersReducedMotion, useScrollProgress } from '../hooks/useScrollMotion';
import { countProjectsMatchingSkill } from '../utils/portfolioLogic';
import { Reveal } from './Reveal';

type AboutTab = 'about' | 'education' | 'internship';
type SkillFilter = 'all' | 'dark' | 'cobalt' | 'light' | 'mustard';

interface SkillsAndAboutProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
  onBrowseSkill: (skill: string) => void;
}

const SKILL_FILTERS: {
  id: SkillFilter;
  label: string;
  Icon: typeof Layers;
}[] = [
  { id: 'all', label: 'All', Icon: Layers },
  { id: 'dark', label: 'Languages', Icon: Code2 },
  { id: 'cobalt', label: 'Backend', Icon: Server },
  { id: 'light', label: 'Frontend', Icon: Layout },
  { id: 'mustard', label: 'Database & Tools', Icon: Database },
];

function getSkillPillClasses(
  accent: SkillGroup['accent'],
  isSelected: boolean
): string {
  if (accent === 'dark') {
    return `skill-pill skill-pill-dark inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-[#60A5FA] ${
      isSelected
        ? 'border-[#60A5FA] bg-[#2563EB] text-white'
        : 'border-white/15 bg-white/[0.06] text-white/90 hover:border-[#60A5FA]/70 hover:bg-white/[0.14] hover:text-white'
    }`;
  }
  if (accent === 'cobalt') {
    return `skill-pill skill-pill-cobalt inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
      isSelected
        ? 'border-white bg-white text-[#1D4ED8]'
        : 'border-white/25 bg-white/12 text-white hover:border-white/75 hover:bg-white/22'
    }`;
  }
  if (accent === 'mustard') {
    return `skill-pill skill-pill-mustard inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A0A0A] ${
      isSelected
        ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#FACC15]'
        : 'border-[#0A0A0A]/20 bg-[#0A0A0A]/[0.07] text-[#0A0A0A] hover:border-[#0A0A0A]/60 hover:bg-[#0A0A0A]/[0.14]'
    }`;
  }
  return `skill-pill skill-pill-light inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
    isSelected
      ? 'border-[#2563EB] bg-[#2563EB] text-white'
      : 'border-neutral-200 bg-white text-neutral-800 hover:border-[#2563EB]/60 hover:text-[#1D4ED8]'
  }`;
}

export function SkillsAndAbout({
  selectedSkill,
  onSelectSkill: setSelectedSkill,
  onBrowseSkill,
}: SkillsAndAboutProps) {
  const headlineRef = useRef<HTMLDivElement>(null);
  const mosaicRef = useRef<HTMLElement>(null);
  const aboutFrameRef = useRef<HTMLDivElement>(null);
  const headlineProgress = useScrollProgress(headlineRef);
  const mosaicProgress = useScrollProgress(mosaicRef);
  const aboutProgress = useScrollProgress(aboutFrameRef);
  const reducedMotion = usePrefersReducedMotion();
  const [aboutTab, setAboutTab] = useState<AboutTab>('about');
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');

  const isCardDimmed = (accent: SkillGroup['accent']) =>
    skillFilter !== 'all' && skillFilter !== accent;

  const isCardFocused = (accent: SkillGroup['accent']) =>
    skillFilter === accent;

  const selectedSkillCount = selectedSkill
    ? countProjectsMatchingSkill(PROJECTS, selectedSkill)
    : 0;

  const drift = reducedMotion ? 0 : (headlineProgress - 0.5) * 130;
  const emblemRotate = reducedMotion ? 0 : (headlineProgress - 0.5) * 48;
  const colShiftUp = reducedMotion ? 0 : (mosaicProgress - 0.5) * -52;
  const colShiftDown = reducedMotion ? 0 : (mosaicProgress - 0.5) * 52;
  const aboutEnter = Math.min(aboutProgress * 1.6, 1);
  const aboutScale = reducedMotion ? 1 : 0.955 + aboutEnter * 0.045;
  const aboutLift = reducedMotion ? 0 : (1 - aboutEnter) * 26;
  const portraitParallax = reducedMotion ? 0 : (aboutProgress - 0.5) * -22;
  const portraitTabScale =
    aboutTab === 'education' ? 1.13 : aboutTab === 'internship' ? 1.11 : 1.08;
  const portraitTabPosition =
    aboutTab === 'education'
      ? '50% 4%'
      : aboutTab === 'internship'
        ? '48% 6%'
        : '50% 2%';

  return (
    <div className="bg-white text-[#0A0A0A]">
      {/* Giant Kinetic Typography Section mirroring Salient "ENCHANT YOUR AUDIENCE" */}
      <div
        ref={headlineRef}
        className="overflow-hidden border-b border-neutral-100 py-10 sm:py-14 lg:py-16"
      >
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="space-y-1 sm:space-y-2 select-none" aria-label="Engineer Clean Systems">
            <div
              className="flex items-center justify-center gap-4 sm:gap-8"
              style={{
                transform: `translate3d(${drift * -0.8}px, 0, 0)`,
                willChange: 'transform',
              }}
            >
              <span className="font-display text-[clamp(3rem,10.5vw,9.25rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#0A0A0A]">
                ENGINEER
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                className="h-10 w-10 shrink-0 text-[#2563EB] sm:h-16 sm:w-16 lg:h-20 lg:w-20"
                style={{
                  transform: `rotate(${emblemRotate.toFixed(1)}deg)`,
                  willChange: 'transform',
                }}
              >
                <path fill="currentColor" d="M32 6 58 26 42 58 22 44 6 24Z" />
              </svg>
            </div>
            <div
              className="flex items-center justify-end pr-4 sm:pr-16"
              style={{
                transform: `translate3d(${drift * 0.9}px, 0, 0)`,
                willChange: 'transform',
              }}
            >
              <span className="font-display text-[clamp(3rem,10.5vw,9.25rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#0A0A0A]">
                CLEAN
              </span>
            </div>
            <div
              className="flex items-center justify-start pl-2 sm:pl-12"
              style={{
                transform: `translate3d(${drift * -0.6}px, 0, 0)`,
                willChange: 'transform',
              }}
            >
              <span className="font-display text-[clamp(3rem,10.5vw,9.25rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#0A0A0A]">
                SYSTEMS
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Split-Screen Core Stack Mosaic mirroring Salient "Template library" */}
      <section
        id="skills"
        ref={mosaicRef}
        className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10 lg:py-16"
      >
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Counter-Scrolling 2-Column Editorial Skill & Visual Mosaic */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 py-2">
            <div
              className="flex flex-col gap-4"
              style={{
                transform: `translate3d(0, ${colShiftUp}px, 0)`,
                willChange: 'transform',
              }}
            >
              <div
                className={`rounded-2xl bg-[#0A0A0A] p-6 text-white transition-all duration-300 hover:-translate-y-1 ${
                  isCardDimmed('dark') ? 'opacity-40 scale-[0.98]' : 'opacity-100'
                } ${isCardFocused('dark') ? 'ring-2 ring-[#2563EB] shadow-[0_18px_42px_rgba(37,99,235,0.22)]' : ''}`}
              >
                <div className="flex items-center gap-2 text-xs font-medium text-white/65">
                  <Code2 className="h-3.5 w-3.5 text-[#60A5FA]" />
                  <span>01 · Languages</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                  {SKILL_GROUPS[0].title}
                </h3>
                <p className="mt-1.5 text-xs text-white/70">{SKILL_GROUPS[0].subtitle}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SKILL_GROUPS[0].items.map((item) => {
                    const active = selectedSkill === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        data-selected={active}
                        aria-pressed={active}
                        onClick={() => setSelectedSkill(active ? null : item)}
                        className={getSkillPillClasses('dark', active)}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="group overflow-hidden rounded-2xl border border-neutral-200 bg-[#F7F8FA]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={ASSETS.agrivision}
                    alt="Botanical macro visual from AGRIVISION project"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4">
                  <p className="font-display text-sm font-bold text-[#0A0A0A]">AGRIVISION</p>
                  <p className="mt-0.5 text-xs text-neutral-600">Gemini API · 38 classes</p>
                </div>
              </div>

              <div
                className={`rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-6 transition-all duration-300 hover:-translate-y-1 ${
                  isCardDimmed('light') ? 'opacity-40 scale-[0.98]' : 'opacity-100'
                } ${isCardFocused('light') ? 'ring-2 ring-[#2563EB] shadow-[0_18px_42px_rgba(37,99,235,0.16)]' : ''}`}
              >
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                  <Layout className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>03 · Interfaces</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0A0A]">
                  {SKILL_GROUPS[2].title}
                </h3>
                <p className="mt-1.5 text-xs text-neutral-600">{SKILL_GROUPS[2].subtitle}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SKILL_GROUPS[2].items.map((item) => {
                    const active = selectedSkill === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        data-selected={active}
                        aria-pressed={active}
                        onClick={() => setSelectedSkill(active ? null : item)}
                        className={getSkillPillClasses('light', active)}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              className="flex flex-col gap-4 sm:mt-6"
              style={{
                transform: `translate3d(0, ${colShiftDown}px, 0)`,
                willChange: 'transform',
              }}
            >
              <div
                className={`rounded-2xl bg-[#2563EB] p-6 text-white transition-all duration-300 hover:-translate-y-1 ${
                  isCardDimmed('cobalt') ? 'opacity-40 scale-[0.98]' : 'opacity-100'
                } ${isCardFocused('cobalt') ? 'ring-2 ring-[#0A0A0A] shadow-[0_18px_42px_rgba(37,99,235,0.34)]' : ''}`}
              >
                <div className="flex items-center gap-2 text-xs font-medium text-white/85">
                  <Server className="h-3.5 w-3.5 text-white" />
                  <span>02 · Server-side</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                  {SKILL_GROUPS[1].title}
                </h3>
                <p className="mt-1.5 text-xs text-white/85">{SKILL_GROUPS[1].subtitle}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SKILL_GROUPS[1].items.map((item) => {
                    const active = selectedSkill === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        data-selected={active}
                        aria-pressed={active}
                        onClick={() => setSelectedSkill(active ? null : item)}
                        className={getSkillPillClasses('cobalt', active)}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={ASSETS.taskCollab}
                    alt="Layered studio cards representing Task Collaboration"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4">
                  <p className="font-display text-sm font-bold text-[#0A0A0A]">
                    Task Collaboration
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-600">WebSockets · Express</p>
                </div>
              </div>

              <div
                className={`rounded-2xl bg-[#FACC15] p-6 text-[#0A0A0A] transition-all duration-300 hover:-translate-y-1 ${
                  isCardDimmed('mustard') ? 'opacity-40 scale-[0.98]' : 'opacity-100'
                } ${isCardFocused('mustard') ? 'ring-2 ring-[#0A0A0A] shadow-[0_18px_42px_rgba(250,204,21,0.45)]' : ''}`}
              >
                <div className="flex items-center gap-2 text-xs font-medium text-[#0A0A0A]/75">
                  <Database className="h-3.5 w-3.5 text-[#0A0A0A]" />
                  <span>04 · Persistence</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                  {SKILL_GROUPS[3].title}
                </h3>
                <p className="mt-1.5 text-xs text-[#0A0A0A]/75">{SKILL_GROUPS[3].subtitle}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SKILL_GROUPS[3].items.map((item) => {
                    const active = selectedSkill === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        data-selected={active}
                        aria-pressed={active}
                        onClick={() => setSelectedSkill(active ? null : item)}
                        className={getSkillPillClasses('mustard', active)}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Sticky Editorial Copy & Philosophy Card */}
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:pl-6">
            <Reveal>
              <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl [text-wrap:balance]">
                Core stack, plainly listed
              </h2>
              <p className="mt-4 text-[15px] leading-[1.6] text-neutral-600">
                Real technologies from my repositories. Filter a category or click
                any pill to jump straight to matching projects.
              </p>

              {/* Category Filter Controls with Crisp Icons */}
              <div
                role="tablist"
                aria-label="Filter skill categories"
                className="mt-7 flex flex-wrap gap-2"
              >
                {SKILL_FILTERS.map(({ id, label, Icon }) => {
                  const active = skillFilter === id;
                  return (
                    <button
                      key={id}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setSkillFilter(id)}
                      className={`skill-pill skill-pill-light inline-flex min-h-[38px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                        active
                          ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white shadow-[0_6px_18px_rgba(37,99,235,0.22)]'
                          : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-[#2563EB]/60 hover:bg-white hover:text-[#2563EB]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              {selectedSkill && (
                <div
                  role="status"
                  className="panel-fade-in mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#2563EB]/20 bg-[#2563EB]/[0.05] px-4 py-2.5 text-xs text-neutral-800"
                >
                  <span className="tabular-nums">
                    <strong className="font-semibold text-[#0A0A0A]">
                      {selectedSkill}
                    </strong>{' '}
                    appears in {selectedSkillCount}{' '}
                    {selectedSkillCount === 1 ? 'project' : 'projects'}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    {selectedSkillCount > 0 && (
                      <button
                        type="button"
                        onClick={() => onBrowseSkill(selectedSkill)}
                        className="font-semibold text-[#2563EB] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        Browse in Projects
                      </button>
                    )}
                    <button
                      type="button"
                      aria-label="Clear selected technology"
                      onClick={() => setSelectedSkill(null)}
                      className="rounded-full p-1 text-neutral-500 transition-colors hover:bg-neutral-200/70 hover:text-[#0A0A0A]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </Reveal>

            <Reveal delayMs={120}>
              <div className="mt-10 rounded-2xl border border-neutral-200 bg-white p-7 shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-transform duration-300 hover:-translate-y-1">
                <p className="text-[15px] leading-[1.65] text-neutral-800">
                  &ldquo;{PROFILE.approach}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3.5">
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-[#2563EB]/15 transition-transform duration-300 hover:scale-105 bg-[#EAEAF2]">
                    <img
                      src={ASSETS.portrait}
                      alt={`Portrait of ${PROFILE.name}`}
                      className="h-full w-full object-cover object-[50%_12%] scale-[1.12] origin-top"
                    />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#0A0A0A]">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs text-neutral-500">
                      B.Tech CSE · April 2026 · CGPA 7.60
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vibrant Cobalt-Framed About Section mirroring Salient "Visual page builder" */}
      <section
        id="about"
        className="mx-auto max-w-[1320px] px-6 py-10 lg:px-10 lg:py-16"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Electric Cobalt Framed Interactive Profile Card */}
          <div
            ref={aboutFrameRef}
            className="lg:col-span-7"
            style={{
              transform: `translate3d(0, ${aboutLift.toFixed(1)}px, 0) scale(${aboutScale.toFixed(3)})`,
              willChange: 'transform',
            }}
          >
            <div className="rounded-[28px] bg-[#2563EB] p-5 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(37,99,235,0.22)]">
              <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
                {/* Browser Frame Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 px-5 py-3">
                  <span className="font-display text-sm font-bold text-[#0A0A0A]">
                    {PROFILE.name}
                  </span>
                  <div
                    role="tablist"
                    aria-label="Profile overview tabs"
                    className="flex items-center gap-1 rounded-lg bg-neutral-100 p-1"
                  >
                    {(
                      [
                        { id: 'about', label: 'About' },
                        { id: 'education', label: 'Education' },
                        { id: 'internship', label: 'Internship' },
                      ] as const
                    ).map((tab) => {
                      const active = aboutTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          role="tab"
                          aria-selected={active}
                          type="button"
                          onClick={() => setAboutTab(tab.id)}
                          className={`rounded-md px-3 py-1 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                            active
                              ? 'bg-white text-[#0A0A0A] shadow-sm'
                              : 'text-neutral-600 hover:text-[#0A0A0A]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Inner Profile Content */}
                <div className="grid grid-cols-1 items-stretch sm:grid-cols-12">
                  <div className="about-portrait-frame group relative min-h-[300px] sm:min-h-[340px] bg-[#ECEAF4] sm:col-span-5">
                    <div
                      className="h-full w-full"
                      style={{
                        transform: `translate3d(0, ${portraitParallax.toFixed(1)}px, 0)`,
                        willChange: 'transform',
                      }}
                    >
                      <img
                        src={ASSETS.portrait}
                        alt={`Portrait of ${PROFILE.name}`}
                        style={{
                          objectPosition: portraitTabPosition,
                          transform: `scale(${reducedMotion ? 1.08 : portraitTabScale})`,
                        }}
                        className="about-portrait-img h-full w-full object-cover origin-center group-hover:!scale-[1.15]"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D4ED8]/18 via-transparent to-white/10 transition-opacity duration-500 group-hover:opacity-60"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/40 to-transparent"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                    <div key={aboutTab} className="panel-fade-in">
                      {aboutTab === 'about' && (
                        <div>
                          <p className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A]">
                            Backend clarity, built one layer at a time.
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                            {PROFILE.bio}
                          </p>
                        </div>
                      )}
                      {aboutTab === 'education' && (
                        <div>
                          <p className="text-xs font-semibold text-[#2563EB]">
                            {PROFILE.graduation}
                          </p>
                          <p className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0A0A0A]">
                            B.Tech in Computer Science &amp; Engineering
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                            K K R &amp; K S R Institute of Technology and Sciences,
                            Vinjanampadu, Andhra Pradesh. Graduated April 2026 with a
                            CGPA of 7.60. Coursework covered Data Structures &amp;
                            Algorithms, OS, DBMS, Computer Networks, and Software
                            Engineering.
                          </p>
                        </div>
                      )}
                      {aboutTab === 'internship' && (
                        <div>
                          <p className="text-xs font-semibold text-[#2563EB]">
                            May – July 2023
                          </p>
                          <p className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0A0A0A]">
                            Java Full-Stack Development Intern
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                            IIIDT–Blackbucks · Andhra Pradesh, India. Worked hands-on
                            with Java full-stack development, REST API integration,
                            server-side request handling, and debugging across client
                            and server components.
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600">
                        <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                        {PROFILE.location}
                      </span>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                      >
                        LinkedIn
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Copy & Key Foundations */}
          <Reveal delayMs={120} className="lg:col-span-5">
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl [text-wrap:balance]">
              Built for reliability
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-neutral-600">
              Clean, testable code from SQL schema and REST endpoints to React UIs.
            </p>
            <ul className="mt-6 space-y-2.5 text-[14px] text-neutral-800">
              {[
                'Core Java, OOP abstraction & JUnit edge-case tests',
                'Spring Boot REST APIs with structured JSON contracts',
                'React & TypeScript interfaces with real state flows',
                'Relational SQL fundamentals & clear Git history',
                'Transparent docs for live features vs. prototypes',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
