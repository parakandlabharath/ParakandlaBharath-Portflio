import { useState } from 'react';
import {
  Braces,
  Calculator,
  Code2,
  GitBranch,
  Globe,
  Network,
  Terminal,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectCardVisualProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectCardVisual({ project, className = '' }: ProjectCardVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (project.visualVariant === 'image' && project.image && !imgError) {
    return (
      <div className={`relative aspect-[16/10] w-full overflow-hidden bg-[#14171D] ${className}`}>
        <img
          src={project.image}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-45"
        />
      </div>
    );
  }

  if (project.visualVariant === 'code-quest') {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden bg-[#FF5722] p-5 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between text-[#0A0A0A]">
          <span className="font-mono text-xs font-medium tracking-tight">Code Quest</span>
          <Code2 className="h-4 w-4 shrink-0" />
        </div>
        <div className="transition-transform duration-500 ease-out group-hover:translate-x-1.5">
          <p className="font-display text-[1.65rem] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#0A0A0A]">
            PRACTICE{' '}
            <br />
            BY BUILDING
          </p>
          <p className="mt-2 text-[11px] font-medium text-[#0A0A0A]/80">
            JavaScript challenges · Lessons · Leaderboard
          </p>
        </div>
      </div>
    );
  }

  if (project.visualVariant === 'word-notebook') {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden bg-[#F5F5F2] p-5 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between text-neutral-600">
          <span className="font-mono text-xs font-medium">Java 17 CLI</span>
          <Terminal className="h-4 w-4 shrink-0" />
        </div>
        <div className="rounded-xl bg-[#0D1015] p-3.5 font-mono text-[11px] leading-relaxed text-neutral-200 transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
          <p className="text-[#60A5FA]">&gt; word-notebook --report</p>
          <p className="mt-1 text-neutral-300">Saved entries: Noun · Verb</p>
          <p className="text-neutral-400">Status: NEW / LEARNED · File I/O</p>
        </div>
      </div>
    );
  }

  if (project.visualVariant === 'calculator') {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden bg-[#1D4ED8] p-5 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between text-white/90">
          <span className="font-mono text-xs">POST /api/calculate</span>
          <Calculator className="h-4 w-4 shrink-0" />
        </div>
        <div className="flex items-end justify-between gap-3">
          <p className="font-display text-[1.6rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-white whitespace-nowrap transition-transform duration-500 ease-out group-hover:translate-x-1">
            REST
            <br />
            + Spring
          </p>
          <div className="grid shrink-0 grid-cols-3 gap-1 rounded-xl bg-white/15 p-2 font-mono text-[11px] text-white transition-transform duration-500 ease-out group-hover:-translate-y-1">
            {['7', '8', '9', '4', '5', '6', '+', '−', '='].map((key) => (
              <span
                key={key}
                className="flex h-6 w-6 items-center justify-center rounded-md bg-white/15 font-semibold"
              >
                {key}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.visualVariant === 'portfolio') {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden bg-[#0B1120] p-5 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between gap-2 text-white/80">
          <span className="truncate font-mono text-[11px]">parakandla-bharath-portfolio</span>
          <Globe className="h-4 w-4 shrink-0 text-[#60A5FA]" />
        </div>
        <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3.5 transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
          <div className="flex items-center gap-2 border-b border-white/10 pb-2">
            <span className="font-display text-xs font-bold text-white">Bharath</span>
            <span className="ml-auto whitespace-nowrap font-mono text-[10px] text-[#60A5FA]">
              React · TS · Vite
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            <div className="col-span-2 h-9 rounded-lg bg-[#2563EB]" />
            <div className="h-9 rounded-lg bg-[#FACC15]" />
          </div>
        </div>
      </div>
    );
  }

  if (project.visualVariant === 'dsa-practice') {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden bg-[#0F1115] p-5 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between text-white/75">
          <span className="font-mono text-xs">DSA-Practice</span>
          <span className="font-mono text-xs text-[#60A5FA]">O(log n)</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-[1.4rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-white transition-transform duration-500 ease-out group-hover:translate-x-1">
            DATA
            <br />
            STRUCTURES
          </p>
          <svg
            aria-hidden="true"
            viewBox="0 0 110 76"
            className="h-16 w-[5.5rem] shrink-0 transition-transform duration-500 ease-out group-hover:scale-105"
          >
            <path
              d="M55 16 L26 42 M55 16 L84 42 M26 42 L12 64 M26 42 L40 64 M84 42 L70 64 M84 42 L98 64"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2"
            />
            <circle cx="55" cy="16" r="8" fill="#2563EB" />
            <circle cx="26" cy="42" r="7" fill="#FFFFFF" />
            <circle cx="84" cy="42" r="7" fill="#FFFFFF" />
            <circle cx="12" cy="64" r="5" fill="#FACC15" />
            <circle cx="40" cy="64" r="5" fill="rgba(255,255,255,0.55)" />
            <circle cx="70" cy="64" r="5" fill="rgba(255,255,255,0.55)" />
            <circle cx="98" cy="64" r="5" fill="#FACC15" />
          </svg>
        </div>
      </div>
    );
  }

  if (project.visualVariant === 'system-design') {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden bg-[#172033] p-5 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between gap-2 text-white/80">
          <span className="truncate font-mono text-xs">System-Design-Learning</span>
          <Network className="h-4 w-4 shrink-0 text-[#60A5FA]" />
        </div>
        <div className="space-y-2.5 transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-medium">
            <span className="rounded-md bg-white/10 px-2.5 py-1.5 text-white">Client</span>
            <span className="h-[1.5px] flex-1 bg-white/25" />
            <span className="rounded-md bg-[#2563EB] px-2.5 py-1.5 text-white">API</span>
            <span className="h-[1.5px] flex-1 bg-white/25" />
            <span className="rounded-md bg-[#FACC15] px-2.5 py-1.5 text-[#0A0A0A]">DB</span>
          </div>
          <p className="text-[11px] text-white/70">
            Load balancing · Stateless APIs · Caching
          </p>
        </div>
      </div>
    );
  }

  if (project.visualVariant === 'git-learning') {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden bg-[#16181D] p-5 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between text-white/80">
          <span className="font-mono text-xs">Git-Learning</span>
          <GitBranch className="h-4 w-4 shrink-0 text-[#FACC15]" />
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 transition-transform duration-500 ease-out group-hover:translate-x-1">
            <p className="font-display text-[1.45rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-white whitespace-nowrap">
              BRANCH
              <br />
              &amp; MERGE
            </p>
            <p className="mt-1.5 whitespace-nowrap font-mono text-[10px] text-white/60">
              main · feature · rebase
            </p>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 110 70"
            className="h-14 w-[5.5rem] shrink-0 transition-transform duration-500 ease-out group-hover:scale-105"
          >
            <path d="M12 52 H98" stroke="rgba(255,255,255,0.35)" strokeWidth="3" />
            <path
              d="M28 52 C40 52 40 20 56 20 H74 C86 20 86 52 98 52"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="3"
            />
            <circle cx="14" cy="52" r="5" fill="#FFFFFF" />
            <circle cx="28" cy="52" r="5" fill="#FFFFFF" />
            <circle cx="56" cy="20" r="5" fill="#FACC15" />
            <circle cx="74" cy="20" r="5" fill="#FACC15" />
            <circle cx="96" cy="52" r="5" fill="#2563EB" />
          </svg>
        </div>
      </div>
    );
  }

  if (project.visualVariant === 'java-basics') {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden bg-[#F4F3EE] p-5 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between text-neutral-600">
          <span className="font-mono text-xs">Java-Basics-Practice</span>
          <Braces className="h-4 w-4 shrink-0 text-[#0A0A0A]" />
        </div>
        <div className="transition-transform duration-500 ease-out group-hover:translate-x-1">
          <p className="font-display text-[1.5rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#0A0A0A]">
            CORE JAVA
            <br />
            FUNDAMENTALS
          </p>
          <p className="mt-2 text-[11px] font-medium text-neutral-600">
            OOP · Collections · Interfaces · Threads
          </p>
        </div>
      </div>
    );
  }

  if (project.visualVariant === 'java-interface') {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden bg-[#FACC15] p-5 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between text-[#0A0A0A]">
          <span className="font-mono text-xs font-medium">Java-Interface-Addition</span>
          <Code2 className="h-4 w-4 shrink-0" />
        </div>
        <div className="rounded-xl bg-[#0A0A0A] p-3.5 font-mono text-[11px] leading-relaxed text-white transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
          <p className="text-[#60A5FA]">interface Addition {'{'}</p>
          <p className="pl-4 text-neutral-200">int add(int a, int b);</p>
          <p className="text-[#60A5FA]">{'}'}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#17191F] via-[#1E293B] to-[#0F172A] p-6 flex flex-col justify-end ${className}`}
    >
      <p className="font-display text-2xl font-bold text-white">{project.title}</p>
      <p className="mt-1 text-xs text-white/70">{project.subtitle}</p>
    </div>
  );
}
