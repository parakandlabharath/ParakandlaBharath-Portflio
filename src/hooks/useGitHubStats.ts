import { useEffect, useState } from 'react';
import {
  extractCommitSummaries,
  normalizeGitHubRepos,
  type GitHubCommitSummary,
  type GitHubRepoStats,
} from '../utils/githubStats';

const GITHUB_USERNAME = 'parakandlabharath';
const REPOS_CACHE_KEY = 'bharath_gh_repos_v1';
const COMMITS_CACHE_PREFIX = 'bharath_gh_commits_v1_';
const CACHE_TTL_MS = 15 * 60 * 1000;

interface CacheEnvelope<T> {
  savedAt: number;
  data: T;
}

function readCache<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEnvelope<T>;
    if (!parsed || typeof parsed.savedAt !== 'number') return null;
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, data: T): void {
  try {
    const envelope: CacheEnvelope<T> = { savedAt: Date.now(), data };
    sessionStorage.setItem(key, JSON.stringify(envelope));
  } catch {
    // Ignore storage quota or private-mode restrictions.
  }
}

export function useGitHubRepos(): Record<string, GitHubRepoStats> {
  const [repos, setRepos] = useState<Record<string, GitHubRepoStats>>(
    () => readCache<Record<string, GitHubRepoStats>>(REPOS_CACHE_KEY) ?? {}
  );

  useEffect(() => {
    const cached = readCache<Record<string, GitHubRepoStats>>(REPOS_CACHE_KEY);
    if (cached) {
      setRepos(cached);
      return;
    }

    const controller = new AbortController();
    fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=30&sort=updated`,
      {
        signal: controller.signal,
        headers: { Accept: 'application/vnd.github+json' },
      }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!json) return;
        const normalized = normalizeGitHubRepos(json);
        if (Object.keys(normalized).length > 0) {
          writeCache(REPOS_CACHE_KEY, normalized);
          setRepos(normalized);
        }
      })
      .catch(() => {
        // Silent graceful fallback if offline or rate-limited.
      });

    return () => controller.abort();
  }, []);

  return repos;
}

export function useGitHubRepoCommits(repoName?: string): {
  commits: GitHubCommitSummary[];
  loading: boolean;
} {
  const normalizedName = repoName?.trim() ?? '';
  const cacheKey = normalizedName
    ? `${COMMITS_CACHE_PREFIX}${normalizedName.toLowerCase()}`
    : '';

  const [commits, setCommits] = useState<GitHubCommitSummary[]>(() =>
    cacheKey ? readCache<GitHubCommitSummary[]>(cacheKey) ?? [] : []
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!normalizedName || !cacheKey) {
      setCommits([]);
      setLoading(false);
      return;
    }

    const cached = readCache<GitHubCommitSummary[]>(cacheKey);
    if (cached) {
      setCommits(cached);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setCommits([]);

    fetch(
      `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(normalizedName)}/commits?per_page=3`,
      {
        signal: controller.signal,
        headers: { Accept: 'application/vnd.github+json' },
      }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!json) return;
        const parsed = extractCommitSummaries(json, 3);
        writeCache(cacheKey, parsed);
        setCommits(parsed);
      })
      .catch(() => {
        // Silent fallback on network error or GitHub API rate limit.
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [normalizedName, cacheKey]);

  return { commits, loading };
}
