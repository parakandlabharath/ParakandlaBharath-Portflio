import type { ProjectCategory, ProjectItem } from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter(
    (project) => project.category === category || project.tags.includes(category)
  );
}

export function countProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): number {
  return filterProjectsByCategory(projects, category).length;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function mapScrollProgress(
  elementTop: number,
  elementHeight: number,
  viewportHeight: number
): number {
  const totalDistance = viewportHeight + elementHeight;
  if (totalDistance <= 0) return 0;
  const traveled = viewportHeight - elementTop;
  return clamp(traveled / totalDistance, 0, 1);
}

export function getAdjacentProjectId(
  projects: ProjectItem[],
  currentId: string,
  direction: -1 | 1
): string | null {
  if (projects.length === 0) return null;
  const idx = projects.findIndex((project) => project.id === currentId);
  if (idx === -1) return null;
  const nextIndex = (idx + direction + projects.length) % projects.length;
  return projects[nextIndex].id;
}

export function validateContactForm(
  values: ContactFormValues
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!message) {
    errors.message = 'Please add a short message about the role or project.';
  } else if (message.length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues
): string {
  const subject = encodeURIComponent(
    `Portfolio inquiry from ${values.name.trim() || 'visitor'}`
  );
  const body = encodeURIComponent(
    `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export type ProjectSortMode = 'featured' | 'recent' | 'java-first';

export interface ProjectFilterOptions {
  category: ProjectCategory;
  skill?: string | null;
  query?: string;
  sort?: ProjectSortMode;
}

const MONTH_ORDER: Record<string, number> = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  oct: 10,
  nov: 11,
  dec: 12,
};

function parseUpdatedScore(updatedLabel: string): number {
  const match = updatedLabel.trim().toLowerCase().match(/^([a-z]{3})\s+(\d{4})$/);
  if (!match) return 0;
  const month = MONTH_ORDER[match[1]] ?? 0;
  const year = Number(match[2]);
  return year * 100 + month;
}

export function projectMatchesSkill(
  project: ProjectItem,
  skill: string
): boolean {
  const normalized = skill.trim().toLowerCase();
  if (!normalized) return false;

  const aliases: Record<string, string[]> = {
    'core java': ['java', 'java 17'],
    'rest apis': ['rest', 'rest apis', 'rest/json'],
    git: ['git', 'github'],
  };
  const terms = aliases[normalized] ?? [normalized];

  const haystack = [
    project.primaryLanguage,
    project.subtitle,
    ...project.stack,
  ]
    .join(' ')
    .toLowerCase();

  return terms.some((term) => {
    if (term === 'java') {
      return /\bjava\b/.test(haystack);
    }
    if (term === 'git') {
      return /\bgit\b/.test(haystack);
    }
    return haystack.includes(term);
  });
}

export function countProjectsMatchingSkill(
  projects: ProjectItem[],
  skill: string
): number {
  if (!skill.trim()) return 0;
  return projects.filter((project) => projectMatchesSkill(project, skill)).length;
}

export function filterAndSortProjects(
  projects: ProjectItem[],
  options: ProjectFilterOptions
): ProjectItem[] {
  const { category, skill = null, query = '', sort = 'featured' } = options;
  const trimmedQuery = query.trim().toLowerCase();

  let list = filterProjectsByCategory(projects, category);

  if (skill && skill.trim()) {
    list = list.filter((project) => projectMatchesSkill(project, skill));
  }

  if (trimmedQuery) {
    list = list.filter((project) => {
      const searchable = [
        project.title,
        project.subtitle,
        project.summary,
        project.primaryLanguage,
        project.repoName ?? '',
        project.category,
        ...project.tags,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(trimmedQuery);
    });
  }

  if (sort === 'recent') {
    return [...list].sort(
      (a, b) => parseUpdatedScore(b.updatedLabel) - parseUpdatedScore(a.updatedLabel)
    );
  }

  if (sort === 'java-first') {
    return [...list].sort((a, b) => {
      const aJava = a.primaryLanguage.toLowerCase() === 'java' ? 0 : 1;
      const bJava = b.primaryLanguage.toLowerCase() === 'java' ? 0 : 1;
      return aJava - bJava;
    });
  }

  return list;
}
