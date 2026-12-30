import { useState } from 'react';
import { ArrowUpRight, GitFork, Search, SlidersHorizontal, Star, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { formatRelativeDate, type GitHubRepoStats } from '../utils/githubStats';
import {
  countProjectsByCategory,
  filterAndSortProjects,
  type ProjectSortMode,
} from '../utils/portfolioLogic';
import { ProjectCardVisual } from './ProjectCardVisual';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  selectedSkill: string | null;
  githubRepos: Record<string, GitHubRepoStats>;
  onClearSkill: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const SORT_LABELS: Record<ProjectSortMode, string> = {
  featured: 'Featured',
  recent: 'Recently updated',
  'java-first': 'Java first',
};

export function ProjectsSection({
  selectedSkill,
  githubRepos,
  onClearSkill,
  onSelectProject,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<ProjectSortMode>('featured');

  const filteredProjects = filterAndSortProjects(PROJECTS, {
    category: selectedCategory,
    skill: selectedSkill,
    query: searchQuery,
    sort: sortMode,
  });

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    Boolean(selectedSkill) ||
    searchQuery.trim().length > 0 ||
    sortMode !== 'featured';

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortMode('featured');
    onClearSkill();
  };

  return (
    <section
      id="projects"
      className="relative overflow-x-clip bg-[#050505] text-white"
    >
      {/* Outlined Kinetic Marquee Divider mirroring Salient "DEMOS DEMOS DEMOS" */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-white/10 py-4 sm:py-5 select-none"
      >
        <div className="marquee-track items-center gap-10">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span
              key={idx}
              className="outline-display font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-none tracking-[-0.02em] whitespace-nowrap"
            >
              PROJECTS
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Sticky Radio Filter Sidebar mirroring Salient Filter */}
          <aside className="lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
            <Reveal>
              <h2 className="text-sm font-semibold text-white">Filter</h2>
              <div
                role="radiogroup"
                aria-label="Filter projects by category"
                className="mt-5 flex flex-row flex-wrap gap-2 lg:flex-col lg:gap-1"
              >
                {PROJECT_CATEGORIES.map((category) => {
                  const isSelected = selectedCategory === category;
                  const count = countProjectsByCategory(PROJECTS, category);
                  return (
                    <button
                      key={category}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedCategory(category)}
                      className={`group inline-flex min-h-[40px] items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3B82F6] lg:w-full ${
                        isSelected
                          ? 'text-white font-semibold translate-x-0.5'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      <span className="inline-flex items-center gap-3">
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors duration-200 ${
                            isSelected ? 'border-white' : 'border-white/35 group-hover:border-white/70'
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full bg-white transition-transform duration-200 ${
                              isSelected ? 'scale-100' : 'scale-0'
                            }`}
                          />
                        </span>
                        <span>{category}</span>
                      </span>
                      <span className="font-mono text-xs text-white/45 tabular-nums">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedSkill && (
                <div className="mt-5 rounded-xl border border-[#3B82F6]/35 bg-[#2563EB]/15 p-3">
                  <p className="text-[11px] font-medium text-blue-200">
                    Filtered by skill pill
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white truncate">
                      {selectedSkill}
                    </span>
                    <button
                      type="button"
                      onClick={onClearSkill}
                      aria-label={`Clear ${selectedSkill} filter`}
                      className="rounded-full p-1 text-white/75 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </Reveal>
          </aside>

          {/* Right 2-Column Unified 13-Card Showcase Grid */}
          <div className="lg:col-span-9">
            <div className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p
                    key={`${selectedCategory}-${selectedSkill ?? 'all'}`}
                    className="panel-fade-in font-display text-2xl font-bold tracking-tight text-white"
                  >
                    {selectedCategory === 'All' ? 'All Projects & Repositories' : selectedCategory}
                  </p>
                  <p className="mt-1 text-xs text-white/55 tabular-nums">
                    Showing {filteredProjects.length} of {PROJECTS.length}
                  </p>
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                    Reset filters
                  </button>
                )}
              </div>

              {/* Search & Sort Toolbar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search projects, Java, Spring Boot, React..."
                    aria-label="Search projects"
                    className="h-10 w-full rounded-xl border border-white/12 bg-white/[0.04] pl-10 pr-9 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#3B82F6] focus:bg-white/[0.07] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search query"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/55 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <label className="relative inline-flex items-center shrink-0">
                  <SlidersHorizontal
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-white/55"
                  />
                  <span className="sr-only">Sort projects</span>
                  <select
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as ProjectSortMode)}
                    aria-label="Sort projects"
                    className="h-10 rounded-xl border border-white/12 bg-[#111318] pl-9 pr-8 text-xs font-medium text-white/90 transition-colors hover:border-white/30 focus:border-[#3B82F6] focus:outline-none cursor-pointer"
                  >
                    {(Object.keys(SORT_LABELS) as ProjectSortMode[]).map((mode) => (
                      <option key={mode} value={mode} className="bg-[#111318] text-white">
                        {SORT_LABELS[mode]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="panel-fade-in rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-14 text-center">
                <p className="font-display text-lg font-semibold text-white">
                  No matching projects
                </p>
                <p className="mt-2 text-sm text-white/60">
                  Try clearing your search term or resetting the active category and skill filters.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-full bg-white px-5 text-xs font-semibold text-[#050505] transition-colors hover:bg-blue-100 cursor-pointer"
                >
                  Show all 13 projects
                </button>
              </div>
            ) : (
              <div
                key={`${selectedCategory}-${selectedSkill ?? 'all'}-${sortMode}`}
                data-testid="projects-grid"
                className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 xl:grid-cols-3"
              >
                {filteredProjects.map((project, idx) => {
                  const stats = project.repoName
                    ? githubRepos[project.repoName.toLowerCase()]
                    : undefined;
                  const pushedAgo = stats ? formatRelativeDate(stats.pushedAt) : '';

                  return (
                    <Reveal key={project.id} delayMs={(idx % 2) * 90}>
                      <article className="group flex flex-col">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={`Inspect ${project.title} case study`}
                          className="block w-full overflow-hidden rounded-2xl border border-white/10 text-left transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-white/30 hover:shadow-[0_24px_56px_rgba(37,99,235,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
                        >
                          <ProjectCardVisual project={project} />
                        </button>

                        <div className="mt-4 flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="font-display text-xl font-bold tracking-tight text-white transition-colors hover:text-[#60A5FA] text-left"
                            >
                              {project.title}
                            </button>
                            <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-white/55 tabular-nums">
                              <span>
                                {project.updatedLabel === 'Résumé'
                                  ? `${project.primaryLanguage} · Listed in résumé`
                                  : pushedAgo
                                    ? `${project.primaryLanguage} · Pushed ${pushedAgo}`
                                    : `${project.primaryLanguage} · Updated ${project.updatedLabel}`}
                              </span>
                              {stats && stats.stars > 0 && (
                                <span className="inline-flex items-center gap-1 text-amber-300/85">
                                  <Star className="h-3 w-3" />
                                  {stats.stars}
                                </span>
                              )}
                              {stats && stats.forks > 0 && (
                                <span className="inline-flex items-center gap-1 text-white/60">
                                  <GitFork className="h-3 w-3" />
                                  {stats.forks}
                                </span>
                              )}
                            </div>
                          </div>
                          {project.repoUrl ? (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/link inline-flex shrink-0 items-center gap-1 pt-1 text-xs font-semibold text-white/75 transition-colors hover:text-white whitespace-nowrap"
                            >
                              Source
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                            </a>
                          ) : (
                            <span className="shrink-0 pt-1 text-xs text-white/45 whitespace-nowrap">
                              Résumé
                            </span>
                          )}
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
