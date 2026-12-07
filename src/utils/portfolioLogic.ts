import type { ProjectCategory, ShortcutItem, SoftwareProject } from '../data/projects';
import type { CuratedRepo } from '../data/siteConfig';

export type AppRoute =
  | { view: 'home'; section?: string }
  | { view: 'software'; slug: string }
  | { view: 'not-found'; rawPath: string };

export interface GithubUsernameResult {
  ok: boolean;
  username?: string;
  error?: string;
}

export interface RawGithubRepoApi {
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  license: { spdx_id?: string | null; name?: string | null } | null;
  updated_at: string;
  html_url: string;
  fork: boolean;
}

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

const GITHUB_USERNAME_REGEX = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

export function extractGithubUsername(rawInput: string): GithubUsernameResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      ok: false,
      error: 'Masukkan username GitHub publik, misalnya asdofficial atau aizz-SolDev.',
    };
  }

  if (trimmed.includes('owner%3A%40me') || trimmed.includes('owner:@me') || trimmed === '@me') {
    return {
      ok: false,
      error:
        'Tautan owner:@me hanya bekerja saat login di GitHub. Ketik username GitHub publik langsung (contoh: asdofficial).',
    };
  }

  let candidate = trimmed.replace(/^@/, '');

  try {
    if (/^https?:\/\//i.test(candidate) || candidate.startsWith('github.com/')) {
      const url = new URL(
        /^https?:\/\//i.test(candidate) ? candidate : `https://${candidate}`,
      );
      if (url.hostname.toLowerCase() !== 'github.com' && url.hostname.toLowerCase() !== 'www.github.com') {
        return {
          ok: false,
          error: 'Gunakan tautan github.com/<username> atau ketik username GitHub langsung.',
        };
      }
      const segments = url.pathname.split('/').filter(Boolean);
      if (segments.length === 0 || segments[0].toLowerCase() === 'repos') {
        return {
          ok: false,
          error:
            'Tautan tersebut belum memuat username spesifik. Masukkan username publik seperti github.com/asdofficial.',
        };
      }
      candidate = segments[0];
    }
  } catch {
    return {
      ok: false,
      error: 'Format tautan GitHub belum valid. Cukup masukkan username publik Anda.',
    };
  }

  if (!GITHUB_USERNAME_REGEX.test(candidate)) {
    return {
      ok: false,
      error: 'Username GitHub hanya boleh berisi huruf, angka, dan tanda hubung (-).',
    };
  }

  return { ok: true, username: candidate };
}

export function normalizeGithubRepos(
  rawRepos: RawGithubRepoApi[],
  limit = 6,
): CuratedRepo[] {
  return rawRepos
    .filter((repo) => !repo.fork)
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return Date.parse(b.updated_at) - Date.parse(a.updated_at);
    })
    .slice(0, limit)
    .map((repo) => {
      const parsedDate = new Date(repo.updated_at);
      const formattedDate = Number.isNaN(parsedDate.getTime())
        ? 'Baru diperbarui'
        : parsedDate.toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          });

      return {
        name: repo.name,
        fullName: repo.full_name,
        description:
          repo.description?.trim() ||
          'Repositori open source publik di GitHub.',
        language: repo.language || 'Lainnya',
        stars: repo.stargazers_count,
        license:
          repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION'
            ? repo.license.spdx_id
            : 'Open Source',
        updatedAt: formattedDate,
        url: repo.html_url,
      };
    });
}
