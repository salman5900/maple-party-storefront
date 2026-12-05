import type { MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Check, Plus } from 'lucide-react';
import { CATEGORY_BY_ID } from '../../data/props';
import { resolveMediaUrl } from '../../data/mediaManifest';
import { usePartyBagStore, usePropQuantity } from '../../store/usePartyBagStore';
import type { RentalProp } from '../../types/domain';
import { MapleWaxSeal } from '../brand/MapleMark';

export const MORPH_SPRING = {
  type: 'spring' as const,
  stiffness: 350,
  damping: 32,
  mass: 0.85,
};

interface PropCardProps {
  prop: RentalProp;
  onInspect: (prop: RentalProp) => void;
  layoutPrefix?: string;
}

export function PropCard({ prop, onInspect, layoutPrefix = 'prop' }: PropCardProps) {
  const category = CATEGORY_BY_ID.get(prop.categoryId);
  const media = resolveMediaUrl(prop.imageKey);
  const quantity = usePropQuantity(prop.id);
  const addProp = usePartyBagStore((state) => state.addProp);

  function handleQuickAdd(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    addProp(prop.id, 1);
  }

  return (
    <motion.article
      layoutId={`${layoutPrefix}-card-${prop.id}`}
      transition={MORPH_SPRING}
      className="keepsake-rule editorial-card-shadow flex h-full flex-col overflow-hidden rounded-lg bg-[#FFFFFF] transition-colors hover:border-[#C59B5F]"
    >
      <button
        type="button"
        onClick={() => onInspect(prop)}
        aria-label={`Inspect ${prop.name} details`}
        className="group flex flex-1 cursor-pointer flex-col text-left focus-visible:outline-none"
      >
        <div className="flex w-full items-center justify-between px-3.5 pt-2.5 pb-1.5">
          <span className="font-mono-code text-xs font-semibold tracking-wider text-[#635259]">
            {prop.code}
          </span>
          <MapleWaxSeal className="h-7 w-7 shrink-0" />
        </div>

        <div className="w-full px-3.5">
          <motion.div
            layoutId={`${layoutPrefix}-img-${prop.id}`}
            transition={MORPH_SPRING}
            className="aspect-[16/11] w-full overflow-hidden rounded-md border border-[#E5D2DA] bg-[#F0DFE6]"
          >
            <img
              src={media.src}
              alt={media.alt}
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </motion.div>
        </div>

        <div className="flex w-full flex-1 flex-col justify-between px-3.5 pt-2.5 pb-3">
          <div>
            <motion.h3
              layoutId={`${layoutPrefix}-title-${prop.id}`}
              transition={MORPH_SPRING}
              className="font-display line-clamp-2 text-base leading-snug text-[#1F161A]"
            >
              {prop.name}
            </motion.h3>
            <p className="mt-1 text-xs font-medium text-[#635259]">
              {category?.shortLabel ?? 'Prop'} · {prop.occasions[0]}
            </p>
          </div>
          <p className="mt-2 text-sm font-semibold text-[#4A152C]">
            Price on Request
          </p>
        </div>
      </button>

      <button
        type="button"
        onClick={handleQuickAdd}
        className={`flex w-full cursor-pointer items-center justify-center gap-1.5 border-t border-[#E5D2DA] px-3.5 py-2.5 text-xs font-semibold tracking-wide transition-colors ${
          quantity > 0
            ? 'bg-[#1F161A] text-[#FFFFFF] hover:bg-[#360E20]'
            : 'bg-[#4A152C] text-[#FFFFFF] hover:bg-[#360E20]'
        }`}
      >
        {quantity > 0 ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#C59B5F]" aria-hidden="true" />
            <span className="tabular-nums">In Party Bag ({quantity}) · Add +1</span>
          </>
        ) : (
          <>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add to Party Bag</span>
          </>
        )}
      </button>
    </motion.article>
  );
}
