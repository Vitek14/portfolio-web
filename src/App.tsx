import { useTranslation } from 'react-i18next';

import { Navbar } from '@/components/Navbar';
import { About } from '@/sections/About';
import { BeyondCode } from '@/sections/BeyondCode';
import { Contact } from '@/sections/Contact';
import { Contributions } from '@/sections/Contributions';
import { Footer } from '@/sections/Footer';
import { Hero } from '@/sections/Hero';
import { Projects } from '@/sections/Projects';
import { Skills } from '@/sections/Skills';

export default function App(): JSX.Element {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col bg-page dark:bg-ink-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {t('nav.skipToContent')}
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contributions />
        <BeyondCode />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
