import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Lock, X } from 'lucide-react';
import { SOFTWARE_PROJECTS, type ProjectCategory } from '../data/projects';
import { SITE_CONFIG, type EngineeringNote } from '../data/siteConfig';
import { buildSoftwareHash, filterProjects } from '../utils/portfolioLogic';
import { GithubRepoSection } from './GithubRepoSection';
import { HeroTechShowcase } from './HeroTechShowcase';
import { SoftwarePreviewFrame } from './SoftwarePreviewFrame';

interface HomePageProps {
  onOpenSoftware: (slug: string) => void;
}

const CATEGORY_TABS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'windows', label: 'Windows' },
  { id: 'web', label: 'Web App' },
];

export function HomePage({ onOpenSoftware }: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProjectCategory>('all');
  const [activeNote, setActiveNote] = useState<EngineeringNote | null>(null);
  const [handleCopied, setHandleCopied] = useState(false);

  const visibleProjects = filterProjects(SOFTWARE_PROJECTS, selectedCategory);

  useEffect(() => {
    if (!activeNote) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveNote(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeNote]);

  const handleCopyDomain = () => {
    setHandleCopied(true);
    window.setTimeout(() => setHandleCopied(false), 2000);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(SITE_CONFIG.githubUrl).catch(() => {});
    }
  };

  return (
    <main>
      {/* Hero Split Section */}
      <section className="mx-auto max-w-6xl px-5 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="glass-pill inline-flex rounded-full px-3.5 py-1 font-mono text-[11px] font-medium text-slate-700">
                {SITE_CONFIG.heroKicker}
              </p>
              <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                {SITE_CONFIG.heroTitle}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {SITE_CONFIG.heroLead}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#perangkat-lunak"
                onClick={(event) => {
                  event.preventDefault();
                  document
                    .getElementById('perangkat-lunak')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#0284C7]"
              >
                <span>Lihat Software</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-pill inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium text-slate-800 transition-colors hover:text-[#0284C7]"
              >
                <span>github.com/{SITE_CONFIG.githubHandle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroTechShowcase onOpenSoftware={onOpenSoftware} />
          </div>
        </div>

        {/* Hero Metrics Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.heroMetrics.map((metric) => (
            <div key={metric.label} className="glass-card rounded-2xl p-5">
              <p className="font-mono text-2xl font-bold text-slate-950 tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-800">{metric.label}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Software Showcase */}
      <section
        id="perangkat-lunak"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-bold text-[#0284C7]">
              Aplikasi Utama
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              Perangkat lunak yang aktif dirawat
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === tab.id
                    ? 'bg-slate-950 text-white'
                    : 'glass-pill text-slate-700 hover:text-slate-950'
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
              className="glass-card flex flex-col justify-between rounded-2xl p-5 sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] font-medium text-slate-700">
                    {project.categoryLabel}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-[11px] text-slate-600">
                    <span>{project.version}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      {project.isPrivate && (
                        <Lock className="h-3 w-3 text-[#0284C7]" aria-hidden="true" />
                      )}
                      {project.visibilityLabel}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-slate-950">
                  {project.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {project.tagline}
                </p>

                <div className="mt-5">
                  <SoftwarePreviewFrame slug={project.slug} interactive size="card" />
                </div>

                <ul className="mt-5 space-y-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4">
                <a
                  href={buildSoftwareHash(project.slug)}
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenSoftware(project.slug);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:underline"
                >
                  <span>Baca spesifikasi & arsitektur</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-pill inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-slate-800 transition-colors hover:text-[#0284C7]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-slate-500">
                    Repo privat
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Other Public Utilities */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {SITE_CONFIG.otherUtilities.map((util) => (
            <a
              key={util.name}
              href={util.url}
              target="_blank"
              rel="noreferrer"
              className="glass-card group flex flex-col justify-between rounded-2xl p-5 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#0284C7]">
                    {util.tag}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-500 transition-colors group-hover:text-[#0284C7]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-slate-950">
                  {util.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {util.description}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-3 font-mono text-[11px] text-slate-500">
                <span>{util.language}</span>
                <span>·</span>
                <span>{util.size}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold text-[#0284C7]">
            Cara Kerja
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Prinsip dasar setiap rilis
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {SITE_CONFIG.principles.map((item) => (
            <div key={item.index} className="glass-card rounded-2xl p-6">
              <p className="font-mono text-xs font-bold text-[#0284C7]">{item.index}</p>
              <h3 className="mt-2.5 font-display text-base font-semibold text-slate-950">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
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
          <p className="font-mono text-xs font-bold text-[#0284C7]">
            Teknologi
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Alat dan lapisan yang dipakai
          </h2>
        </div>

        <div className="glass-card mt-8 overflow-hidden rounded-2xl">
          <div className="divide-y divide-slate-200/70">
            {SITE_CONFIG.stackMatrix.map((row) => (
              <div
                key={row.layer}
                className="grid grid-cols-1 gap-2 px-5 py-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-6"
              >
                <div className="font-display text-sm font-semibold text-slate-950 lg:col-span-3">
                  {row.layer}
                </div>
                <div className="font-mono text-xs text-[#0284C7] lg:col-span-4">
                  {row.tools}
                </div>
                <div className="text-xs leading-relaxed text-slate-600 lg:col-span-5">
                  {row.rationale}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Public GitHub Repositories */}
      <GithubRepoSection onOpenSoftware={onOpenSoftware} />

      {/* Engineering Notes */}
      <section
        id="catatan"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold text-[#0284C7]">
            Catatan Teknis
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Keputusan di balik proyek
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {SITE_CONFIG.notes.map((note) => (
            <button
              key={note.slug}
              type="button"
              onClick={() => setActiveNote(note)}
              className="glass-card flex flex-col justify-between rounded-2xl p-6 text-left transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
                  <span>{note.topic}</span>
                  <span>{note.readTime}</span>
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-slate-950">
                  {note.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {note.excerpt}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7]">
                <span>Baca catatan</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Contact / Issues */}
      <section
        id="kontak"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-10 pb-20 sm:px-8"
      >
        <div className="glass-card flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold text-[#0284C7]">
              Kontak & Laporan Bug
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-950">
              Ada kendala rilis atau masukan fitur?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Karena situs ini berjalan statis di GitHub Pages, laporan bug, verifikasi
              checksum, dan permintaan fitur untuk proyek publik ditangani langsung lewat
              GitHub Issues.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.issuesUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-slate-950 px-5 text-xs font-medium text-white transition-colors hover:bg-[#0284C7]"
            >
              <span>Buka Issues AeroBoost</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyDomain}
              className="glass-pill inline-flex h-11 items-center gap-2 rounded-full px-4 font-mono text-xs text-slate-800 transition-colors hover:text-[#0284C7]"
            >
              <span>github.com/{SITE_CONFIG.githubHandle}</span>
              {handleCopied ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Engineering Note Modal */}
      {activeNote && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeNote.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-md"
          onClick={() => setActiveNote(null)}
        >
          <article
            className="glass-card max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold text-[#0284C7]">
                  {activeNote.topic} · {activeNote.date}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-950 sm:text-2xl">
                  {activeNote.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveNote(null)}
                aria-label="Tutup catatan"
                className="glass-pill inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-700 hover:text-slate-950"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-700">
              {activeNote.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-sky-200/80 bg-sky-50/70 p-4 text-xs leading-relaxed text-slate-800">
              <span className="font-mono font-bold text-[#0284C7]">Inti: </span>
              {activeNote.takeaway}
            </div>
          </article>
        </div>
      )}
    </main>
  );
}
