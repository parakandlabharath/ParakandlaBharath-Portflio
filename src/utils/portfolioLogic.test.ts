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

test('catalog includes the 11 selected repositories and excludes profile README', () => {
  assert.equal(PROJECTS.length, 11);
  assert.equal(PROJECTS.filter((project) => project.repoUrl).length, 11);
  assert.equal(PROJECTS.some((project) => project.repoName === 'parakandlabharath'), false);
  assert.equal(PROJECTS.some((project) => project.id === 'full-stack-calculator'), false);
  assert.equal(PROJECTS.some((project) => project.id === 'agrivision'), false);
  assert.equal(PROFILE.location, 'Hyderabad, India');
});

test('filterProjectsByCategory returns the full list for All', () => {
  assert.equal(filterProjectsByCategory(PROJECTS, 'All').length, 11);
});

test('category filters match the current featured and learning repositories', () => {
  const javaProjects = filterProjectsByCategory(PROJECTS, 'Java & Spring');
  assert.deepEqual(javaProjects.map((project) => project.id), ['mana-suraksha', 'campus-placement']);

  const practice = filterProjectsByCategory(PROJECTS, 'Practice & Learning');
  assert.equal(practice.length, 6);
  assert.ok(practice.some((project) => project.id === 'dsa-practice'));
  assert.ok(practice.some((project) => project.id === 'system-design'));
  assert.ok(practice.some((project) => project.id === 'git-learning'));
});

test('countProjectsByCategory matches filtered list length', () => {
  for (const category of ['Full-Stack', 'AI & Tools', 'Practice & Learning'] as const) {
    assert.equal(
      countProjectsByCategory(PROJECTS, category),
      filterProjectsByCategory(PROJECTS, category).length
    );
  }
});

test('clamp and mapScrollProgress bound values between zero and one', () => {
  assert.equal(clamp(-2, 0, 1), 0);
  assert.equal(clamp(0.45, 0, 1), 0.45);
  assert.equal(clamp(4, 0, 1), 1);
  assert.equal(mapScrollProgress(900, 300, 900), 0);
  assert.equal(mapScrollProgress(300, 300, 900), 0.5);
  assert.equal(mapScrollProgress(-300, 300, 900), 1);
});

test('getAdjacentProjectId wraps around list boundaries', () => {
  assert.equal(getAdjacentProjectId(PROJECTS, PROJECTS[0].id, -1), PROJECTS.at(-1)?.id);
  assert.equal(getAdjacentProjectId(PROJECTS, PROJECTS.at(-1)!.id, 1), PROJECTS[0].id);
  assert.equal(getAdjacentProjectId(PROJECTS, 'missing', 1), null);
  assert.equal(getAdjacentProjectId([], 'missing', 1), null);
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

test('skill matching handles Java aliases and avoids JavaScript substring matches', () => {
  const syntheticJavaScriptOnly = [{
    ...PROJECTS[0],
    id: 'js-only',
    primaryLanguage: 'JavaScript',
    subtitle: 'Browser widget',
    stack: ['JavaScript', 'HTML', 'CSS'],
  }];
  assert.equal(countProjectsMatchingSkill(syntheticJavaScriptOnly, 'Java'), 0);
  assert.equal(countProjectsMatchingSkill(syntheticJavaScriptOnly, 'Core Java'), 0);
  assert.equal(countProjectsMatchingSkill(syntheticJavaScriptOnly, 'JavaScript'), 1);

  assert.equal(countProjectsMatchingSkill(PROJECTS, ''), 0);
  assert.equal(countProjectsMatchingSkill(PROJECTS, 'Java'), 6);
  assert.equal(countProjectsMatchingSkill(PROJECTS, 'Core Java'), 6);
  assert.equal(countProjectsMatchingSkill(PROJECTS, 'React'), 3);
  assert.equal(countProjectsMatchingSkill(PROJECTS, 'REST APIs'), 1);
  assert.equal(countProjectsMatchingSkill(PROJECTS, 'Git'), 1);
  assert.equal(countProjectsMatchingSkill(PROJECTS, 'UnknownTechXYZ'), 0);
});

test('filterAndSortProjects combines category, skill, search and Java-first sorting', () => {
  assert.equal(PROFILE.resumeUrl, '/resume.pdf');

  const springFiltered = filterAndSortProjects(PROJECTS, { category: 'All', skill: 'Spring Boot' });
  assert.deepEqual(springFiltered.map((project) => project.id), ['mana-suraksha']);

  const queryFiltered = filterAndSortProjects(PROJECTS, { category: 'All', query: 'websocket' });
  assert.deepEqual(queryFiltered.map((project) => project.id), ['task-collaboration']);

  const javaFirst = filterAndSortProjects(PROJECTS, { category: 'All', sort: 'java-first' });
  assert.ok(javaFirst.slice(0, 6).every((project) => project.primaryLanguage === 'Java'));
  assert.notEqual(javaFirst[6].primaryLanguage, 'Java');

  const noMatches = filterAndSortProjects(PROJECTS, { category: 'AI & Tools', query: 'calculator' });
  assert.equal(noMatches.length, 0);
});
