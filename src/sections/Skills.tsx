import { useTranslation } from 'react-i18next';

import { Card } from '@/components/Card';
import { FadeIn } from '@/components/FadeIn';
import { Section } from '@/components/Section';
import { SkillPill } from '@/components/SkillPill';
import { profile } from '@/data/profile';
import { getIcon } from '@/lib/icons';

export function Skills(): JSX.Element {
  const { t } = useTranslation();

  return (
    <Section id="skills" eyebrow={t('skills.eyebrow')} title={t('skills.title')} subtitle={t('skills.subtitle')}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {profile.skillCategories.map((category, index) => {
          const Icon = getIcon(category.icon);
          return (
            <FadeIn key={category.id} delay={index * 0.05}>
              <Card className="h-full">
                <div className="mb-4 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-50 text-accent-700 dark:bg-ink-800 dark:text-accent-300"
                  >
                    <Icon size={17} />
                  </span>
                  <h3 className="text-base">{t(category.labelKey)}</h3>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <li key={skill}>
                      <SkillPill label={skill} />
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}

export default Skills;
