import type { MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Layers, Plus } from 'lucide-react';
import { resolveMediaUrl } from '../../data/mediaManifest';
import { usePartyBagStore } from '../../store/usePartyBagStore';
import type { CuratedLook } from '../../types/domain';
import { MORPH_SPRING } from '../catalog/PropCard';

interface LookCardProps {
  look: CuratedLook;
  onInspect: (look: CuratedLook) => void;
}

export function LookCard({ look, onInspect }: LookCardProps) {
  const media = resolveMediaUrl(look.imageKey);
  const addLookProps = usePartyBagStore((state) => state.addLookProps);

  function handleAddFullLook(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    addLookProps(look.propIds);
  }

  return (
    <motion.article
      layoutId={`look-card-${look.id}`}
      transition={MORPH_SPRING}
      className="keepsake-rule editorial-card-shadow flex h-full flex-col overflow-hidden rounded-xl bg-[#FFFFFF] transition-colors hover:border-[#C59B5F]"
    >
      <button
        type="button"
        onClick={() => onInspect(look)}
        aria-label={`Inspect ${look.title} curated setup`}
        className="group flex flex-1 cursor-pointer flex-col text-left focus-visible:outline-none"
      >
        <div className="flex w-full items-center justify-between px-4 pt-3.5 pb-2.5">
          <span className="font-mono-code text-xs font-semibold tracking-wider text-[#635259]">
            {look.code}
          </span>
          <span className="rounded-full border border-[#E5D2DA] bg-[#F0DFE6] px-2.5 py-0.5 text-[11px] font-medium text-[#1F161A]">
            {look.occasion}
          </span>
        </div>

        <div className="w-full px-4">
          <motion.div
            layoutId={`look-img-${look.id}`}
            transition={MORPH_SPRING}
            className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E5D2DA] bg-[#F0DFE6]"
          >
            <img
              src={media.src}
              alt={media.alt}
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </motion.div>
        </div>

        <div className="flex flex-1 flex-col justify-between px-4 pt-3.5 pb-4">
          <div>
            <motion.h3
              layoutId={`look-title-${look.id}`}
              transition={MORPH_SPRING}
              className="font-display text-xl leading-snug text-[#1F161A]"
            >
              {look.title}
            </motion.h3>
            <p className="mt-1 text-xs font-semibold text-[#4A152C]">{look.subtitle}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#635259]">
              {look.description}
            </p>
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#635259]">
            <Layers className="h-3.5 w-3.5 text-[#C59B5F]" aria-hidden="true" />
            <span className="tabular-nums">Includes {look.propIds.length} Rental Props</span>
          </p>
        </div>
      </button>

      <button
        type="button"
        onClick={handleAddFullLook}
        className="flex w-full cursor-pointer items-center justify-center gap-1.5 border-t border-[#E5D2DA] bg-[#4A152C] px-4 py-3 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#360E20]"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="tabular-nums">Add Full Look to Party Bag ({look.propIds.length})</span>
      </button>
    </motion.article>
  );
}
