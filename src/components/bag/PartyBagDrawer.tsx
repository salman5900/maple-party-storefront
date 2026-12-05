import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { BRANCHES, BRANCH_BY_ID } from '../../data/branches';
import { resolveMediaUrl } from '../../data/mediaManifest';
import { PROP_BY_ID } from '../../data/props';
import { buildQuoteMessage, buildWhatsAppUrl } from '../../lib/whatsapp';
import { usePartyBagStore, useTotalBagCount } from '../../store/usePartyBagStore';
import { MapleSelect, type MapleSelectOption } from '../ui/MapleSelect';

const EVENT_TYPE_OPTIONS: readonly MapleSelectOption[] = [
  { value: '1st Birthday', label: '1st Birthday' },
  { value: 'Naming Ceremony', label: 'Naming Ceremony' },
  { value: 'Birthday Party', label: 'Birthday Party' },
  { value: 'Engagement', label: 'Engagement' },
  { value: 'Baby Shower', label: 'Baby Shower' },
  { value: 'Outdoor Shoot', label: 'Outdoor Shoot' },
  { value: 'Wedding', label: 'Wedding' },
  { value: 'Corporate Gathering', label: 'Corporate Gathering' },
] as const;

export function PartyBagDrawer() {
  const isDrawerOpen = usePartyBagStore((state) => state.isDrawerOpen);
  const closeDrawer = usePartyBagStore((state) => state.closeDrawer);
  const props = usePartyBagStore((state) => state.props);
  const customBoards = usePartyBagStore((state) => state.customBoards);
  const branchId = usePartyBagStore((state) => state.branchId);
  const servicePreference = usePartyBagStore((state) => state.servicePreference);
  const eventDate = usePartyBagStore((state) => state.eventDate);
  const eventType = usePartyBagStore((state) => state.eventType);

  const updatePropQuantity = usePartyBagStore((state) => state.updatePropQuantity);
  const removeProp = usePartyBagStore((state) => state.removeProp);
  const removeCustomBoard = usePartyBagStore((state) => state.removeCustomBoard);
  const setBranchId = usePartyBagStore((state) => state.setBranchId);
  const setServicePreference = usePartyBagStore((state) => state.setServicePreference);
  const setEventDate = usePartyBagStore((state) => state.setEventDate);
  const setEventType = usePartyBagStore((state) => state.setEventType);
  const clearBag = usePartyBagStore((state) => state.clearBag);

  const totalCount = useTotalBagCount();
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const selectedBranch = BRANCH_BY_ID.get(branchId);
  const quoteMessage = buildQuoteMessage({
    branchId,
    servicePreference,
    eventDate,
    eventType,
    props,
    customBoards,
    propMap: PROP_BY_ID,
  });
  const whatsAppUrl = buildWhatsAppUrl(branchId, quoteMessage);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeDrawer();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isDrawerOpen, closeDrawer]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(quoteMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setShowPreview(true);
    }
  }

  return (
    <AnimatePresence>
      {isDrawerOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Party Bag quote shortlist"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#1F161A]/55 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#E5D2DA] bg-[#FFFFFF] text-[#1F161A] shadow-[0_24px_56px_-12px_rgba(31,22,26,0.22)]"
          >
            <div className="flex items-center justify-between border-b border-[#E5D2DA] bg-[#F7EBF0] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#4A152C]" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-lg text-[#1F161A]">
                    Your Party Bag ({totalCount})
                  </h2>
                  <p className="text-xs text-[#635259]">
                    All items Price on Request · Confirmed via WhatsApp
                  </p>
                </div>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Close Party Bag drawer"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E5D2DA] bg-[#FFFFFF] text-[#1F161A] transition-colors hover:bg-[#4A152C] hover:text-[#FFFFFF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {totalCount === 0 ? (
                <div className="keepsake-rule rounded-xl bg-[#F7EBF0] p-6 text-center">
                  <p className="font-display text-lg text-[#1F161A]">
                    Your Party Bag is empty
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#635259]">
                    Add rental props from our 27-item catalog, build a personalized Name
                    Revealing Board, or add a full Curated Look—or send a general inquiry
                    below.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {props.length > 0 ? (
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#635259]">
                          Rental Props ({props.length})
                        </h3>
                        <button
                          type="button"
                          onClick={clearBag}
                          className="cursor-pointer text-xs font-medium text-[#635259] underline hover:text-[#1F161A]"
                        >
                          Clear all
                        </button>
                      </div>
                      <ul className="space-y-2.5">
                        {props.map((line) => {
                          const prop = PROP_BY_ID.get(line.propId);
                          if (!prop) return null;
                          const img = resolveMediaUrl(prop.imageKey);

                          return (
                            <li
                              key={line.propId}
                              className="keepsake-rule flex items-center gap-3 rounded-xl bg-[#F7EBF0] p-3"
                            >
                              <img
                                src={img.src}
                                alt={prop.name}
                                className="h-14 w-16 shrink-0 rounded-lg border border-[#E5D2DA] object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-[#1F161A]">
                                  <span className="font-mono-code mr-1.5 text-xs text-[#635259]">
                                    {prop.code}
                                  </span>
                                  {prop.name}
                                </p>
                                <p className="text-xs font-medium text-[#4A152C]">Price on Request</p>
                                {line.note ? (
                                  <p className="mt-0.5 truncate text-[11px] text-[#635259]">
                                    Note: {line.note}
                                  </p>
                                ) : null}
                              </div>

                              <div className="flex items-center gap-1.5">
                                <div className="inline-flex items-center rounded-md border border-[#E5D2DA] bg-[#FFFFFF]">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updatePropQuantity(line.propId, line.quantity - 1)
                                    }
                                    aria-label={`Decrease ${prop.name} quantity`}
                                    className="cursor-pointer p-1.5 text-[#1F161A] hover:bg-[#F0DFE6]"
                                  >
                                    <Minus className="h-3 w-3" aria-hidden="true" />
                                  </button>
                                  <span className="font-mono-code min-w-[1.5rem] text-center text-xs font-semibold text-[#1F161A]">
                                    {line.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updatePropQuantity(line.propId, line.quantity + 1)
                                    }
                                    aria-label={`Increase ${prop.name} quantity`}
                                    className="cursor-pointer p-1.5 text-[#1F161A] hover:bg-[#F0DFE6]"
                                  >
                                    <Plus className="h-3 w-3" aria-hidden="true" />
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeProp(line.propId)}
                                  aria-label={`Remove ${prop.name}`}
                                  className="cursor-pointer p-1.5 text-[#635259] hover:text-[#1F161A]"
                                >
                                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ) : null}

                  {customBoards.length > 0 ? (
                    <div>
                      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#635259]">
                        Custom Name Revealing Boards ({customBoards.length})
                      </h3>
                      <ul className="space-y-2.5">
                        {customBoards.map((board) => (
                          <li
                            key={board.id}
                            className="keepsake-rule flex items-start justify-between gap-3 rounded-xl bg-[#F7EBF0] p-3"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#1F161A]">
                                {board.shape.charAt(0).toUpperCase() + board.shape.slice(1)}{' '}
                                Board — “{board.celebrantName || 'Name TBD'}”
                              </p>
                              <p className="mt-0.5 text-xs text-[#635259]">
                                {board.malayalamText
                                  ? `Malayalam: ${board.malayalamText} · `
                                  : null}
                                {board.includePhoto ? 'With Photo Print' : 'No Photo'} ·{' '}
                                <span className="font-medium text-[#4A152C]">Price on Request</span>
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeCustomBoard(board.id)}
                              aria-label="Remove custom board"
                              className="cursor-pointer p-1.5 text-[#635259] hover:text-[#1F161A]"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              )}

              <div className="space-y-4 border-t border-[#E5D2DA] pt-4">
                <h3 className="font-display text-base text-[#1F161A]">
                  Event &amp; Branch Details
                </h3>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#635259]">
                    Select Showroom Branch
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {BRANCHES.map((branch) => {
                      const active = branch.id === branchId;
                      return (
                        <button
                          key={branch.id}
                          type="button"
                          onClick={() => setBranchId(branch.id)}
                          className={`cursor-pointer rounded-lg border p-2.5 text-left transition-colors ${
                            active
                              ? 'border-[#4A152C] bg-[#4A152C] text-[#FFFFFF]'
                              : 'border-[#E5D2DA] bg-[#FFFFFF] text-[#1F161A] hover:bg-[#F0DFE6]'
                          }`}
                        >
                          <p className="text-xs font-semibold">{branch.area}</p>
                          <p
                            className={`mt-0.5 text-[11px] ${
                              active ? 'text-[#E5D2DA]' : 'text-[#635259]'
                            }`}
                          >
                            {branch.landmark}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {selectedBranch && !selectedBranch.phoneVerified ? (
                    <div className="mt-2.5 flex items-start gap-2 border-y border-[#C59B5F]/45 bg-[#F0DFE6] px-2.5 py-2 text-xs text-[#1F161A]">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#4A152C]"
                        aria-hidden="true"
                      />
                      <span>{selectedBranch.verificationNote}</span>
                    </div>
                  ) : null}
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#635259]">
                    Service Preference
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setServicePreference('pickup')}
                      className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        servicePreference === 'pickup'
                          ? 'border-[#4A152C] bg-[#4A152C] text-[#FFFFFF]'
                          : 'border-[#E5D2DA] bg-[#FFFFFF] text-[#1F161A] hover:bg-[#F0DFE6]'
                      }`}
                    >
                      Store Pickup
                    </button>
                    <button
                      type="button"
                      onClick={() => setServicePreference('delivery-setup')}
                      className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        servicePreference === 'delivery-setup'
                          ? 'border-[#4A152C] bg-[#4A152C] text-[#FFFFFF]'
                          : 'border-[#E5D2DA] bg-[#FFFFFF] text-[#1F161A] hover:bg-[#F0DFE6]'
                      }`}
                    >
                      Delivery &amp; Setup Inquiry
                    </button>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bag-event-date"
                      className="block text-xs font-semibold text-[#635259]"
                    >
                      Event Date
                    </label>
                    <input
                      id="bag-event-date"
                      type="date"
                      value={eventDate}
                      onChange={(event) => setEventDate(event.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#E5D2DA] bg-[#FFFFFF] px-3 py-2 text-xs text-[#1F161A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bag-event-type"
                      className="block text-xs font-semibold text-[#635259]"
                    >
                      Celebration Type
                    </label>
                    <MapleSelect
                      id="bag-event-type"
                      value={eventType}
                      options={EVENT_TYPE_OPTIONS}
                      onChange={setEventType}
                      ariaLabel="Celebration Type"
                      variant="field"
                      placement="top"
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setShowPreview((value) => !value)}
                  className="cursor-pointer text-xs font-semibold text-[#4A152C] underline"
                >
                  {showPreview ? 'Hide formatted quote message' : 'Preview quote message'}
                </button>
                {showPreview ? (
                  <pre className="keepsake-rule mt-2 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl bg-[#F7EBF0] p-3 font-sans text-xs leading-relaxed text-[#1F161A]">
                    {quoteMessage}
                  </pre>
                ) : null}
              </div>
            </div>

            <div className="keepsake-rule-top space-y-2.5 bg-[#F7EBF0] px-5 py-4">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#4A152C] px-5 py-3 text-sm font-semibold text-[#FFFFFF] no-underline transition-colors hover:bg-[#360E20]"
              >
                <span>
                  {branchId === 'taliparamba'
                    ? 'Send via Kannur Desk (for Taliparamba)'
                    : 'Send WhatsApp Quote to Kannur'}
                </span>
                <ExternalLink className="h-4 w-4 text-[#C59B5F]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => void handleCopy()}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#4A152C] bg-transparent px-4 py-2.5 text-xs font-semibold text-[#4A152C] transition-colors hover:bg-[#F0DFE6]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#4A152C]" aria-hidden="true" />
                    <span>Quote Summary Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Quote Summary</span>
                  </>
                )}
              </button>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
