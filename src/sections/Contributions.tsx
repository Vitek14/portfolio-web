import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Card } from '@/components/Card';
import { FadeIn } from '@/components/FadeIn';
import { Section } from '@/components/Section';
import { profile } from '@/data/profile';
import { getIcon } from '@/lib/icons';

export function Contributions(): JSX.Element {
  const { t } = useTranslation();

  return (
    <Section
      id="contributions"
      eyebrow={t('contributions.eyebrow')}
      title={t('contributions.title')}
      subtitle={t('contributions.subtitle')}
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {profile.contributions.map((contribution, index) => {
          const Icon = getIcon(contribution.icon);
          return (
            <FadeIn key={contribution.id} delay={index * 0.06}>
              <Card interactive className="flex h-full flex-col">
                <div className="mb-4 flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-700 dark:bg-ink-800 dark:text-accent-300"
                  >
                    <Icon size={17} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-mono text-sm font-semibold text-ink-900 dark:text-white">
                        {contribution.repo}
                      </h3>
                      <span className="inline-flex items-center rounded-md bg-ink-100 px-2 py-0.5 text-xs font-medium text-ink-600 dark:bg-ink-800 dark:text-ink-300">
                        {t('contributions.badge')}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="flex-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {t(contribution.descriptionKey)}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink-200 pt-4 dark:border-ink-800">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-400 dark:text-ink-500">
                    {t(contribution.metaKey)}
                  </p>
                  <a
                    href={contribution.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-700 hover:text-accent-800 hover:underline dark:text-accent-300 dark:hover:text-accent-200"
                  >
                    {t('contributions.viewRepo')}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </Card>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}

export default Contributions;
