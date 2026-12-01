import { ArrowRight, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { FadeIn } from '@/components/FadeIn';
import { profile } from '@/data/profile';

export function Hero(): JSX.Element {
  const { t } = useTranslation();

  return (
    <section id="hero" className="section-anchor pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
      <div className="section-shell">
        <FadeIn delay={0.05}>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {t('profile.name', { defaultValue: profile.name })}
          </h1>
          <p className="mt-3 text-lg font-medium text-accent-700 dark:text-accent-300 sm:text-xl">
            {t('profile.role', { defaultValue: profile.role })}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-600 dark:text-ink-300 sm:text-lg">
            {t(profile.taglineKey)}
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="#projects">
              {t('hero.ctaProjects')}
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button variant="secondary" href="#contact">
              <Mail size={16} aria-hidden="true" />
              {t('hero.ctaContact')}
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default Hero;
