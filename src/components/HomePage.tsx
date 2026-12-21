import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Lock, Mail } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { UI_STRINGS } from '../data/i18n';
import { getSoftwareProjects, type ProjectCategory } from '../data/projects';
import { getSiteConfig } from '../data/siteConfig';
import { buildSoftwareHash, filterProjects } from '../utils/portfolioLogic';
import { GithubRepoSection } from './GithubRepoSection';
import { SoftwarePreviewFrame } from './SoftwarePreviewFrame';

interface HomePageProps {
  onOpenSoftware: (slug: string) => void;
}

export function HomePage({ onOpenSoftware }: HomePageProps) {
  const { lang } = usePreferences();
  const siteConfig = getSiteConfig(lang);
  const projects = getSoftwareProjects(lang);
  const t = UI_STRINGS[lang];

  const [selectedCategory, setSelectedCategory] = useState<'all' | ProjectCategory>('all');
  const [emailCopied, setEmailCopied] = useState(false);

  const visibleProjects = filterProjects(projects, selectedCategory);

  const categoryTabs: { id: 'all' | ProjectCategory; label: string }[] = [
    { id: 'all', label: t.software.tabs.all },
    { id: 'windows', label: t.software.tabs.windows },
    { id: 'mobile', label: t.software.tabs.mobile },
    { id: 'web', label: t.software.tabs.web },
  ];

  const handleCopyEmail = () => {
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2000);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(siteConfig.email).catch(() => {});
    }
  };

  return (
    <main>
      {/* Centered Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8 sm:pt-24 sm:pb-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="glass-pill inline-flex items-center rounded-full px-4 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
            {siteConfig.heroKicker}
          </p>
          <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl sm:leading-[1.12]">
            {siteConfig.heroTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
            {siteConfig.heroLead}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#perangkat-lunak"
              onClick={(event) => {
                event.preventDefault();
                document
                  .getElementById('perangkat-lunak')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-slate-950 px-6 text-sm font-medium text-white shadow-xs transition-colors duration-200 hover:bg-[#0284C7] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <span>{t.hero.viewSoftware}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-pill inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-medium text-slate-800 transition-colors duration-200 hover:text-[#0284C7] dark:text-slate-100 dark:hover:text-sky-400"
            >
              <span>github.com/{siteConfig.githubHandle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Software Showcase */}
      <section
        id="perangkat-lunak"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:px-8 sm:py-14"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-sky-400">
              {t.software.eyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              {t.software.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {categoryTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  selectedCategory === tab.id
                    ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                    : 'glass-pill text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.slug}
              className="glass-card flex flex-col justify-between rounded-2xl p-5 transition-shadow duration-200 hover:shadow-lg sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="glass-pill rounded-full px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200">
                    {project.categoryLabel}
                  </span>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span>{project.version}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      {project.isPrivate && (
                        <Lock className="h-3 w-3 text-[#0284C7] dark:text-sky-400" aria-hidden="true" />
                      )}
                      {project.visibilityLabel}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-slate-950 dark:text-white">
                  {project.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.tagline}
                </p>

                <div className="mt-5">
                  <SoftwarePreviewFrame slug={project.slug} interactive size="card" />
                </div>

                <ul className="mt-5 space-y-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7] dark:bg-sky-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4 dark:border-white/10">
                <a
                  href={buildSoftwareHash(project.slug)}
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenSoftware(project.slug);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:underline dark:text-sky-400"
                >
                  <span>{t.software.readSpecs}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-pill inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:text-[#0284C7] dark:text-slate-100 dark:hover:text-sky-400"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-pill inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:text-[#0284C7] dark:text-slate-100 dark:hover:text-sky-400"
                  >
                    <span>layarkata.web.id</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {t.software.privateRepo}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-sky-400">
            {t.principles.eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            {t.principles.heading}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {siteConfig.principles.map((item) => (
            <div key={item.index} className="glass-card rounded-2xl p-6">
              <p className="text-xs font-semibold text-[#0284C7] dark:text-sky-400 tabular-nums">
                {item.index}
              </p>
              <h3 className="mt-2 font-display text-base font-semibold text-slate-950 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stack Matrix */}
      <section
        id="teknologi"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-sky-400">
            {t.stack.eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            {t.stack.heading}
          </h2>
        </div>

        <div className="glass-card mt-8 overflow-hidden rounded-2xl">
          <div className="divide-y divide-slate-200/70 dark:divide-white/10">
            {siteConfig.stackMatrix.map((row) => (
              <div
                key={row.layer}
                className="grid grid-cols-1 gap-2 px-5 py-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-6"
              >
                <div className="font-display text-sm font-semibold text-slate-950 dark:text-white lg:col-span-3">
                  {row.layer}
                </div>
                <div className="text-xs font-medium text-[#0284C7] dark:text-sky-400 lg:col-span-4">
                  {row.tools}
                </div>
                <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 lg:col-span-5">
                  {row.rationale}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Public GitHub Repositories */}
      <GithubRepoSection onOpenSoftware={onOpenSoftware} />

      {/* General Contact */}
      <section
        id="kontak"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-10 pb-20 sm:px-8"
      >
        <div className="glass-card flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-sky-400">
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              {t.contact.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t.contact.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-slate-950 px-5 text-xs font-medium text-white transition-colors hover:bg-[#0284C7] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.contact.sendEmail}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="glass-pill inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs font-medium text-slate-800 transition-colors hover:text-[#0284C7] dark:text-slate-100 dark:hover:text-sky-400"
            >
              <span>{siteConfig.email}</span>
              {emailCopied ? (
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              )}
            </button>

            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-pill inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-xs font-medium text-slate-800 transition-colors hover:text-[#0284C7] dark:text-slate-100 dark:hover:text-sky-400"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
