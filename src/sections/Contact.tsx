import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { FadeIn } from '@/components/FadeIn';
import { Section } from '@/components/Section';
import { profile } from '@/data/profile';
import { getIcon } from '@/lib/icons';

export function Contact(): JSX.Element {
  const { t } = useTranslation();
  const total = profile.contact.length;
  const lastCardSpansFullRow = total % 2 === 1;

  return (
    <Section id="contact" eyebrow={t('contact.eyebrow')} title={t('contact.title')} subtitle={t('contact.subtitle')}>
      <div className="grid gap-4 sm:grid-cols-2">
        {profile.contact.map((link, index) => {
          const Icon = getIcon(link.icon);
          const content = (
            <>
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink-100 text-ink-700 transition-colors duration-200 group-hover:bg-accent-600 group-hover:text-white dark:bg-ink-800 dark:text-ink-200"
              >
                <Icon size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink-900 dark:text-white">{t(link.labelKey)}</span>
                <span className="mt-0.5 block truncate text-sm text-ink-500 dark:text-ink-400">
                  {t(link.hintKey)}
                </span>
              </span>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="shrink-0 text-ink-400 transition-colors duration-200 group-hover:text-accent-600 dark:group-hover:text-accent-300"
              />
            </>
          );

          const sharedClasses =
            'group flex min-w-0 items-center gap-4 rounded-card border border-ink-200 bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent-300 hover:shadow-md hover:shadow-ink-900/5 dark:border-ink-800 dark:bg-ink-900 dark:hover:border-accent-600 dark:hover:shadow-black/20';

          return (
            <FadeIn
              key={link.id}
              delay={index * 0.05}
              className={`min-w-0 ${lastCardSpansFullRow && index === total - 1 ? 'sm:col-span-2' : ''}`}
            >
              {link.href ? (
                <a
                  href={link.href}
                  className={sharedClasses}
                  {...(link.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                >
                  {content}
                </a>
              ) : (
                <span className={sharedClasses}>{content}</span>
              )}
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}

export default Contact;
