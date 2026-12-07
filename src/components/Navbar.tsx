import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface NavbarProps {
  currentView: 'home' | 'software' | 'not-found';
  onNavigateHome: (section?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Software', section: 'perangkat-lunak' },
  { label: 'Teknologi', section: 'teknologi' },
  { label: 'Repositori', section: 'repositori' },
  { label: 'Kontak', section: 'kontak' },
] as const;

export function Navbar({ currentView, onNavigateHome }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (section?: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(section);
  };

  return (
    <header className="glass-nav sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#/"
          onClick={(event) => {
            event.preventDefault();
            handleLinkClick();
          }}
          className="font-display text-sm font-bold tracking-tight text-slate-950 transition-colors hover:text-[#0284C7] whitespace-nowrap shrink-0"
        >
          {SITE_CONFIG.domain}
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.section}
              href={`#${item.section}`}
              onClick={(event) => {
                event.preventDefault();
                handleLinkClick(item.section);
              }}
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:text-slate-950 hover:underline ${
                currentView === 'software' && item.section === 'perangkat-lunak'
                  ? 'text-slate-950 underline'
                  : 'text-slate-700'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-slate-950 px-4 text-xs font-medium text-white shadow-xs transition-colors duration-150 hover:bg-[#0284C7] whitespace-nowrap shrink-0"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-700 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="border-t border-white/60 bg-white/70 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.section}
                href={`#${item.section}`}
                onClick={(event) => {
                  event.preventDefault();
                  handleLinkClick(item.section);
                }}
                className="py-1 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
