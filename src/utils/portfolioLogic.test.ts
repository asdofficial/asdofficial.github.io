import test from 'node:test';
import assert from 'node:assert/strict';
import { SOFTWARE_PROJECTS } from '../data/projects';
import {
  buildHomeHash,
  buildSoftwareHash,
  filterProjects,
  filterShortcuts,
  parseRoute,
} from './portfolioLogic';

const VALID_SLUGS = SOFTWARE_PROJECTS.map((project) => project.slug);

test('parseRoute resolves root, section anchors, all 6 software slugs, and 404s', () => {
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
  assert.deepEqual(parseRoute('#/software/aerodisk', VALID_SLUGS), {
    view: 'software',
    slug: 'aerodisk',
  });
  assert.deepEqual(parseRoute('#/software/aerocast', VALID_SLUGS), {
    view: 'software',
    slug: 'aerocast',
  });
  assert.deepEqual(parseRoute('#/software/aerocam', VALID_SLUGS), {
    view: 'software',
    slug: 'aerocam',
  });
  assert.deepEqual(parseRoute('#/software/aeronote', VALID_SLUGS), {
    view: 'software',
    slug: 'aeronote',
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
  assert.equal(buildSoftwareHash('aerocam'), '#/software/aerocam');
  assert.equal(buildSoftwareHash('aeronote'), '#/software/aeronote');
  assert.equal(buildHomeHash(), '#/');
  assert.equal(buildHomeHash('repositori'), '#repositori');
});

test('filterProjects narrows software catalog cleanly by category', () => {
  assert.equal(filterProjects(SOFTWARE_PROJECTS, 'all').length, 6);
  const windows = filterProjects(SOFTWARE_PROJECTS, 'windows');
  assert.equal(windows.length, 4);
  assert.deepEqual(
    windows.map((p) => p.slug),
    ['aeroboost', 'aerodisk', 'aerocast', 'aerocam'],
  );

  const mobile = filterProjects(SOFTWARE_PROJECTS, 'mobile');
  assert.equal(mobile.length, 1);
  assert.equal(mobile[0].slug, 'aeronote');

  const web = filterProjects(SOFTWARE_PROJECTS, 'web');
  assert.equal(web.length, 1);
  assert.equal(web[0].slug, 'layarkata');
});

test('filterShortcuts matches action, group, and key labels case-insensitively', () => {
  const aeroShortcuts = SOFTWARE_PROJECTS[0].shortcuts;
  assert.equal(filterShortcuts(aeroShortcuts, '').length, aeroShortcuts.length);
  assert.equal(filterShortcuts(aeroShortcuts, 'tema').length, 3);
  assert.equal(filterShortcuts(aeroShortcuts, 'emptyworkingset').length, 1);
  assert.equal(filterShortcuts(aeroShortcuts, 'tidak-ketemu').length, 0);
});
