import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

import { useReducedMotion } from '@/hooks/useReducedMotion';

interface FadeInProps {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds. */
  delay?: number;
  /** Vertical offset in pixels before the element fades in. */
  distance?: number;
}

/**
 * Subtle scroll-triggered fade-in. Respects `prefers-reduced-motion` by
 * rendering the content immediately without any movement.
 */
export function FadeIn({ children, className, delay = 0, distance = 16 }: FadeInProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default FadeIn;
