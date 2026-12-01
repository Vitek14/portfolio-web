interface SkillPillProps {
  label: string;
  className?: string;
}

/**
 * Small badge used to render a single technology name.
 */
export function SkillPill({ label, className = '' }: SkillPillProps): JSX.Element {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-ink-200 bg-ink-50 px-2.5 py-1 text-xs font-medium text-ink-700 transition-colors duration-200 hover:border-accent-300 hover:text-accent-700 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-200 dark:hover:border-accent-600 dark:hover:text-accent-300 ${className}`.trim()}
    >
      {label}
    </span>
  );
}

export default SkillPill;
