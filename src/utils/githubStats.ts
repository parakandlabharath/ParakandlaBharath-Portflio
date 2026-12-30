export interface GitHubRepoStats {
  name: string;
  key: string;
  stars: number;
  forks: number;
  openIssues: number;
  language: string | null;
  defaultBranch: string;
  pushedAt: string;
  htmlUrl: string;
}

export interface GitHubCommitSummary {
  sha: string;
  shortSha: string;
  message: string;
  date: string;
  htmlUrl: string;
}

export type CommandGroup = 'Actions' | 'Sections' | 'Projects' | 'Skills';

export interface CommandItem {
  id: string;
  group: CommandGroup;
  title: string;
  subtitle: string;
  keywords: string[];
  onSelect: () => void;
}

export function normalizeGitHubRepos(
  rawRepos: unknown
): Record<string, GitHubRepoStats> {
  if (!Array.isArray(rawRepos)) return {};
  const map: Record<string, GitHubRepoStats> = {};

  for (const item of rawRepos) {
    if (!item || typeof item !== 'object') continue;
    const repo = item as Record<string, unknown>;
    const name = typeof repo.name === 'string' ? repo.name.trim() : '';
    if (!name) continue;
    const key = name.toLowerCase();
    map[key] = {
      name,
      key,
      stars: typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0,
      forks: typeof repo.forks_count === 'number' ? repo.forks_count : 0,
      openIssues:
        typeof repo.open_issues_count === 'number' ? repo.open_issues_count : 0,
      language: typeof repo.language === 'string' ? repo.language : null,
      defaultBranch:
        typeof repo.default_branch === 'string' ? repo.default_branch : 'main',
      pushedAt: typeof repo.pushed_at === 'string' ? repo.pushed_at : '',
      htmlUrl: typeof repo.html_url === 'string' ? repo.html_url : '',
    };
  }

  return map;
}

export function extractCommitSummaries(
  rawCommits: unknown,
  limit = 3
): GitHubCommitSummary[] {
  if (!Array.isArray(rawCommits) || limit <= 0) return [];
  const commits: GitHubCommitSummary[] = [];

  for (const item of rawCommits) {
    if (commits.length >= limit) break;
    if (!item || typeof item !== 'object') continue;
    const entry = item as Record<string, unknown>;
    const sha = typeof entry.sha === 'string' ? entry.sha : '';
    const commit =
      entry.commit && typeof entry.commit === 'object'
        ? (entry.commit as Record<string, unknown>)
        : null;
    const rawMsg =
      commit && typeof commit.message === 'string' ? commit.message : '';
    const firstLine = rawMsg.split(/\r?\n/)[0]?.trim() ?? '';
    if (!sha || !firstLine) continue;

    const author =
      commit?.author && typeof commit.author === 'object'
        ? (commit.author as Record<string, unknown>)
        : null;
    const date = typeof author?.date === 'string' ? author.date : '';
    const htmlUrl = typeof entry.html_url === 'string' ? entry.html_url : '';

    commits.push({
      sha,
      shortSha: sha.slice(0, 7),
      message: firstLine.length > 88 ? `${firstLine.slice(0, 85)}…` : firstLine,
      date,
      htmlUrl,
    });
  }

  return commits;
}

export function formatRelativeDate(
  isoDate: string,
  nowMs: number = Date.now()
): string {
  if (!isoDate) return '';
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) return '';

  const diffSeconds = Math.max(0, Math.floor((nowMs - parsed) / 1000));
  if (diffSeconds < 60) return 'just now';
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return '1d ago';
  if (diffDays < 30) return `${diffDays}d ago`;
  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) return `${diffMonths}mo ago`;
  const diffYears = Math.floor(diffMonths / 12);
  return `${diffYears}y ago`;
}

export function filterCommandItems<
  T extends Pick<CommandItem, 'title' | 'subtitle' | 'group' | 'keywords'>,
>(items: T[], query: string): T[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;

  const tokens = normalized.split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const haystack = [
      item.title,
      item.subtitle,
      item.group,
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}
