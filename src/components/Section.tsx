import type { ReactNode } from 'react';

import { FadeIn } from '@/components/FadeIn';

interface SectionProps {
  /** DOM id used by the navbar anchors. */
  id: string;
  /** Small uppercase label above the title. */
  eyebrow?: string;
  /** Section heading. */
  title?: string;
  /** Optional supporting sentence under the heading. */
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Wrapper for every page section: consistent spacing, anchor offset and a
 * shared heading block.
 */
export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = '',
}: SectionProps): JSX.Element {
  return (
    <section id={id} className={`section-anchor py-16 sm:py-20 lg:py-24 ${className}`.trim()}>
      <div className="section-shell">
        {(title || eyebrow || subtitle) && (
          <FadeIn className="mb-10 max-w-2xl sm:mb-12">
            {eyebrow && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent-600 dark:text-accent-400">
                {eyebrow}
              </p>
            )}
            {title && <h2 className="text-2xl sm:text-3xl lg:text-[2.125rem]">{title}</h2>}
            {subtitle && (
              <p className="mt-3 text-base leading-relaxed text-ink-600 dark:text-ink-300">{subtitle}</p>
            )}
          </FadeIn>
        )}
        {children}
      </div>
    </section>
  );
}

export default Section;
