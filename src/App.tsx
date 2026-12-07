import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { SoftwareDetailPage } from './components/SoftwareDetailPage';
import { getProjectBySlug, SOFTWARE_PROJECTS } from './data/projects';
import { SITE_CONFIG } from './data/siteConfig';
import {
  buildHomeHash,
  buildSoftwareHash,
  parseRoute,
  type AppRoute,
} from './utils/portfolioLogic';

const VALID_SLUGS = SOFTWARE_PROJECTS.map((project) => project.slug);

export default function App() {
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
      const activeProject = getProjectBySlug(route.slug);
      document.title = activeProject
        ? `${activeProject.name} (${activeProject.version}) · ${SITE_CONFIG.name}`
        : `${SITE_CONFIG.name} · Windows Utilities & Web Tools`;
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (route.view === 'not-found') {
      document.title = `Halaman tidak ditemukan · ${SITE_CONFIG.name}`;
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    document.title = `${SITE_CONFIG.name} · Windows Utilities & Web Tools`;
    if (route.section) {
      window.requestAnimationFrame(() => {
        const element = document.getElementById(route.section!);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }, [route]);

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
    route.view === 'software' ? getProjectBySlug(route.slug) : undefined;

  return (
    <div className="min-h-screen text-[#0B1220]">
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
            <p className="font-mono text-xs font-bold text-[#0284C7]">404</p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950">
              Halaman tidak ditemukan
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Alamat <span className="font-mono text-slate-900">#{route.rawPath}</span> tidak
              cocok dengan halaman software atau bagian mana pun di {SITE_CONFIG.domain}.
            </p>
            <button
              type="button"
              onClick={() => navigateHome()}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0284C7]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali ke beranda
            </button>
          </div>
        </main>
      )}

      <Footer onNavigateHome={navigateHome} onOpenSoftware={openSoftware} />
    </div>
  );
}
