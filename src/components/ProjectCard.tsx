import { ArrowUpRight, Github, Lock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Card } from '@/components/Card';
import { SkillPill } from '@/components/SkillPill';
import type { Project } from '@/data/profile';
import { getIcon } from '@/lib/icons';

interface ProjectCardProps {
  project: Project;
  /** Featured projects are rendered larger and highlighted. */
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps): JSX.Element {
  const { t } = useTranslation();
  const Icon = getIcon(project.icon);
  const hasRepo = Boolean(project.repoUrl);

  return (
    <Card interactive className="flex h-full flex-col overflow-hidden">
      {project.image && (
        <img
          src={project.image}
          alt={`${project.title} — interface preview`}
          loading="lazy"
          decoding="async"
          className="mb-5 h-48 w-full rounded-[10px] border border-ink-200 bg-ink-50 object-cover object-top sm:h-64 dark:border-ink-700 dark:bg-ink-950"
        />
      )}

      <div className={`flex flex-1 flex-col ${featured ? 'lg:flex-row lg:items-start lg:gap-8' : ''}`}>
        <div className={featured ? 'lg:flex-1' : 'flex-1'}>
          <div className="mb-4 flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`inline-flex items-center justify-center rounded-lg ${
                featured
                  ? 'h-11 w-11 bg-accent-600 text-white'
                  : 'h-9 w-9 bg-accent-50 text-accent-700 dark:bg-ink-800 dark:text-accent-300'
              }`}
            >
              <Icon size={featured ? 20 : 17} />
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className={featured ? 'text-xl sm:text-2xl' : 'text-lg'}>{project.title}</h3>
              {project.badgeKey && (
                <span className="inline-flex items-center rounded-md bg-accent-50 px-2 py-0.5 text-xs font-semibold text-accent-700 dark:bg-accent-900/30 dark:text-accent-300">
                  {t(project.badgeKey)}
                </span>
              )}
            </div>
          </div>

          <p
            className={`text-sm leading-relaxed text-ink-600 dark:text-ink-300 ${
              featured ? 'max-w-3xl sm:text-base' : ''
            }`}
          >
            {t(project.descriptionKey)}
          </p>
        </div>

        <div className={`mt-5 ${featured ? 'lg:mt-0 lg:w-64 lg:shrink-0' : ''}`}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-400 dark:text-ink-500">
            {t('projects.stackLabel')}
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li key={tech}>
                <SkillPill label={tech} />
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-ink-200 pt-4 dark:border-ink-800">
            {hasRepo ? (
              <a
                href={project.repoUrl as string}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent-700 hover:text-accent-800 hover:underline dark:text-accent-300 dark:hover:text-accent-200"
              >
                <Github size={16} aria-hidden="true" />
                {t('projects.viewRepo')}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-500 dark:text-ink-400">
                <Lock size={14} aria-hidden="true" />
                {t('projects.codeOnRequest')}
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

export default ProjectCard;
