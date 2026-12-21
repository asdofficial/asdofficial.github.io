import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  Lock,
  Maximize2,
  Search,
  X,
} from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { UI_STRINGS } from '../data/i18n';
import { getSoftwareProjects, type SoftwareProject } from '../data/projects';
import { useProductManifest } from '../hooks/useProductManifest';
import { buildSoftwareHash, filterShortcuts } from '../utils/portfolioLogic';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { SoftwarePreviewFrame } from './SoftwarePreviewFrame';

interface SoftwareDetailPageProps {
  project: SoftwareProject;
  onNavigateHome: () => void;
  onOpenSoftware: (slug: string) => void;
}

export function SoftwareDetailPage({
  project: rawProject,
  onNavigateHome,
  onOpenSoftware,
}: SoftwareDetailPageProps) {
  const { lang } = usePreferences();
  const t = UI_STRINGS[lang].detail;
  const project = useProductManifest(rawProject);

  const sectionLinks = [
    { id: 'ringkasan', label: t.sections.overview },
    { id: 'fitur', label: t.sections.features },
    { id: 'arsitektur', label: t.sections.architecture },
    { id: 'instalasi', label: t.sections.install },
    { id: 'pintasan', label: t.sections.shortcuts },
    { id: 'riwayat-rilis', label: t.sections.releases },
    { id: 'faq', label: t.sections.faq },
  ] as const;

  const [selectedInstallId, setSelectedInstallId] = useState<string>(
    project.installMethods[0]?.id ?? 'exe',
  );
  const [copiedCommand, setCopiedCommand] = useState(false);
  const [shortcutQuery, setShortcutQuery] = useState('');
  const [openReleaseVersion, setOpenReleaseVersion] = useState<string>(
    project.releases[0]?.version ?? '',
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setSelectedInstallId(project.installMethods[0]?.id ?? 'exe');
    setCopiedCommand(false);
    setShortcutQuery('');
    setOpenReleaseVersion(project.releases[0]?.version ?? '');
    setOpenFaqIndex(0);
    setLightboxOpen(false);
  }, [project.slug, project.installMethods, project.releases]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  const activeInstall =
    project.installMethods.find((method) => method.id === selectedInstallId) ??
    project.installMethods[0];

  const filteredShortcuts = filterShortcuts(project.shortcuts, shortcutQuery);
  const otherProjects = getSoftwareProjects(lang).filter((item) => item.slug !== project.slug);

  const handleCopyCommand = () => {
    if (!activeInstall) return;
    setCopiedCommand(true);
    window.setTimeout(() => setCopiedCommand(false), 2000);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(activeInstall.command).catch(() => {});
    }
  };

  const scrollToDetailSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      {/* Breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onNavigateHome}
          className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.backHome}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span className="glass-pill rounded-full px-3 py-1">{project.categoryLabel}</span>
          <span className="glass-pill rounded-full px-3 py-1">{project.version}</span>
          <span className="glass-pill rounded-full px-3 py-1">{project.visibilityLabel}</span>
        </div>
      </div>

      {/* Hero Split */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0284C7] dark:text-sky-400">
            {project.stackSummary}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            {project.name}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-200">
            {project.tagline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.downloadUrl ? (
              <a
                href={project.downloadUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-slate-950 px-5 text-xs font-medium text-white transition-colors hover:bg-[#0284C7] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {t.download} {project.downloadFilename ?? t.latestRelease}
                </span>
              </a>
            ) : project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-slate-950 px-5 text-xs font-medium text-white transition-colors hover:bg-[#0284C7] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>{t.openWebsite}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}

            {project.isPrivate && (
              <span className="glass-pill inline-flex h-10 items-center gap-2 rounded-full px-4 text-xs font-medium text-slate-700 dark:text-slate-200">
                <Lock className="h-3.5 w-3.5 text-[#0284C7] dark:text-sky-400" aria-hidden="true" />
                <span>{t.privateRepo}</span>
              </span>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-pill inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-medium text-slate-800 transition-colors hover:text-[#0284C7] dark:text-slate-100 dark:hover:text-sky-400"
              >
                <span>{t.openGithub}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.platforms.map((platform) => (
              <span
                key={platform}
                className="glass-pill rounded-full px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                {platform}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="glass-card rounded-2xl p-3">
            <SoftwarePreviewFrame slug={project.slug} interactive size="detail" />
            <div className="mt-2.5 flex items-center justify-between px-1">
              <span className="text-xs text-slate-600 dark:text-slate-300">
                {t.interactivePreview} {project.name}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0284C7] hover:underline dark:text-sky-400"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.enlarge}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section Jump Bar */}
      <nav
        aria-label="Section navigation"
        className="glass-card mt-10 flex flex-wrap items-center gap-2 rounded-2xl p-2.5"
      >
        {sectionLinks.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToDetailSection(item.id)}
            className="rounded-xl px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-white/80 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Overview & Specs */}
      <section id="ringkasan" className="mt-12 scroll-mt-24 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="glass-card rounded-2xl p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
            {t.problemTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.problemStatement}
          </p>
          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7] dark:bg-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card rounded-2xl p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
            {t.specsTitle}
          </h2>
          <dl className="mt-4 divide-y divide-slate-200/70 dark:divide-white/10">
            {project.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {spec.label}
                </dt>
                <dd className="text-xs font-medium text-slate-900 dark:text-slate-100 sm:text-right">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Features */}
      <section id="fitur" className="mt-14 scroll-mt-24">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
          {t.sections.features}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {project.features.map((feature) => (
            <div key={feature.title} className="glass-card rounded-2xl p-5">
              <h3 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section id="arsitektur" className="mt-14 scroll-mt-24">
        <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
          {t.architectureTitle}
        </h2>
        <ArchitectureDiagram project={project} />
      </section>

      {/* Install & Verify */}
      <section id="instalasi" className="mt-14 scroll-mt-24">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
          {project.isPrivate ? t.installTitlePrivate : t.installTitlePublic}
        </h2>
        <div className="glass-card mt-5 overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200/70 px-5 py-3.5 dark:border-white/10">
            {project.installMethods.map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => {
                  setSelectedInstallId(method.id);
                  setCopiedCommand(false);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeInstall?.id === method.id
                    ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                    : 'glass-pill text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {method.platform}
              </button>
            ))}
          </div>

          {activeInstall && (
            <div className="space-y-4 p-5 sm:p-6">
              <div className="glass-dark flex items-start justify-between gap-3 rounded-xl p-4">
                <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-100">
                  <code>{activeInstall.command}</code>
                </pre>
                <button
                  type="button"
                  onClick={handleCopyCommand}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 font-mono text-[11px] text-slate-100 transition-colors hover:border-white/30"
                >
                  {copiedCommand ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.copy}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                <div className="rounded-xl border border-white/80 bg-white/55 p-3.5 dark:border-white/10 dark:bg-slate-800/50">
                  <p className="font-medium text-slate-500 dark:text-slate-400">{t.sizeLabel}</p>
                  <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                    {activeInstall.fileSize}
                  </p>
                </div>
                <div className="rounded-xl border border-white/80 bg-white/55 p-3.5 dark:border-white/10 dark:bg-slate-800/50">
                  <p className="font-medium text-slate-500 dark:text-slate-400">{t.reqLabel}</p>
                  <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                    {activeInstall.requirement}
                  </p>
                </div>
                <div className="rounded-xl border border-white/80 bg-white/55 p-3.5 dark:border-white/10 dark:bg-slate-800/50">
                  <p className="font-medium text-slate-500 dark:text-slate-400">SHA-256</p>
                  <p className="mt-1 break-all font-mono text-[11px] text-slate-900 dark:text-slate-100">
                    {activeInstall.sha256}
                  </p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {activeInstall.notes}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Modes & Controls */}
      <section id="pintasan" className="mt-14 scroll-mt-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
            {t.sections.shortcuts}
          </h2>
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500 dark:text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={shortcutQuery}
              onChange={(event) => setShortcutQuery(event.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchAria}
              className="glass-pill h-9 w-full rounded-full pl-9 pr-4 text-xs text-slate-900 placeholder:text-slate-500 focus:border-[#0284C7] focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="glass-card mt-5 overflow-hidden rounded-2xl">
          {filteredShortcuts.length === 0 ? (
            <p className="p-6 text-center text-xs text-slate-600 dark:text-slate-400">
              {t.noShortcutMatch} "{shortcutQuery}".
            </p>
          ) : (
            <div className="divide-y divide-slate-200/70 dark:divide-white/10">
              {filteredShortcuts.map((item) => (
                <div
                  key={`${item.group}-${item.keys.join('-')}`}
                  className="flex flex-col justify-between gap-2 px-5 py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-md bg-slate-900/5 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                      {item.group}
                    </span>
                    <span className="text-sm text-slate-800 dark:text-slate-200">
                      {item.action}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {item.keys.map((keyLabel) => (
                      <kbd
                        key={keyLabel}
                        className="glass-pill rounded-md px-2 py-0.5 font-mono text-[11px] font-medium text-slate-900 dark:text-slate-100"
                      >
                        {keyLabel}
                      </kbd>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Release History */}
      <section id="riwayat-rilis" className="mt-14 scroll-mt-24">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
          {t.sections.releases}
        </h2>
        <div className="mt-5 space-y-3">
          {project.releases.map((release) => {
            const isOpen = openReleaseVersion === release.version;
            return (
              <div key={release.version} className="glass-card overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() =>
                    setOpenReleaseVersion((prev) =>
                      prev === release.version ? '' : release.version,
                    )
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-bold text-slate-950 dark:text-white">
                        {release.version}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {release.date}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      {release.summary}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform dark:text-slate-400 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-200/70 px-5 py-4 dark:border-white/10">
                    <ul className="space-y-2">
                      {release.changes.map((change) => (
                        <li
                          key={change.text}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                        >
                          <span className="mt-0.5 rounded bg-slate-950/5 px-1.5 py-0.5 text-[10px] font-semibold text-slate-800 dark:bg-white/10 dark:text-slate-200">
                            {change.type}
                          </span>
                          <span>{change.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mt-14 scroll-mt-24">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
          {t.faqTitle}
        </h2>
        <div className="mt-5 space-y-3">
          {project.faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={faq.question} className="glass-card overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaqIndex((prev) => (prev === index ? null : index))
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-slate-950 dark:text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform dark:text-slate-400 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-200/70 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Other Projects */}
      {otherProjects.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
            {t.otherProjects}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherProjects.map((item) => (
              <a
                key={item.slug}
                href={buildSoftwareHash(item.slug)}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenSoftware(item.slug);
                }}
                className="glass-card flex flex-col justify-between rounded-2xl p-5 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{item.categoryLabel}</span>
                    <span>{item.version}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold text-slate-950 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.tagline}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] dark:text-sky-400">
                  <span>{t.viewDetail}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-md"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="glass-card w-full max-w-4xl rounded-2xl p-4 sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-950 dark:text-white">
                {project.name} · {project.version}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={t.closePreview}
                className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <SoftwarePreviewFrame slug={project.slug} interactive size="lightbox" />
          </div>
        </div>
      )}
    </main>
  );
}
