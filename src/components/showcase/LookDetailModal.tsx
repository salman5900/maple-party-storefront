import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Layers, ShoppingBag, X } from 'lucide-react';
import { PROP_BY_ID } from '../../data/props';
import { resolveMediaUrl } from '../../data/mediaManifest';
import { usePartyBagStore } from '../../store/usePartyBagStore';
import type { CuratedLook } from '../../types/domain';
import { MORPH_SPRING } from '../catalog/PropCard';

interface LookDetailModalProps {
  look: CuratedLook;
  onClose: () => void;
}

export function LookDetailModal({ look, onClose }: LookDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([...look.propIds]);
  const addLookProps = usePartyBagStore((state) => state.addLookProps);
  const openDrawer = usePartyBagStore((state) => state.openDrawer);
  const media = resolveMediaUrl(look.imageKey);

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

  function toggleProp(propId: string) {
    setSelectedIds((prev) =>
      prev.includes(propId) ? prev.filter((id) => id !== propId) : [...prev, propId]
    );
  }

  function handleAddSelected(openAfter: boolean) {
    if (selectedIds.length === 0) return;
    addLookProps(selectedIds);
    onClose();
    if (openAfter) {
      openDrawer();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`look-modal-title-${look.id}`}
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
        layoutId={`look-card-${look.id}`}
        transition={MORPH_SPRING}
        className="keepsake-rule relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-[#FFFFFF] shadow-[0_24px_56px_-12px_rgba(31,22,26,0.22)] md:grid-cols-12"
      >
        <div className="bg-[#F0DFE6] p-5 sm:p-6 md:col-span-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono-code rounded-md border border-[#C59B5F]/50 bg-[#FFFFFF] px-2.5 py-1 text-xs font-semibold text-[#1F161A]">
              {look.code}
            </span>
            <span className="rounded-full border border-[#E5D2DA] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#1F161A]">
              {look.occasion}
            </span>
          </div>

          <motion.div
            layoutId={`look-img-${look.id}`}
            transition={MORPH_SPRING}
            className="aspect-[16/11] w-full overflow-hidden rounded-xl border border-[#E5D2DA] bg-[#FFFFFF]"
          >
            <img
              src={media.src}
              alt={media.alt}
              className="h-full w-full object-cover"
            />
          </motion.div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#635259]">
            Best Venue Setting
          </p>
          <p className="mt-1 text-sm text-[#1F161A]">{look.venueVibe}</p>
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <motion.h2
                  id={`look-modal-title-${look.id}`}
                  layoutId={`look-title-${look.id}`}
                  transition={MORPH_SPRING}
                  className="font-display text-2xl leading-tight text-[#1F161A]"
                >
                  {look.title}
                </motion.h2>
                <p className="mt-1 text-sm font-medium text-[#4A152C]">{look.subtitle}</p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close curated look details"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E5D2DA] bg-[#F7EBF0] text-[#1F161A] transition-colors hover:bg-[#4A152C] hover:text-[#FFFFFF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#635259]">
              {look.description}
            </p>

            <div className="mt-5">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#635259]">
                <Layers className="h-3.5 w-3.5 text-[#C59B5F]" aria-hidden="true" />
                <span>Rental Props in This Look</span>
              </p>

              <ul className="mt-2.5 space-y-2">
                {look.propIds.map((propId) => {
                  const prop = PROP_BY_ID.get(propId);
                  if (!prop) return null;
                  const checked = selectedIds.includes(prop.id);
                  const propImg = resolveMediaUrl(prop.imageKey);

                  return (
                    <li key={prop.id}>
                      <label
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-2.5 transition-colors ${
                          checked
                            ? 'border-[#4A152C]/40 bg-[#F7EBF0]'
                            : 'border-[#E5D2DA] bg-[#FFFFFF] opacity-80'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleProp(prop.id)}
                          className="sr-only"
                        />
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? 'border-[#4A152C] bg-[#4A152C] text-[#FFFFFF]'
                              : 'border-[#E5D2DA] bg-[#FFFFFF] text-transparent'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <img
                          src={propImg.src}
                          alt={prop.name}
                          className="h-10 w-12 shrink-0 rounded-md object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#1F161A]">
                            <span className="font-mono-code mr-1.5 text-xs text-[#635259]">
                              {prop.code}
                            </span>
                            {prop.name}
                          </p>
                          <p className="text-[11px] font-medium text-[#4A152C]">Price on Request</p>
                        </div>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t border-[#E5D2DA] pt-4 sm:flex-row">
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => handleAddSelected(false)}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#4A152C] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#360E20] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingBag className="h-4 w-4 text-[#C59B5F]" aria-hidden="true" />
              <span className="tabular-nums">
                Add Selected ({selectedIds.length}) to Bag
              </span>
            </button>
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => handleAddSelected(true)}
              className="cursor-pointer rounded-lg border border-[#4A152C] bg-transparent px-4 py-2.5 text-sm font-semibold text-[#4A152C] transition-colors hover:bg-[#F0DFE6] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Add &amp; Open Bag
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
