import { useTranslation } from 'react-i18next';

import { FadeIn } from '@/components/FadeIn';
import { ProjectCard } from '@/components/ProjectCard';
import { Section } from '@/components/Section';
import { profile } from '@/data/profile';

export function Projects(): JSX.Element {
  const { t } = useTranslation();

  const featured = profile.projects.filter((project) => project.featured);
  const rest = profile.projects.filter((project) => !project.featured);

  return (
    <Section id="projects" eyebrow={t('projects.eyebrow')} title={t('projects.title')} subtitle={t('projects.subtitle')}>
      <div className="grid gap-5 lg:grid-cols-2">
        {featured.map((project, index) => (
          <FadeIn key={project.id} delay={index * 0.05} className="lg:col-span-2">
            <ProjectCard project={project} featured />
          </FadeIn>
        ))}

        {rest.map((project, index) => (
          <FadeIn key={project.id} delay={(index + featured.length) * 0.05}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

export default Projects;
