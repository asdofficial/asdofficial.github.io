import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { SoftwareDetailPage } from './components/SoftwareDetailPage';
import { PreferencesProvider, usePreferences } from './context/PreferencesContext';
import { UI_STRINGS } from './data/i18n';
import { getProjectBySlug, SOFTWARE_PROJECTS } from './data/projects';
import { getSiteConfig } from './data/siteConfig';
import {
  buildHomeHash,
  buildSoftwareHash,
  parseRoute,
  type AppRoute,
} from './utils/portfolioLogic';

const VALID_SLUGS = SOFTWARE_PROJECTS.map((project) => project.slug);

function AppContent() {
  const { lang } = usePreferences();
  const siteConfig = getSiteConfig(lang);
  const t = UI_STRINGS[lang];

  const [route, setRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.hash, VALID_SLUGS),
  );

  useEffect(() => {
    const syncFromHash = () => {
      const nextRoute = parseRoute(window.location.hash, VALID_SLUGS);
      setRoute(nextRoute);
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    if (route.view === 'software') {
      const activeProject = getProjectBySlug(route.slug, lang);
      document.title = activeProject
        ? `${activeProject.name} (${activeProject.version}) · ${siteConfig.name}`
        : `${siteConfig.name} · ${siteConfig.role}`;
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (route.view === 'not-found') {
      document.title = `${t.notFound.title} · ${siteConfig.name}`;
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    document.title = `${siteConfig.name} · ${siteConfig.role}`;
    if (route.section) {
      window.requestAnimationFrame(() => {
        const element = document.getElementById(route.section!);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }, [route, lang, siteConfig.name, siteConfig.role, t.notFound.title]);

  const navigateHome = useCallback((section?: string) => {
    const nextHash = buildHomeHash(section);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else if (section) {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openSoftware = useCallback((slug: string) => {
    const nextHash = buildSoftwareHash(slug);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const activeSoftware =
    route.view === 'software' ? getProjectBySlug(route.slug, lang) : undefined;

  return (
    <div className="min-h-screen text-[#0B1220] dark:text-slate-100">
      <Navbar currentView={route.view} onNavigateHome={navigateHome} />

      {route.view === 'home' && <HomePage onOpenSoftware={openSoftware} />}

      {route.view === 'software' && activeSoftware && (
        <SoftwareDetailPage
          project={activeSoftware}
          onNavigateHome={() => navigateHome()}
          onOpenSoftware={openSoftware}
        />
      )}

      {route.view === 'not-found' && (
        <main className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
          <div className="glass-card rounded-2xl p-8 sm:p-10">
            <p className="text-xs font-semibold text-[#0284C7] dark:text-sky-400">404</p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">
              {t.notFound.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t.notFound.bodyPrefix}{' '}
              <span className="font-mono text-slate-900 dark:text-white">#{route.rawPath}</span>{' '}
              {t.notFound.bodySuffix} {siteConfig.domain}.
            </p>
            <button
              type="button"
              onClick={() => navigateHome()}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0284C7] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t.notFound.backHome}
            </button>
          </div>
        </main>
      )}

      <Footer onNavigateHome={navigateHome} onOpenSoftware={openSoftware} />
    </div>
  );
}

export default function App() {
  return (
    <PreferencesProvider>
      <AppContent />
    </PreferencesProvider>
  );
}
