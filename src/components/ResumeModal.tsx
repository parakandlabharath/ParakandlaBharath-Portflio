import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  MILESTONES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const FEATURED_RESUME_PROJECTS = PROJECTS.filter((p) =>
  ['mana-suraksha', 'task-collaboration', 'pricepulse-india', 'agrivision', 'full-stack-calculator'].includes(
    p.id
  )
);

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="modal-fade-in fixed inset-0 z-[110] flex items-center justify-center bg-black/88 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-scale-in relative flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[24px] border border-white/15 bg-[#0B0D11] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B0D11] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#60A5FA]">
              <FileText className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h2
                id="resume-modal-title"
                className="font-display text-base font-bold tracking-tight text-white truncate"
              >
                {PROFILE.name} — Resume
              </h2>
              <p className="text-xs text-white/55 truncate">
                {PROFILE.role} · {PROFILE.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/15 px-3.5 text-xs font-medium text-white/85 transition-colors hover:border-white/40 hover:text-white whitespace-nowrap cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Email
                </>
              )}
            </button>
            <a
              href={PROFILE.resumeUrl}
              download="Parakandla_Bharath_Resume.pdf"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#2563EB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#050505] transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-[#3B82F6] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body: Crisp Rendered Resume Sheet + Recruiter Quick-Scan Sidebar */}
        <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12">
          <div className="overflow-y-auto bg-[#161920] p-4 sm:p-6 lg:col-span-8">
            <article className="mx-auto max-w-[720px] rounded-xl bg-white p-6 text-[#0A0A0A] shadow-xl sm:p-9">
              {/* Resume Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-200 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">
                    {PROFILE.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#2563EB]">
                    {PROFILE.role}
                  </p>
                </div>
                <div className="space-y-1 text-xs text-neutral-600 sm:text-right">
                  <p className="inline-flex items-center gap-1.5 sm:justify-end">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                    {PROFILE.location}
                  </p>
                  <p className="flex items-center gap-1.5 sm:justify-end">
                    <Mail className="h-3.5 w-3.5 text-[#2563EB]" />
                    {PROFILE.email}
                  </p>
                  <div className="flex items-center gap-3 pt-0.5 sm:justify-end">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0A0A0A] hover:text-[#2563EB] hover:underline"
                    >
                      GitHub
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0A0A0A] hover:text-[#2563EB] hover:underline"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className="mt-5">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                  Summary
                </h4>
                <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-700">
                  {PROFILE.bio}
                </p>
              </div>

              {/* Technical Skills */}
              <div className="mt-5 border-t border-neutral-100 pt-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                  Technical Skills
                </h4>
                <div className="mt-2 grid grid-cols-1 gap-2 text-[13px] sm:grid-cols-2">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.title}>
                      <span className="font-semibold text-[#0A0A0A]">
                        {group.title}:{' '}
                      </span>
                      <span className="text-neutral-700">
                        {group.items.join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience & Education */}
              <div className="mt-5 border-t border-neutral-100 pt-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                  Experience &amp; Education
                </h4>
                <div className="mt-2.5 space-y-3.5">
                  {MILESTONES.slice(0, 2).map((item) => (
                    <div key={item.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-[#0A0A0A]">
                          {item.title}
                        </p>
                        <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-[#2563EB]">
                        {item.org}
                      </p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-neutral-700">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Projects */}
              <div className="mt-5 border-t border-neutral-100 pt-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                  Selected Projects
                </h4>
                <div className="mt-2.5 space-y-3">
                  {FEATURED_RESUME_PROJECTS.map((project) => (
                    <div key={project.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-[13px] font-bold text-[#0A0A0A]">
                          {project.title}
                          <span className="ml-2 font-normal text-neutral-500">
                            ({project.stack.slice(0, 3).join(', ')})
                          </span>
                        </p>
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#2563EB] hover:underline"
                          >
                            Repo
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-neutral-700">
                        {project.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="mt-5 border-t border-neutral-100 pt-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                  Certifications
                </h4>
                <ul className="mt-2 space-y-1 text-[12.5px] text-neutral-700">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.id}>
                      <span className="font-semibold text-[#0A0A0A]">
                        {cert.title}
                      </span>{' '}
                      — {cert.issuer}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>

          <aside className="overflow-y-auto border-t border-white/10 bg-[#0E1117] p-6 lg:col-span-4 lg:border-l lg:border-t-0">
            <p className="text-xs font-semibold text-[#60A5FA]">
              Recruiter Quick Scan
            </p>
            <div className="mt-4 space-y-5 text-xs leading-relaxed text-white/75">
              <div>
                <p className="font-semibold text-white">Target Roles</p>
                <p className="mt-1">
                  Entry-level Java Backend, Spring Boot, or Full-Stack Software
                  Engineer.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="font-semibold text-white">Education</p>
                <p className="mt-1">{PROFILE.educationSummary}</p>
                <p className="mt-0.5 text-white/55 tabular-nums">
                  {PROFILE.graduation} · CGPA {PROFILE.cgpa}
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="font-semibold text-white">Internship</p>
                <p className="mt-1">
                  Java Full-Stack Development Intern · IIIDT–Blackbucks (May –
                  July 2023)
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="font-semibold text-white">Primary Stack</p>
                <p className="mt-1">
                  Core Java · Spring Boot · REST APIs · JPA · SQL · React ·
                  TypeScript · Node.js · Git
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="font-semibold text-white">
                  Certifications ({CERTIFICATIONS.length})
                </p>
                <ul className="mt-1.5 space-y-1 text-white/65">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.id}>· {cert.title}</li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-white/10 pt-4 text-[11px] text-white/50">
                Tip: This sheet reflects your latest portfolio details including
                Hyderabad, India and all 5 verified certifications. Update the
                bundled PDF file whenever you export a new revision.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
