import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Loader2, RotateCcw, Star } from 'lucide-react';
import { SITE_CONFIG, type CuratedRepo } from '../data/siteConfig';
import {
  buildSoftwareHash,
  extractGithubUsername,
  normalizeGithubRepos,
  type RawGithubRepoApi,
} from '../utils/portfolioLogic';

interface GithubRepoSectionProps {
  onOpenSoftware: (slug: string) => void;
}

export function GithubRepoSection({ onOpenSoftware }: GithubRepoSectionProps) {
  const [usernameInput, setUsernameInput] = useState('');
  const [loadedUser, setLoadedUser] = useState<string | null>(null);
  const [repos, setRepos] = useState<CuratedRepo[]>(SITE_CONFIG.curatedRepos);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFetchRepos = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = extractGithubUsername(usernameInput);
    if (!parsed.ok || !parsed.username) {
      setErrorMessage(parsed.error ?? 'Username GitHub belum valid.');
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(parsed.username)}/repos?sort=updated&per_page=12`,
        {
          headers: {
            Accept: 'application/vnd.github+json',
          },
        },
      );

      if (response.status === 404) {
        setErrorMessage(
          `Akun GitHub "${parsed.username}" tidak ditemukan. Periksa kembali ejaan username publiknya.`,
        );
        setIsLoading(false);
        return;
      }

      if (response.status === 403) {
        setErrorMessage(
          'Batas permintaan publik GitHub API sedang penuh sementara. Coba lagi beberapa menit lagi.',
        );
        setIsLoading(false);
        return;
      }

      if (!response.ok) {
        setErrorMessage('Gagal mengambil daftar repositori dari GitHub API.');
        setIsLoading(false);
        return;
      }

      const data = (await response.json()) as RawGithubRepoApi[];
      const normalized = normalizeGithubRepos(data, 6);

      if (normalized.length === 0) {
        setErrorMessage(
          `Akun "${parsed.username}" belum memiliki repositori publik non-fork.`,
        );
        setIsLoading(false);
        return;
      }

      setRepos(normalized);
      setLoadedUser(parsed.username);
    } catch {
      setErrorMessage(
        'Koneksi ke GitHub API terganggu. Daftar repositori bawaan tetap ditampilkan.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setUsernameInput('');
    setLoadedUser(null);
    setErrorMessage(null);
    setRepos(SITE_CONFIG.curatedRepos);
  };

  return (
    <section
      id="repositori"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold text-[#0284C7]">
            Repositori Publik
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Kode sumber terbuka di GitHub
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Menampilkan repositori publik dari{' '}
            <span className="font-mono text-slate-900">asdofficial</span> dan{' '}
            <span className="font-mono text-slate-900">aizz-SolDev</span>. Proyek privat
            seperti LayarKata tidak dimuat di sini. Anda juga bisa mengecek akun GitHub
            publik lain lewat kotak di samping.
          </p>
        </div>

        <form
          onSubmit={handleFetchRepos}
          className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto"
          noValidate
        >
          <label htmlFor="github-username-input" className="sr-only">
            Username GitHub publik
          </label>
          <input
            id="github-username-input"
            type="text"
            value={usernameInput}
            onChange={(event) => setUsernameInput(event.target.value)}
            placeholder="Username GitHub (mis. asdofficial)"
            className="glass-pill h-10 w-full rounded-full px-4 font-mono text-xs text-slate-900 placeholder:text-slate-500 focus:border-[#0284C7] focus:outline-none sm:w-64"
          />
          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-slate-950 px-5 text-xs font-medium text-white transition-colors hover:bg-[#0284C7] disabled:opacity-60 whitespace-nowrap"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Memuat</span>
                </>
              ) : (
                <span>Muat Repo</span>
              )}
            </button>
            {loadedUser && (
              <button
                type="button"
                onClick={handleReset}
                className="glass-pill inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-slate-700 transition-colors hover:text-slate-950 whitespace-nowrap"
                title="Kembali ke repositori ASD Official"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </form>
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-amber-300/80 bg-amber-50/85 px-4 py-2.5 text-xs text-amber-950 backdrop-blur-md"
        >
          {errorMessage}
        </p>
      )}

      {loadedUser && (
        <p className="mt-4 font-mono text-xs text-slate-600">
          Menampilkan {repos.length} repositori publik milik{' '}
          <span className="font-bold text-slate-950">@{loadedUser}</span>
        </p>
      )}

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {repos.map((repo) => (
          <div
            key={repo.fullName}
            className="glass-card flex flex-col justify-between rounded-2xl p-5 transition-transform duration-150 hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm font-bold text-slate-950 transition-colors hover:text-[#0284C7] break-all"
                >
                  {repo.fullName}
                </a>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Buka ${repo.fullName} di GitHub`}
                  className="shrink-0 text-slate-500 transition-colors hover:text-[#0284C7]"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                {repo.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3.5 font-mono text-[11px] text-slate-600">
              <div className="flex items-center gap-3">
                <span>{repo.language}</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Star className="h-3 w-3 text-slate-500" aria-hidden="true" />
                  {repo.stars}
                </span>
                <span>{repo.license}</span>
              </div>

              {repo.featuredSlug ? (
                <a
                  href={buildSoftwareHash(repo.featuredSlug)}
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenSoftware(repo.featuredSlug!);
                  }}
                  className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#0284C7] hover:underline"
                >
                  <span>Detail</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-slate-500">{repo.updatedAt}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
