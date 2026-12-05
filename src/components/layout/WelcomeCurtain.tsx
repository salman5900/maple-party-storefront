import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MapleMark } from '../brand/MapleMark';
import { EASE_OUT_EXPO } from '../motion/Reveal';

const HOLD_BEFORE_LIFT_MS = 1150;

/**
 * Brief Editorial Luxury entrance curtain played once on initial site launch/reload.
 * Skipped automatically under prefers-reduced-motion and never re-triggers on route navigation.
 */
export function WelcomeCurtain() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [visible, setVisible] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, HOLD_BEFORE_LIFT_MS);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setVisible(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="welcome-curtain"
          data-welcome-curtain="true"
          aria-hidden="true"
          onClick={() => setVisible(false)}
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.56, ease: EASE_OUT_EXPO },
          }}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center border-b border-[#C59B5F]/50 bg-[#F7EBF0] px-6 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
          >
            <MapleMark className="h-14 w-14" />
          </motion.div>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.44, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="mt-4 h-px w-16 origin-center bg-[#C59B5F]"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="font-display mt-4 text-3xl tracking-tight text-[#1F161A] sm:text-4xl"
          >
            Maple Party
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.28, ease: EASE_OUT_EXPO }}
            className="mt-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#635259]"
          >
            Kannur &amp; Taliparamba
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
