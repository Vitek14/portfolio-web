import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Adds a hover lift and border highlight. */
  interactive?: boolean;
}

/**
 * Surface container used by skills, projects, "beyond code" and contact cards.
 */
export function Card({ children, className = '', interactive = false, ...rest }: CardProps): JSX.Element {
  const interactiveClasses = interactive
    ? ' transition duration-200 hover:-translate-y-0.5 hover:border-accent-300 hover:shadow-md hover:shadow-ink-900/5 dark:hover:border-accent-600 dark:hover:shadow-black/20'
    : '';

  const classes =
    `rounded-card border border-ink-200 bg-surface p-6 shadow-sm shadow-ink-900/[0.03] dark:border-ink-800 dark:bg-ink-900 dark:shadow-black/20 ${interactiveClasses} ${className}`.trim();

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

export default Card;
