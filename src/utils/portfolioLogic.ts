import type { ProjectCategory, ShortcutItem, SoftwareProject } from '../data/projects';

export type AppRoute =
  | { view: 'home'; section?: string }
  | { view: 'software'; slug: string }
  | { view: 'not-found'; rawPath: string };

const HOME_SECTIONS = new Set([
  'perangkat-lunak',
  'teknologi',
  'repositori',
  'catatan',
  'kontak',
]);

export function buildSoftwareHash(slug: string): string {
  return `#/software/${encodeURIComponent(slug)}`;
}

export function buildHomeHash(section?: string): string {
  if (section && HOME_SECTIONS.has(section)) {
    return `#${section}`;
  }
  return '#/';
}

export function parseRoute(rawHash: string, validSlugs: string[]): AppRoute {
  const cleaned = rawHash.trim();

  if (!cleaned || cleaned === '#' || cleaned === '#/') {
    return { view: 'home' };
  }

  const withoutHash = cleaned.startsWith('#') ? cleaned.slice(1) : cleaned;

  if (HOME_SECTIONS.has(withoutHash)) {
    return { view: 'home', section: withoutHash };
  }

  const normalizedPath = withoutHash.replace(/^\/+/, '').replace(/\/+$/, '');

  if (!normalizedPath) {
    return { view: 'home' };
  }

  const softwareMatch = normalizedPath.match(/^software\/([^/]+)$/);
  if (softwareMatch) {
    const slug = decodeURIComponent(softwareMatch[1]).toLowerCase();
    if (validSlugs.includes(slug)) {
      return { view: 'software', slug };
    }
    return { view: 'not-found', rawPath: normalizedPath };
  }

  return { view: 'not-found', rawPath: normalizedPath };
}

export function filterProjects(
  projects: SoftwareProject[],
  category: 'all' | ProjectCategory,
): SoftwareProject[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterShortcuts(shortcuts: ShortcutItem[], query: string): ShortcutItem[] {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return shortcuts;
  }
  return shortcuts.filter(
    (item) =>
      item.action.toLowerCase().includes(needle) ||
      item.group.toLowerCase().includes(needle) ||
      item.keys.join(' ').toLowerCase().includes(needle),
  );
}
