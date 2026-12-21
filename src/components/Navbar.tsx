import { useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { UI_STRINGS } from '../data/i18n';
import { getSiteConfig } from '../data/siteConfig';

interface NavbarProps {
  currentView: 'home' | 'software' | 'not-found';
  onNavigateHome: (section?: string) => void;
}

export function Navbar({ currentView, onNavigateHome }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, theme, toggleTheme } = usePreferences();
  const siteConfig = getSiteConfig(lang);
  const t = UI_STRINGS[lang].nav;

  const navItems = [
    { label: t.software, section: 'perangkat-lunak' },
    { label: t.tech, section: 'teknologi' },
    { label: t.repos, section: 'repositori' },
    { label: t.contact, section: 'kontak' },
  ] as const;

  const handleLinkClick = (section?: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(section);
  };

  return (
    <header className="glass-nav sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:gap-6 sm:px-8">
        <a
          href="#/"
          onClick={(event) => {
            event.preventDefault();
            handleLinkClick();
          }}
          className="font-display text-sm font-bold tracking-tight text-slate-950 transition-colors hover:text-[#0284C7] dark:text-white dark:hover:text-sky-400 whitespace-nowrap shrink-0"
        >
          {siteConfig.domain}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.section}
              href={`#${item.section}`}
              onClick={(event) => {
                event.preventDefault();
                handleLinkClick(item.section);
              }}
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:text-slate-950 hover:underline dark:hover:text-white ${
                currentView === 'software' && item.section === 'perangkat-lunak'
                  ? 'text-slate-950 underline dark:text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* Language Switcher (ID / EN) */}
          <div
            className="glass-pill inline-flex items-center rounded-full p-0.5 text-[11px] font-semibold"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'id'
                  ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'en'
                  ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle (Light / Dark) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
            title={theme === 'dark' ? t.switchToLight : t.switchToDark}
            className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition-colors hover:text-[#0284C7] dark:text-slate-200 dark:hover:text-sky-400"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-full bg-slate-950 px-4 text-xs font-medium text-white shadow-xs transition-colors duration-150 hover:bg-[#0284C7] dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400 sm:inline-flex whitespace-nowrap shrink-0"
          >
            <span>{t.github}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            className="glass-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-700 dark:text-slate-200 md:hidden"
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
          aria-label="Mobile navigation"
          className="border-t border-white/60 bg-white/80 px-5 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/90 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.section}
                href={`#${item.section}`}
                onClick={(event) => {
                  event.preventDefault();
                  handleLinkClick(item.section);
                }}
                className="py-1 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-[#0284C7] dark:text-sky-400"
            >
              <span>{t.github}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
