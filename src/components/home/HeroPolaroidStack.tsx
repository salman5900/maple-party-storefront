import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { resolveMediaUrl } from '../../data/mediaManifest';

interface PolaroidCardSpec {
  id: string;
  mediaKey: string;
  caption: string;
  indexLabel: string;
}

const HERO_POLAROIDS: readonly PolaroidCardSpec[] = [
  {
    id: 'hero',
    mediaKey: 'hero',
    caption: 'Floral Ceremony Arch',
    indexLabel: '01 / 04',
  },
  {
    id: 'look-coastal-boho',
    mediaKey: 'look-coastal-boho',
    caption: 'Coastal Boho Teepee',
    indexLabel: '02 / 04',
  },
  {
    id: 'round-arch',
    mediaKey: 'round-arch',
    caption: 'Pastel Round Arch',
    indexLabel: '03 / 04',
  },
  {
    id: 'look-garden-arch',
    mediaKey: 'look-garden-arch',
    caption: 'Garden Canopy Lights',
    indexLabel: '04 / 04',
  },
] as const;

const INITIAL_ORDER: readonly string[] = [
  'hero',
  'look-garden-arch',
  'round-arch',
  'look-coastal-boho',
];

const STACK_SLOTS = [
  { x: 0, y: 0, rotate: -3.5, scale: 1, zIndex: 40 },
  { x: 14, y: 6, rotate: 3.2, scale: 0.965, zIndex: 30 },
  { x: -12, y: 11, rotate: -6.5, scale: 0.93, zIndex: 20 },
  { x: 18, y: 15, rotate: 6.2, scale: 0.895, zIndex: 10 },
] as const;

// Module-level constant keyframe references ensure mid-flight zIndex changes
// do not interrupt or restart the single smooth hand-placed arc.
const DEAL_KEYFRAMES = {
  x: [18, 68, 28, 0],
  y: [15, -10, -24, 0],
  rotate: [6.2, 11, 2.5, -3.5],
  scale: [0.895, 0.965, 1.03, 1],
};

const DEAL_TRANSITION = {
  duration: 0.92,
  times: [0, 0.36, 0.66, 1],
  ease: [0.22, 1, 0.36, 1] as const,
};

const DEAL_INTERVAL_MS = 3400;
const Z_FLIP_AT_MS = 330;
const DEAL_SETTLE_MS = 940;

/**
 * Interactive looping stack of Polaroid instant-photo keepsake prints.
 * Pulls the back print smoothly out and over into the front leftward tilt in one natural arc.
 */
export function HeroPolaroidStack() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const isDealingRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const [order, setOrder] = useState<readonly string[]>(INITIAL_ORDER);
  const [dealingId, setDealingId] = useState<string | null>(null);
  const [dealingAbove, setDealingAbove] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isDocVisible, setIsDocVisible] = useState(
    () => typeof document === 'undefined' || document.visibilityState === 'visible'
  );
  const [manualTick, setManualTick] = useState(0);

  const clearScheduledDeals = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
    isDealingRef.current = false;
  }, []);

  useEffect(() => clearScheduledDeals, [clearScheduledDeals]);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleVisibilityChange() {
      setIsDocVisible(document.visibilityState === 'visible');
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const dealNext = useCallback(
    (isManual: boolean) => {
      if (isDealingRef.current) return;
      if (isManual) {
        setManualTick((count) => count + 1);
      }

      if (prefersReducedMotion) {
        setOrder((prev) => {
          const backId = prev[prev.length - 1];
          return [backId, ...prev.slice(0, -1)];
        });
        return;
      }

      const backId = order[order.length - 1];
      if (!backId) return;

      isDealingRef.current = true;
      setDealingAbove(false);
      setDealingId(backId);
      setOrder((prev) => {
        const remaining = prev.filter((item) => item !== backId);
        return [backId, ...remaining];
      });

      const zFlipTimer = window.setTimeout(() => {
        setDealingAbove(true);
      }, Z_FLIP_AT_MS);

      const settleTimer = window.setTimeout(() => {
        setDealingId(null);
        setDealingAbove(false);
        isDealingRef.current = false;
      }, DEAL_SETTLE_MS);

      timersRef.current.push(zFlipTimer, settleTimer);
    },
    [order, prefersReducedMotion]
  );

  useEffect(() => {
    if (isPaused || !isInView || !isDocVisible || prefersReducedMotion) {
      return;
    }
    const intervalId = window.setInterval(() => {
      dealNext(false);
    }, DEAL_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, [dealNext, isDocVisible, isInView, isPaused, manualTick, prefersReducedMotion]);

  const frontId = order[0] ?? 'hero';
  const frontCard = HERO_POLAROIDS.find((card) => card.id === frontId) ?? HERO_POLAROIDS[0];

  return (
    <div
      ref={stageRef}
      data-polaroid-front={frontId}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative isolate z-0 mx-auto flex w-full max-w-[350px] flex-col items-center sm:max-w-[390px]"
    >
      <button
        type="button"
        onClick={() => dealNext(true)}
        aria-label={`Viewing ${frontCard.caption} (${frontCard.indexLabel}). Deal next celebration photo`}
        className="relative block h-[282px] w-[262px] cursor-pointer rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B5F] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7EBF0] sm:h-[324px] sm:w-[322px] lg:h-[344px] lg:w-[348px]"
      >
        {HERO_POLAROIDS.map((card) => {
          const slotIndex = order.indexOf(card.id);
          const slot = STACK_SLOTS[slotIndex >= 0 ? slotIndex : 3];
          const isDealing = card.id === dealingId;
          const isFront = slotIndex === 0;
          const media = resolveMediaUrl(card.mediaKey);

          const zIndex = isDealing
            ? dealingAbove
              ? 50
              : 12
            : slot.zIndex;

          const paperShadow = isDealing
            ? '0 22px 42px -12px rgba(31, 22, 26, 0.18), 0 6px 14px -4px rgba(31, 22, 26, 0.08)'
            : isFront
              ? '0 16px 32px -12px rgba(31, 22, 26, 0.14), 0 4px 12px -2px rgba(31, 22, 26, 0.06)'
              : '0 10px 22px -12px rgba(31, 22, 26, 0.08)';

          return (
            <motion.figure
              key={card.id}
              initial={false}
              animate={
                isDealing
                  ? DEAL_KEYFRAMES
                  : { x: slot.x, y: slot.y, rotate: slot.rotate, scale: slot.scale }
              }
              transition={
                isDealing
                  ? DEAL_TRANSITION
                  : prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.68, delay: 0.22, ease: [0.22, 1, 0.36, 1] }
              }
              style={{ zIndex, boxShadow: paperShadow }}
              aria-hidden={!isFront}
              className="keepsake-rule absolute inset-0 origin-center select-none rounded-sm bg-[#FFFFFF] p-2.5 pb-4 sm:p-3.5 sm:pb-4"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#E5D2DA] bg-[#F0DFE6]">
                <img
                  src={media.src}
                  alt={media.alt}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>

              <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5 sm:mt-3.5">
                <span className="font-display truncate text-sm text-[#1F161A] sm:text-base">
                  {card.caption}
                </span>
                <span className="font-mono-code shrink-0 text-xs font-medium text-[#635259]">
                  {card.indexLabel}
                </span>
              </figcaption>
            </motion.figure>
          );
        })}
      </button>
    </div>
  );
}
