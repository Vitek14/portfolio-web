import { useTranslation } from 'react-i18next';

import { Card } from '@/components/Card';
import { FadeIn } from '@/components/FadeIn';
import { Section } from '@/components/Section';
import { profile } from '@/data/profile';
import { getIcon } from '@/lib/icons';

export function BeyondCode(): JSX.Element {
  const { t } = useTranslation();

  return (
    <Section
      id="beyond"
      eyebrow={t('beyond.eyebrow')}
      title={t('beyond.title')}
      subtitle={t('beyond.subtitle')}
    >
      <div className="grid gap-5 md:grid-cols-3">
        {profile.beyondCode.map((item, index) => {
          const Icon = getIcon(item.icon);
          return (
            <FadeIn key={item.id} delay={index * 0.06}>
              <Card className="h-full">
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-200"
                >
                  <Icon size={17} />
                </span>
                <h3 className="mt-4 text-base">{t(item.titleKey)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {t(item.descriptionKey)}
                </p>
                <p className="mt-4 text-xs font-medium uppercase tracking-[0.12em] text-ink-400 dark:text-ink-500">
                  {t(item.metaKey)}
                </p>
              </Card>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}

export default BeyondCode;
