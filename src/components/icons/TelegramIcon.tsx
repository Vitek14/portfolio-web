import type { LucideIcon, LucideProps } from 'lucide-react';

/**
 * Official Telegram glyph — lucide-react ships no brand icons.
 * Lives in its own file so the icon registry stays a plain data module.
 */
export const TelegramIcon = ((props: LucideProps) => {
  const { size = 24, ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path d="M21.94 4.3 18.9 19.05c-.23 1.03-.84 1.28-1.7.8l-4.7-3.47-2.27 2.19c-.25.25-.47.46-.96.46l.34-4.8 8.75-7.9c.38-.34-.08-.53-.6-.19L6.98 13.1l-4.63-1.45c-1.01-.32-1.03-1.02.21-1.5L19.6 3.3c.84-.31 1.58.2 1.34 1Z" />
    </svg>
  );
}) as LucideIcon;

export default TelegramIcon;
