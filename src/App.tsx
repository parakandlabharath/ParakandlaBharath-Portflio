/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { FloatingQuickBar } from './components/FloatingQuickBar';
import { HeroWorkbench } from './components/HeroWorkbench';
import { MilestonesAndContact } from './components/MilestonesAndContact';
import { Navbar } from './components/Navbar';
import { ProjectLightbox } from './components/ProjectLightbox';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsAndAbout } from './components/SkillsAndAbout';
import {
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectItem,
} from './data/portfolioData';
import { useGitHubRepos } from './hooks/useGitHubStats';
import type { CommandItem } from './utils/githubStats';
import { getAdjacentProjectId } from './utils/portfolioLogic';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const githubRepos = useGitHubRepos();

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const selectedProject: ProjectItem | null =
    selectedProjectId
      ? PROJECTS.find((p) => p.id === selectedProjectId) ?? null
      : null;

  const selectedRepoStats = selectedProject?.repoName
    ? githubRepos[selectedProject.repoName.toLowerCase()]
    : undefined;

  const handleNavigateProject = (direction: -1 | 1) => {
    if (!selectedProjectId) return;
    const nextId = getAdjacentProjectId(PROJECTS, selectedProjectId, direction);
    if (nextId) setSelectedProjectId(nextId);
  };

  const handleBrowseSkill = (skill: string) => {
    setSelectedSkill(skill);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const commandItems: CommandItem[] = useMemo(() => {
    const scrollTo = (id: string) => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const actions: CommandItem[] = [
      {
        id: 'action-resume',
        group: 'Actions',
        title: 'Preview & Download Resume',
        subtitle: 'Open in-page PDF viewer and recruiter quick scan',
        keywords: ['cv', 'pdf', 'resume', 'download'],
        onSelect: () => setResumeOpen(true),
      },
      {
        id: 'action-email',
        group: 'Actions',
        title: 'Copy Email Address',
        subtitle: PROFILE.email,
        keywords: ['contact', 'mail', 'hire', 'recruiter'],
        onSelect: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          scrollTo('contact');
        },
      },
      {
        id: 'action-github',
        group: 'Actions',
        title: 'Open GitHub Profile',
        subtitle: 'github.com/parakandlabharath',
        keywords: ['code', 'repos', 'source'],
        onSelect: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        title: 'Open LinkedIn Profile',
        subtitle: 'Connect with Parakandla Bharath',
        keywords: ['social', 'network', 'profile'],
        onSelect: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    const sections: CommandItem[] = [
      { id: 'sec-top', group: 'Sections', title: 'Top & Workbench', subtitle: 'Hero portrait and interactive architecture preview', keywords: ['hero', 'home'], onSelect: () => scrollTo('top') },
      { id: 'sec-skills', group: 'Sections', title: 'Skills & Tech Stack', subtitle: 'Core languages, backend, frontend, and tools', keywords: ['stack', 'java', 'spring'], onSelect: () => scrollTo('skills') },
      { id: 'sec-about', group: 'Sections', title: 'About Bharath', subtitle: 'Education, internship, and engineering focus', keywords: ['bio', 'education', 'internship'], onSelect: () => scrollTo('about') },
      { id: 'sec-projects', group: 'Sections', title: 'Projects & Repositories', subtitle: 'Filterable grid of 13 repositories and case studies', keywords: ['work', 'portfolio', 'repos'], onSelect: () => scrollTo('projects') },
      { id: 'sec-exp', group: 'Sections', title: 'Experience & Certifications', subtitle: 'IIIDT–Blackbucks internship, AWS, Zscaler, IBM', keywords: ['certifications', 'aws', 'milestones'], onSelect: () => scrollTo('experience') },
      { id: 'sec-contact', group: 'Sections', title: 'Contact', subtitle: 'Send a direct email draft', keywords: ['email', 'message', 'hire'], onSelect: () => scrollTo('contact') },
    ];

    const projects: CommandItem[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      title: project.title,
      subtitle: `${project.primaryLanguage} · ${project.category}`,
      keywords: [project.subtitle, project.repoName ?? '', ...project.stack],
      onSelect: () => setSelectedProjectId(project.id),
    }));

    const seenSkills = new Set<string>();
    const skills: CommandItem[] = [];
    for (const group of SKILL_GROUPS) {
      for (const skill of group.items) {
        if (seenSkills.has(skill)) continue;
        seenSkills.add(skill);
        skills.push({
          id: `skill-${skill}`,
          group: 'Skills',
          title: skill,
          subtitle: `Filter projects by ${skill} (${group.title})`,
          keywords: [group.title, 'filter', 'stack'],
          onSelect: () => handleBrowseSkill(skill),
        });
      }
    }

    return [...actions, ...sections, ...projects, ...skills];
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0A0A0A] dark:bg-[#0A0C10] dark:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content">
        <HeroWorkbench onSelectProject={(p) => setSelectedProjectId(p.id)} />
        <SkillsAndAbout
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
          onBrowseSkill={handleBrowseSkill}
        />
        <ProjectsSection
          selectedSkill={selectedSkill}
          githubRepos={githubRepos}
          onClearSkill={() => setSelectedSkill(null)}
          onSelectProject={(p) => setSelectedProjectId(p.id)}
        />
        <MilestonesAndContact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <FloatingQuickBar onOpenResume={() => setResumeOpen(true)} />

      <ProjectLightbox
        project={selectedProject}
        repoStats={selectedRepoStats}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigateProject}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <CommandPalette
        open={commandOpen}
        items={commandItems}
        onClose={() => setCommandOpen(false)}
      />
    </div>
  );
}
