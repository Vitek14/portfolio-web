import { useTranslation } from 'react-i18next';

import { FadeIn } from '@/components/FadeIn';
import { Section } from '@/components/Section';

export function About(): JSX.Element {
  const { t } = useTranslation();

  const facts = [
    { labelKey: 'about.facts.focus', valueKey: 'about.facts.focusValue' },
    { labelKey: 'about.facts.style', valueKey: 'about.facts.styleValue' },
    { labelKey: 'about.facts.stack', valueKey: 'about.facts.stackValue' },
  ];

  return (
    <Section id="about" eyebrow={t('about.eyebrow')} title={t('about.title')}>
      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <FadeIn>
          <div className="space-y-5">
            <p className="text-base leading-relaxed text-ink-700 dark:text-ink-200 sm:text-lg">
              {t('about.paragraph1')}
            </p>
            <p className="text-base leading-relaxed text-ink-600 dark:text-ink-300 sm:text-lg">
              {t('about.paragraph2')}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <dl className="divide-y divide-ink-200 rounded-card border border-ink-200 bg-surface dark:divide-ink-800 dark:border-ink-800 dark:bg-ink-900">
            {facts.map((fact) => (
              <div key={fact.labelKey} className="px-5 py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-400 dark:text-ink-500">
                  {t(fact.labelKey)}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-ink-800 dark:text-ink-100">
                  {t(fact.valueKey)}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </Section>
  );
}

export default About;
