import { Menu, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useActiveSection } from '@/hooks/useActiveSection';
import { profile } from '@/data/profile';

export function Navbar(): JSX.Element {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const sectionIds = useMemo(() => profile.nav.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const displayName = t('profile.name', { defaultValue: profile.name });

  // The monogram always uses the Latin name so the logo stays stable in every locale.
  const initials = useMemo(
    () =>
      profile.name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join(''),
    [],
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const linkClasses = (id: string) =>
    `rounded-md px-1 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
      activeSection === id
        ? 'text-accent-700 dark:text-accent-300'
        : 'text-ink-600 hover:text-ink-900 dark:text-ink-300 dark:hover:text-white'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-shadow duration-200 ${
        isScrolled
          ? 'border-ink-200 bg-page/95 shadow-sm shadow-ink-900/5 backdrop-blur dark:border-ink-800 dark:bg-ink-950/95 dark:shadow-black/30'
          : 'border-transparent bg-page dark:bg-ink-950'
      }`}
    >
      <nav className="section-shell flex h-16 items-center justify-between gap-4" aria-label="Primary">
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-ink-900 hover:text-accent-700 dark:text-white dark:hover:text-accent-300"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-600 text-sm font-bold text-white"
          >
            {initials}
          </span>
          <span className="hidden lg:inline">{displayName}</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {profile.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={linkClasses(item.id)}
              aria-current={activeSection === item.id ? 'true' : undefined}
            >
              {t(item.labelKey)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 bg-surface text-ink-700 transition-colors duration-200 hover:border-accent-300 hover:text-accent-700 lg:hidden dark:border-ink-700 dark:bg-ink-900 dark:text-ink-200 dark:hover:border-accent-600 dark:hover:text-white"
            aria-label={isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-ink-200 bg-page px-5 pb-6 pt-3 lg:hidden dark:border-ink-800 dark:bg-ink-950"
        >
          <ul className="flex flex-col gap-1">
            {profile.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    activeSection === item.id
                      ? 'bg-accent-50 text-accent-700 dark:bg-ink-900 dark:text-accent-300'
                      : 'text-ink-700 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-800'
                  }`}
                >
                  {t(item.labelKey)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;
