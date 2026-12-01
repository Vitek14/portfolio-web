import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { profile } from '@/data/profile';

export function Footer(): JSX.Element {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const displayName = t('profile.name', { defaultValue: profile.shortName });

  return (
    <footer className="border-t border-ink-200 py-8 dark:border-ink-800">
      <div className="section-shell flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-ink-600 dark:text-ink-300">
            © {year} {displayName}. {t('footer.rights')}
          </p>
        </div>

        <a
          href="#hero"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition-colors duration-200 hover:text-accent-700 dark:text-ink-300 dark:hover:text-accent-300"
        >
          {t('footer.backToTop')}
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
