import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Minus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react';
import { CATEGORY_BY_ID } from '../../data/props';
import { resolveMediaUrl } from '../../data/mediaManifest';
import { usePartyBagStore, usePropQuantity } from '../../store/usePartyBagStore';
import type { RentalProp } from '../../types/domain';
import { MapleWaxSeal } from '../brand/MapleMark';
import { MORPH_SPRING } from './PropCard';

interface PropDetailModalProps {
  prop: RentalProp;
  onClose: () => void;
  layoutPrefix?: string;
}

export function PropDetailModal({
  prop,
  onClose,
  layoutPrefix = 'prop',
}: PropDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const existingQty = usePropQuantity(prop.id);
  const existingLine = usePartyBagStore((state) =>
    state.props.find((line) => line.propId === prop.id)
  );
  const addProp = usePartyBagStore((state) => state.addProp);
  const updatePropQuantity = usePartyBagStore((state) => state.updatePropQuantity);
  const updatePropNote = usePartyBagStore((state) => state.updatePropNote);
  const openDrawer = usePartyBagStore((state) => state.openDrawer);

  const [qty, setQty] = useState(existingQty > 0 ? existingQty : 1);
  const [note, setNote] = useState(existingLine?.note ?? '');

  const category = CATEGORY_BY_ID.get(prop.categoryId);
  const media = resolveMediaUrl(prop.imageKey);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  function handleSaveToBag() {
    if (existingQty > 0) {
      updatePropQuantity(prop.id, qty);
      updatePropNote(prop.id, note);
    } else {
      addProp(prop.id, qty, note);
    }
    onClose();
  }

  function handleSaveAndOpenBag() {
    handleSaveToBag();
    openDrawer();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${prop.id}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#1F161A]/55 backdrop-blur-[3px]"
      />

      <motion.div
        layoutId={`${layoutPrefix}-card-${prop.id}`}
        transition={MORPH_SPRING}
        className="keepsake-rule relative z-10 grid max-h-[90vh] w-full max-w-[52rem] overflow-y-auto rounded-2xl bg-[#FFFFFF] shadow-[0_24px_56px_-12px_rgba(31,22,26,0.22)] md:grid-cols-12"
      >
        <div className="bg-[#F0DFE6] p-4 sm:p-6 md:col-span-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono-code rounded-md border border-[#C59B5F]/50 bg-[#FFFFFF] px-2.5 py-1 text-xs font-semibold text-[#1F161A]">
              PROP {prop.code}
            </span>
            <MapleWaxSeal className="h-7 w-7" />
          </div>

          <motion.div
            layoutId={`${layoutPrefix}-img-${prop.id}`}
            transition={MORPH_SPRING}
            className="aspect-[5/4] w-full overflow-hidden rounded-lg border border-[#E5D2DA] bg-[#FFFFFF]"
          >
            <img
              src={media.src}
              alt={media.alt}
              className="h-full w-full object-cover"
            />
          </motion.div>

          <p className="mt-3 text-xs leading-relaxed text-[#635259]">
            {prop.dimensionsHint ? `${prop.dimensionsHint} · ` : null}
            Available to inquire from Kannur &amp; Taliparamba showrooms.
          </p>
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <motion.h2
                  id={`modal-title-${prop.id}`}
                  layoutId={`${layoutPrefix}-title-${prop.id}`}
                  transition={MORPH_SPRING}
                  className="font-display text-2xl leading-tight text-[#1F161A]"
                >
                  {prop.name}
                </motion.h2>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="rounded-md border border-[#C59B5F]/50 bg-[#F7EBF0] px-2.5 py-1 text-[#4A152C]">
                    Price on Request
                  </span>
                  <span className="text-[#635259]">
                    {category?.label ?? 'Rental Prop'}
                  </span>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close prop details"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E5D2DA] bg-[#F7EBF0] text-[#1F161A] transition-colors hover:bg-[#4A152C] hover:text-[#FFFFFF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#1F161A]">
              {prop.shortDescription}
            </p>

            <div className="mt-4 border-y border-[#E5D2DA] py-3 text-xs leading-relaxed text-[#635259]">
              <p className="flex items-center gap-1.5 font-semibold text-[#1F161A]">
                <Sparkles className="h-3.5 w-3.5 text-[#C59B5F]" aria-hidden="true" />
                <span>Stylist Pairing Note</span>
              </p>
              <p className="mt-1 text-[#635259]">{prop.stylingNote}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {prop.occasions.map((occasion) => (
                <span
                  key={occasion}
                  className="rounded-full border border-[#E5D2DA] bg-[#F7EBF0] px-2.5 py-0.5 text-[11px] font-medium text-[#1F161A]"
                >
                  {occasion}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-[#E5D2DA] pt-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#635259]">
                Quantity
              </span>
              <div className="inline-flex items-center rounded-lg border border-[#E5D2DA] bg-[#FFFFFF]">
                <button
                  type="button"
                  onClick={() => setQty((current) => Math.max(1, current - 1))}
                  aria-label="Decrease quantity"
                  className="cursor-pointer px-3 py-1.5 text-[#1F161A] hover:bg-[#F0DFE6]"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="font-mono-code min-w-[2.25rem] text-center text-sm font-semibold text-[#1F161A]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((current) => current + 1)}
                  aria-label="Increase quantity"
                  className="cursor-pointer px-3 py-1.5 text-[#1F161A] hover:bg-[#F0DFE6]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor={`prop-note-${prop.id}`}
                className="block text-xs font-medium text-[#635259]"
              >
                Optional styling note (drape color, placement, etc.)
              </label>
              <input
                id={`prop-note-${prop.id}`}
                type="text"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="e.g., Soft blush flowers or evening setup"
                className="mt-1 w-full rounded-lg border border-[#E5D2DA] bg-[#FFFFFF] px-3 py-2 text-sm text-[#1F161A] placeholder:text-[#635259]"
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={handleSaveToBag}
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#4A152C] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#360E20]"
              >
                <ShoppingBag className="h-4 w-4 shrink-0 text-[#C59B5F]" aria-hidden="true" />
                <span>{existingQty > 0 ? 'Update Party Bag' : 'Add to Party Bag'}</span>
              </button>
              <button
                type="button"
                onClick={handleSaveAndOpenBag}
                className="cursor-pointer whitespace-nowrap rounded-lg border border-[#4A152C] bg-transparent px-4 py-2.5 text-sm font-semibold text-[#4A152C] transition-colors hover:bg-[#F0DFE6]"
              >
                Save &amp; View Bag
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
