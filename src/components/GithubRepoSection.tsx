import { ArrowRight, ArrowUpRight, Lock, Star } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { UI_STRINGS } from '../data/i18n';
import { getSiteConfig } from '../data/siteConfig';
import { buildSoftwareHash } from '../utils/portfolioLogic';

interface GithubRepoSectionProps {
  onOpenSoftware: (slug: string) => void;
}

export function GithubRepoSection({ onOpenSoftware }: GithubRepoSectionProps) {
  const { lang } = usePreferences();
  const siteConfig = getSiteConfig(lang);
  const t = UI_STRINGS[lang].repos;

  return (
    <section
      id="repositori"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-sky-400">
            {t.eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            {t.heading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {t.descPrefix}{' '}
            <span className="font-medium text-slate-900 dark:text-white">asdofficial</span>.{' '}
            {t.descMid}{' '}
            <a
              href="https://layarkata.web.id"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#0284C7] hover:underline dark:text-sky-400"
            >
              layarkata.web.id
            </a>
            .
          </p>
        </div>

        <a
          href={siteConfig.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="glass-pill inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-medium text-slate-800 transition-colors hover:text-[#0284C7] dark:text-slate-100 dark:hover:text-sky-400"
        >
          <span>{t.profileBtn}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {siteConfig.curatedRepos.map((repo) => (
          <div
            key={repo.fullName}
            className="glass-card flex flex-col justify-between rounded-2xl p-6 transition-transform duration-150 hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-display text-base font-semibold text-slate-950 transition-colors hover:text-[#0284C7] dark:text-white dark:hover:text-sky-400 break-all"
                >
                  {repo.fullName}
                </a>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${repo.fullName} on GitHub`}
                  className="shrink-0 text-slate-500 transition-colors hover:text-[#0284C7] dark:text-slate-400 dark:hover:text-sky-400"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {repo.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3.5 text-xs text-slate-600 dark:border-white/10 dark:text-slate-400">
              <div className="flex items-center gap-3">
                <span className="font-medium text-slate-800 dark:text-slate-200">{repo.language}</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Star className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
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
                  className="inline-flex items-center gap-1 font-semibold text-[#0284C7] hover:underline dark:text-sky-400"
                >
                  <span>{t.detail}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-slate-500 dark:text-slate-400">{repo.updatedAt}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card mt-4 flex flex-col justify-between gap-3 rounded-2xl px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
          <Lock className="h-3.5 w-3.5 shrink-0 text-[#0284C7] dark:text-sky-400" aria-hidden="true" />
          <span>
            <span className="font-semibold text-slate-950 dark:text-white">LayarKata (v1.5.1)</span>{' '}
            {t.layarkataBanner}
          </span>
        </div>
        <a
          href="https://layarkata.web.id"
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0284C7] hover:underline dark:text-sky-400"
        >
          <span>layarkata.web.id</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
