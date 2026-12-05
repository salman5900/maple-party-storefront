import type { ReactNode } from 'react';
import { motion } from 'motion/react';

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

/**
 * Scroll-into-place animation container using GPU-composited opacity and Y transform.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  duration = 0.45,
}: RevealProps) {
  return (
    <motion.div
      data-reveal="true"
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -24px 0px' }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
