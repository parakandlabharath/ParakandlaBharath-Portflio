import { useState } from 'react';
import { ArrowUpRight, Copy, Check, FileText, Github, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FloatingQuickBarProps {
  onOpenResume: () => void;
}

export function FloatingQuickBar({ onOpenResume }: FloatingQuickBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <aside
      aria-label="Quick Actions Bar"
      className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-2 rounded-full border border-white/20 bg-[#0F131D]/90 px-4 py-2.5 shadow-2xl backdrop-blur-md panel-fade-in"
    >
      <button
        type="button"
        onClick={onOpenResume}
        className="group inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
        title="View Resume"
      >
        <FileText className="h-3.5 w-3.5 text-[#60A5FA]" />
        <span>Resume</span>
      </button>

      <span aria-hidden="true" className="h-4 w-[1px] bg-white/20" />

      <a
        href={PROFILE.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
        title="GitHub Profile"
      >
        <Github className="h-3.5 w-3.5 text-[#FACC15]" />
        <span>GitHub</span>
        <ArrowUpRight className="h-3 w-3 text-white/50" />
      </a>

      <span aria-hidden="true" className="h-4 w-[1px] bg-white/20" />

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-blue-600 shadow-md"
        title="Copy Email Address"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-300" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Mail className="h-3.5 w-3.5" />
            <span>Copy Email</span>
          </>
        )}
      </button>
    </aside>
  );
}
