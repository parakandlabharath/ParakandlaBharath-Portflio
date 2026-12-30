import test from 'node:test';
import assert from 'node:assert/strict';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import {
  buildMailtoHref,
  clamp,
  countProjectsByCategory,
  countProjectsMatchingSkill,
  filterAndSortProjects,
  filterProjectsByCategory,
  getAdjacentProjectId,
  mapScrollProgress,
  validateContactForm,
} from './portfolioLogic';

test('catalog includes all 12 GitHub repos plus résumé Calculator and skips profile README', () => {
  assert.equal(PROJECTS.length, 13);

  const githubRepos = PROJECTS.filter((p) => p.repoUrl);
  assert.equal(githubRepos.length, 12);

  assert.ok(
    PROJECTS.some((p) => p.repoName === 'parakandla-bharath-portfolio')
  );
  assert.equal(
    PROJECTS.some((p) => p.repoName === 'parakandlabharath'),
    false
  );
  assert.equal(PROFILE.location, 'Hyderabad, India');
});

test('filterProjectsByCategory returns all projects for All', () => {
  const result = filterProjectsByCategory(PROJECTS, 'All');
  assert.equal(result.length, 13);
});

test('filterProjectsByCategory narrows to Java & Spring and Practice & Learning', () => {
  const javaProjects = filterProjectsByCategory(PROJECTS, 'Java & Spring');
  assert.ok(javaProjects.some((p) => p.id === 'mana-suraksha'));
  assert.ok(javaProjects.some((p) => p.id === 'full-stack-calculator'));

  const practice = filterProjectsByCategory(PROJECTS, 'Practice & Learning');
  assert.equal(practice.length, 6);
  assert.ok(practice.some((p) => p.id === 'dsa-practice'));
  assert.ok(practice.some((p) => p.id === 'system-design-learning'));
  assert.ok(practice.some((p) => p.id === 'git-learning'));
  assert.ok(practice.some((p) => p.id === 'java-basics-practice'));
  assert.ok(practice.some((p) => p.id === 'java-interface-addition'));
});

test('countProjectsByCategory matches filtered list length', () => {
  assert.equal(
    countProjectsByCategory(PROJECTS, 'Full-Stack'),
    filterProjectsByCategory(PROJECTS, 'Full-Stack').length
  );
  assert.equal(
    countProjectsByCategory(PROJECTS, 'AI & Tools'),
    filterProjectsByCategory(PROJECTS, 'AI & Tools').length
  );
  assert.equal(
    countProjectsByCategory(PROJECTS, 'Practice & Learning'),
    filterProjectsByCategory(PROJECTS, 'Practice & Learning').length
  );
});

test('clamp and mapScrollProgress bound values between 0 and 1', () => {
  assert.equal(clamp(-2, 0, 1), 0);
  assert.equal(clamp(0.45, 0, 1), 0.45);
  assert.equal(clamp(4, 0, 1), 1);

  assert.equal(mapScrollProgress(900, 300, 900), 0);
  assert.equal(mapScrollProgress(300, 300, 900), 0.5);
  assert.equal(mapScrollProgress(-300, 300, 900), 1);
});

test('getAdjacentProjectId wraps smoothly across list bounds', () => {
  assert.equal(
    getAdjacentProjectId(PROJECTS, PROJECTS[0].id, -1),
    PROJECTS[PROJECTS.length - 1].id
  );
  assert.equal(
    getAdjacentProjectId(PROJECTS, PROJECTS[PROJECTS.length - 1].id, 1),
    PROJECTS[0].id
  );
  assert.equal(getAdjacentProjectId(PROJECTS, 'missing', 1), null);
});

test('validateContactForm rejects empty and invalid entries', () => {
  const empty = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const badEmail = validateContactForm({
    name: 'Ravi',
    email: 'not-an-email',
    message: 'Interested in discussing a Java role.',
  });
  assert.equal(badEmail.valid, false);
  assert.ok(badEmail.errors.email);
});

test('validateContactForm accepts valid input and builds mailto link', () => {
  const values = {
    name: 'Ananya Rao',
    email: 'ananya@example.com',
    message: 'We have a Java Spring Boot internship opening.',
  };
  const result = validateContactForm(values);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});

  const href = buildMailtoHref('parakandlabharath@gmail.com', values);
  assert.ok(href.startsWith('mailto:parakandlabharath@gmail.com?subject='));
  assert.ok(href.includes('Ananya%20Rao'));
});

test('countProjectsMatchingSkill handles aliases, word boundaries, and empty input', () => {
  assert.equal(countProjectsMatchingSkill(PROJECTS, ''), 0);
  assert.equal(countProjectsMatchingSkill(PROJECTS, '   '), 0);

  const syntheticJavaOnly = [
    {
      ...PROJECTS[0],
      id: 'js-only',
      primaryLanguage: 'JavaScript',
      subtitle: 'Browser widget',
      stack: ['JavaScript', 'HTML', 'CSS'],
    },
  ];
  assert.equal(countProjectsMatchingSkill(syntheticJavaOnly, 'Java'), 0);
  assert.equal(countProjectsMatchingSkill(syntheticJavaOnly, 'Core Java'), 0);
  assert.equal(countProjectsMatchingSkill(syntheticJavaOnly, 'JavaScript'), 1);

  assert.equal(countProjectsMatchingSkill(PROJECTS, 'Java'), 6);
  assert.equal(countProjectsMatchingSkill(PROJECTS, 'Core Java'), 6);
  assert.equal(countProjectsMatchingSkill(PROJECTS, 'React'), 5);
  assert.equal(countProjectsMatchingSkill(PROJECTS, 'REST APIs'), 3);
  assert.equal(countProjectsMatchingSkill(PROJECTS, 'Git'), 1);
  assert.equal(countProjectsMatchingSkill(PROJECTS, 'UnknownTechXYZ'), 0);
});

test('filterAndSortProjects combines category, skill pill, search query, and sorting', () => {
  assert.equal(PROFILE.resumeUrl, '/resume.pdf');

  const springFiltered = filterAndSortProjects(PROJECTS, {
    category: 'All',
    skill: 'Spring Boot',
  });
  assert.equal(springFiltered.length, 1);
  assert.equal(springFiltered[0].id, 'mana-suraksha');

  const queryFiltered = filterAndSortProjects(PROJECTS, {
    category: 'All',
    query: 'websocket',
  });
  assert.equal(queryFiltered.length, 1);
  assert.equal(queryFiltered[0].id, 'task-collaboration');

  const recentSorted = filterAndSortProjects(PROJECTS, {
    category: 'All',
    sort: 'recent',
  });
  assert.equal(recentSorted[0].updatedLabel, 'Dec 2026');
  assert.equal(recentSorted[recentSorted.length - 1].updatedLabel, 'Résumé');

  const javaFirst = filterAndSortProjects(PROJECTS, {
    category: 'All',
    sort: 'java-first',
  });
  assert.equal(javaFirst[0].primaryLanguage, 'Java');
  assert.equal(javaFirst[5].primaryLanguage, 'Java');
  assert.notEqual(javaFirst[6].primaryLanguage, 'Java');

  const empty = filterAndSortProjects(PROJECTS, {
    category: 'AI & Tools',
    query: 'calculator',
  });
  assert.equal(empty.length, 0);
});

