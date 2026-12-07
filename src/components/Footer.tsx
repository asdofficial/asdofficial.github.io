import { SOFTWARE_PROJECTS } from '../data/projects';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildSoftwareHash } from '../utils/portfolioLogic';

interface FooterProps {
  onNavigateHome: (section?: string) => void;
  onOpenSoftware: (slug: string) => void;
}

export function Footer({ onNavigateHome, onOpenSoftware }: FooterProps) {
  return (
    <footer className="border-t border-white/70 bg-white/40 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center">
        <div className="space-y-1.5">
          <p className="font-display text-sm font-bold text-slate-950">
            {SITE_CONFIG.domain}
          </p>
          <p className="text-xs text-slate-600">
            © 2026 {SITE_CONFIG.name} · Situs statis GitHub Pages.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-700">
          {SOFTWARE_PROJECTS.map((project) => (
            <a
              key={project.slug}
              href={buildSoftwareHash(project.slug)}
              onClick={(event) => {
                event.preventDefault();
                onOpenSoftware(project.slug);
              }}
              className="transition-colors hover:text-slate-950 whitespace-nowrap"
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
            className="transition-colors hover:text-slate-950 whitespace-nowrap"
          >
            Teknologi
          </a>
          <a
            href="#repositori"
            onClick={(event) => {
              event.preventDefault();
              onNavigateHome('repositori');
            }}
            className="transition-colors hover:text-slate-950 whitespace-nowrap"
          >
            Repositori
          </a>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#0284C7] whitespace-nowrap"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
