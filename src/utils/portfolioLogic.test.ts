import test from 'node:test';
import assert from 'node:assert/strict';
import { SOFTWARE_PROJECTS } from '../data/projects';
import {
  buildHomeHash,
  buildSoftwareHash,
  extractGithubUsername,
  filterProjects,
  filterShortcuts,
  normalizeGithubRepos,
  parseRoute,
  type RawGithubRepoApi,
} from './portfolioLogic';

const VALID_SLUGS = SOFTWARE_PROJECTS.map((project) => project.slug);

test('parseRoute resolves root, section anchors, valid software slugs, and 404s', () => {
  assert.deepEqual(parseRoute('', VALID_SLUGS), { view: 'home' });
  assert.deepEqual(parseRoute('#/', VALID_SLUGS), { view: 'home' });
  assert.deepEqual(parseRoute('#perangkat-lunak', VALID_SLUGS), {
    view: 'home',
    section: 'perangkat-lunak',
  });
  assert.deepEqual(parseRoute('#teknologi', VALID_SLUGS), {
    view: 'home',
    section: 'teknologi',
  });
  assert.deepEqual(parseRoute('#repositori', VALID_SLUGS), {
    view: 'home',
    section: 'repositori',
  });
  assert.deepEqual(parseRoute('#/software/aeroboost', VALID_SLUGS), {
    view: 'software',
    slug: 'aeroboost',
  });
  assert.deepEqual(parseRoute('#/software/layarkata/', VALID_SLUGS), {
    view: 'software',
    slug: 'layarkata',
  });
  assert.deepEqual(parseRoute('#/software/tidak-ada', VALID_SLUGS), {
    view: 'not-found',
    rawPath: 'software/tidak-ada',
  });
});

test('hash builders generate deterministic github.io-safe hash URLs', () => {
  assert.equal(buildSoftwareHash('aeroboost'), '#/software/aeroboost');
  assert.equal(buildHomeHash(), '#/');
  assert.equal(buildHomeHash('repositori'), '#repositori');
});

test('filterProjects narrows software catalog cleanly by category', () => {
  assert.equal(filterProjects(SOFTWARE_PROJECTS, 'all').length, 2);
  const windows = filterProjects(SOFTWARE_PROJECTS, 'windows');
  assert.equal(windows.length, 1);
  assert.equal(windows[0].slug, 'aeroboost');

  const web = filterProjects(SOFTWARE_PROJECTS, 'web');
  assert.equal(web.length, 1);
  assert.equal(web[0].slug, 'layarkata');
});

test('filterShortcuts matches action, group, and key labels case-insensitively', () => {
  const aeroShortcuts = SOFTWARE_PROJECTS[0].shortcuts;
  assert.equal(filterShortcuts(aeroShortcuts, '').length, aeroShortcuts.length);
  assert.equal(filterShortcuts(aeroShortcuts, 'tema').length, 3);
  assert.equal(filterShortcuts(aeroShortcuts, 'etw').length, 1);
  assert.equal(filterShortcuts(aeroShortcuts, 'tidak-ketemu').length, 0);
});

test('extractGithubUsername handles plain handles, profile URLs, and rejects owner:@me shortcut', () => {
  assert.deepEqual(extractGithubUsername('asdofficial'), {
    ok: true,
    username: 'asdofficial',
  });
  assert.deepEqual(extractGithubUsername('@aizz-SolDev'), {
    ok: true,
    username: 'aizz-SolDev',
  });
  assert.deepEqual(extractGithubUsername('https://github.com/asdofficial/aeroboost'), {
    ok: true,
    username: 'asdofficial',
  });

  const meUrl = extractGithubUsername('https://github.com/repos?q=owner%3A%40me');
  assert.equal(meUrl.ok, false);
  assert.ok(meUrl.error?.includes('owner:@me'));

  const empty = extractGithubUsername('   ');
  assert.equal(empty.ok, false);
});

test('normalizeGithubRepos filters forks and sorts non-fork repos by stars descending', () => {
  const sample: RawGithubRepoApi[] = [
    {
      name: 'forked-lib',
      full_name: 'dev/forked-lib',
      description: 'Fork',
      language: 'Go',
      stargazers_count: 999,
      license: { spdx_id: 'MIT' },
      updated_at: '2026-11-10T00:00:00Z',
      html_url: 'https://github.com/dev/forked-lib',
      fork: true,
    },
    {
      name: 'aeroboost',
      full_name: 'asdofficial/aeroboost',
      description: 'Game Optimizer',
      language: 'Python',
      stargazers_count: 15,
      license: { spdx_id: 'MIT' },
      updated_at: '2026-12-07T00:00:00Z',
      html_url: 'https://github.com/asdofficial/aeroboost',
      fork: false,
    },
    {
      name: 'game-ping-checker',
      full_name: 'aizz-SolDev/game-ping-checker',
      description: null,
      language: 'C#',
      stargazers_count: 42,
      license: { spdx_id: 'MIT' },
      updated_at: '2026-11-28T00:00:00Z',
      html_url: 'https://github.com/aizz-SolDev/game-ping-checker',
      fork: false,
    },
  ];

  const normalized = normalizeGithubRepos(sample, 6);
  assert.equal(normalized.length, 2);
  assert.equal(normalized[0].name, 'game-ping-checker');
  assert.equal(normalized[0].stars, 42);
  assert.equal(normalized[0].license, 'MIT');
  assert.equal(normalized[1].name, 'aeroboost');
});
