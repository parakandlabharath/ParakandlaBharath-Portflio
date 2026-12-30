import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  GitCommitHorizontal,
  GitFork,
  Star,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { useGitHubRepoCommits } from '../hooks/useGitHubStats';
import { formatRelativeDate, type GitHubRepoStats } from '../utils/githubStats';
import { ProjectCardVisual } from './ProjectCardVisual';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  repoStats?: GitHubRepoStats;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

export function ProjectLightbox({
  project,
  repoStats,
  onClose,
  onNavigate,
}: ProjectLightboxProps) {
  const { commits, loading: commitsLoading } = useGitHubRepoCommits(
    project?.repoName
  );
  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onNavigate(-1);
      if (event.key === 'ArrowRight') onNavigate(1);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="modal-fade-in fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-scale-in relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[24px] bg-[#0B0D11] text-white shadow-2xl border border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0B0D11] px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/70 tabular-nums">
            <span>Project {project.index}</span>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
            {project.repoName && (
              <>
                <span aria-hidden="true">/</span>
                <span className="hidden sm:inline font-mono text-white/60">
                  {project.repoName}
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              aria-label="Previous project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate(1)}
              aria-label="Next project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#050505] transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div key={project.id} className="panel-fade-in p-6 sm:p-8">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <ProjectCardVisual project={project} />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <h2
                id="lightbox-project-title"
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-2 text-sm text-white/65 tabular-nums">
                {project.updatedLabel === 'Résumé'
                  ? `${project.subtitle} · Listed in résumé`
                  : `${project.subtitle} · Updated ${project.updatedLabel}`}
              </p>

              <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-white/85">
                <div>
                  <h3 className="text-xs font-semibold text-[#60A5FA]">Problem</h3>
                  <p className="mt-1.5">{project.problem}</p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-[#60A5FA]">What I Built</h3>
                  <p className="mt-1.5">{project.built}</p>
                </div>
              </div>

              {project.note && (
                <div className="mt-6 rounded-xl border border-amber-400/25 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-200">
                  Note: {project.note}
                </div>
              )}

              {project.repoName && (repoStats || commitsLoading || commits.length > 0) && (
                <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-xs font-semibold text-[#60A5FA]">
                      Live GitHub Activity
                    </h3>
                    {repoStats && (
                      <div className="flex flex-wrap items-center gap-3 text-xs text-white/65 tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 text-amber-300" />
                          {repoStats.stars}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5 text-white/55" />
                          {repoStats.forks}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-white/55">
                          <GitBranch className="h-3 w-3" />
                          {repoStats.defaultBranch}
                        </span>
                      </div>
                    )}
                  </div>

                  {commitsLoading ? (
                    <p className="mt-3 text-xs text-white/50">
                      Loading recent commits…
                    </p>
                  ) : commits.length > 0 ? (
                    <ul className="mt-3 space-y-2.5">
                      {commits.map((commit) => (
                        <li
                          key={commit.sha}
                          className="flex items-start justify-between gap-3 border-t border-white/8 pt-2.5 first:border-t-0 first:pt-0"
                        >
                          <a
                            href={commit.htmlUrl || project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/commit flex min-w-0 items-start gap-2 text-xs text-white/80 hover:text-white"
                          >
                            <GitCommitHorizontal className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                            <span className="truncate group-hover/commit:underline">
                              {commit.message}
                            </span>
                          </a>
                          <span className="shrink-0 font-mono text-[11px] text-white/45 tabular-nums">
                            {formatRelativeDate(commit.date) || commit.shortSha}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    repoStats?.pushedAt && (
                      <p className="mt-3 text-xs text-white/60 tabular-nums">
                        Last pushed {formatRelativeDate(repoStats.pushedAt)}
                      </p>
                    )
                  )}
                </div>
              )}
            </div>

            <div className="space-y-6 md:col-span-4">
              <div>
                <h3 className="text-xs font-semibold text-white/65">Architecture</h3>
                <ul className="mt-3 space-y-2.5">
                  {project.architectureLayers.map((layer, idx) => (
                    <li key={layer.layer} className="border-b border-white/10 pb-2.5">
                      <p className="text-xs font-semibold text-white">
                        <span className="mr-2 font-mono text-[#60A5FA] tabular-nums">
                          0{idx + 1}
                        </span>
                        {layer.layer}
                      </p>
                      <p className="mt-0.5 text-xs text-white/65">{layer.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-white/65">Technologies</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  {project.stack.join(' · ')}
                </p>
              </div>

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  {project.repoLabel}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <p className="text-xs font-medium text-white/60">
                  {project.repoLabel}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
