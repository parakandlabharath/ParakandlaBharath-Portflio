import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractCommitSummaries,
  filterCommandItems,
  formatRelativeDate,
  normalizeGitHubRepos,
} from './githubStats';

test('normalizeGitHubRepos indexes repos case-insensitively and ignores malformed rows', () => {
  const result = normalizeGitHubRepos([
    null,
    { name: 'Mana-Suraksha', stargazers_count: 3, forks_count: 1, open_issues_count: 0, language: 'Java', default_branch: 'main', pushed_at: '2026-12-20T10:00:00Z', html_url: 'https://github.com/u/Mana-Suraksha' },
    { stargazers_count: 99 },
  ]);

  assert.equal(Object.keys(result).length, 1);
  assert.equal(result['mana-suraksha'].stars, 3);
  assert.equal(result['mana-suraksha'].forks, 1);
  assert.equal(result['mana-suraksha'].language, 'Java');
});

test('extractCommitSummaries keeps first line, truncates long subjects, and limits count', () => {
  const longMsg = `${'Add REST validation '.repeat(8)}\nExtended body details`;
  const summaries = extractCommitSummaries(
    [
      { sha: 'abcdef123456789', commit: { message: longMsg, author: { date: '2026-12-21T00:00:00Z' } }, html_url: 'https://github.com/c/1' },
      { sha: '111222333444', commit: { message: 'Fix phone regex\nMore notes', author: { date: '2026-12-19T00:00:00Z' } }, html_url: 'https://github.com/c/2' },
      { sha: '555666777888', commit: { message: 'Add JUnit test', author: { date: '2026-12-18T00:00:00Z' } }, html_url: 'https://github.com/c/3' },
      { sha: '999000111222', commit: { message: 'Should be skipped' }, html_url: 'https://github.com/c/4' },
    ],
    3
  );

  assert.equal(summaries.length, 3);
  assert.equal(summaries[0].shortSha, 'abcdef1');
  assert.ok(summaries[0].message.endsWith('…'));
  assert.equal(summaries[1].message, 'Fix phone regex');
});

test('formatRelativeDate handles seconds, hours, days, months, and invalid dates', () => {
  const now = Date.parse('2026-12-29T12:00:00Z');
  assert.equal(formatRelativeDate('', now), '');
  assert.equal(formatRelativeDate('invalid', now), '');
  assert.equal(formatRelativeDate('2026-12-29T11:59:45Z', now), 'just now');
  assert.equal(formatRelativeDate('2026-12-29T09:00:00Z', now), '3h ago');
  assert.equal(formatRelativeDate('2026-12-28T12:00:00Z', now), '1d ago');
  assert.equal(formatRelativeDate('2026-12-20T12:00:00Z', now), '9d ago');
  assert.equal(formatRelativeDate('2026-09-29T12:00:00Z', now), '3mo ago');
});

test('filterCommandItems matches multi-word queries across title, subtitle, group, and keywords', () => {
  const items = [
    { group: 'Projects' as const, title: 'Mana Suraksha', subtitle: 'Java · Spring Boot', keywords: ['fraud', 'rest'] },
    { group: 'Skills' as const, title: 'Spring Boot', subtitle: 'Filter projects by skill', keywords: ['backend'] },
    { group: 'Actions' as const, title: 'Preview Resume', subtitle: 'Open PDF modal', keywords: ['cv', 'pdf'] },
  ];

  assert.equal(filterCommandItems(items, '').length, 3);
  assert.equal(filterCommandItems(items, 'java fraud').length, 1);
  assert.equal(filterCommandItems(items, 'java fraud')[0].title, 'Mana Suraksha');
  assert.equal(filterCommandItems(items, 'pdf').length, 1);
  assert.equal(filterCommandItems(items, 'kubernetes').length, 0);
});
