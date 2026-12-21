import { usePreferences } from '../context/PreferencesContext';
import { UI_STRINGS } from '../data/i18n';
import { getSoftwareProjects } from '../data/projects';
import { getSiteConfig } from '../data/siteConfig';
import { buildSoftwareHash } from '../utils/portfolioLogic';

interface FooterProps {
  onNavigateHome: (section?: string) => void;
  onOpenSoftware: (slug: string) => void;
}

export function Footer({ onNavigateHome, onOpenSoftware }: FooterProps) {
  const { lang } = usePreferences();
  const siteConfig = getSiteConfig(lang);
  const projects = getSoftwareProjects(lang);
  const t = UI_STRINGS[lang];

  return (
    <footer className="border-t border-white/70 bg-white/40 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/50">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center">
        <div className="space-y-1.5">
          <p className="font-display text-sm font-bold text-slate-950 dark:text-white">
            {siteConfig.domain}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            © 2026 {siteConfig.name} · {t.footer.note}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-700 dark:text-slate-300">
          {projects.map((project) => (
            <a
              key={project.slug}
              href={buildSoftwareHash(project.slug)}
              onClick={(event) => {
                event.preventDefault();
                onOpenSoftware(project.slug);
              }}
              className="transition-colors hover:text-slate-950 dark:hover:text-white whitespace-nowrap"
            >
              {project.name}
            </a>
          ))}
          <a
            href="#teknologi"
            onClick={(event) => {
              event.preventDefault();
              onNavigateHome('teknologi');
            }}
            className="transition-colors hover:text-slate-950 dark:hover:text-white whitespace-nowrap"
          >
            {t.nav.tech}
          </a>
          <a
            href="#repositori"
            onClick={(event) => {
              event.preventDefault();
              onNavigateHome('repositori');
            }}
            className="transition-colors hover:text-slate-950 dark:hover:text-white whitespace-nowrap"
          >
            {t.nav.repos}
          </a>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#0284C7] dark:hover:text-sky-400 whitespace-nowrap"
          >
            {t.nav.github}
          </a>
        </div>
      </div>
    </footer>
  );
}
