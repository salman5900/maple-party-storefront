import { useState, type FormEvent } from 'react';
import { Check, ShoppingBag, Sparkles } from 'lucide-react';
import { BoardLivePreview } from '../components/boards/BoardLivePreview';
import { Reveal } from '../components/motion/Reveal';
import { usePartyBagStore } from '../store/usePartyBagStore';
import type { BoardShape, BoardThemeId } from '../types/domain';

const SHAPES: readonly { id: BoardShape; label: string; note: string }[] = [
  { id: 'heart', label: 'Heart', note: 'Beloved for naming ceremonies & 1st birthdays' },
  { id: 'round', label: 'Round', note: 'Balanced floral circle frame' },
  { id: 'square', label: 'Square', note: 'Clean arch-ready statement silhouette' },
] as const;

const PALETTES: readonly { id: BoardThemeId; label: string; swatch: string }[] = [
  { id: 'spun-pink', label: 'Spun-Sugar Pink', swatch: '#EE9FB7' },
  { id: 'buttercream-gold', label: 'Champagne & Gold', swatch: '#C59B5F' },
  { id: 'peach-floral', label: 'Peach Floral', swatch: '#DA8A6C' },
  { id: 'lavender-blush', label: 'Lavender Blush', swatch: '#9C7AB8' },
] as const;

const MALAYALAM_PRESETS = ['നില', 'ആരവ്', 'അമയ', 'ഇഷാൻ'] as const;

export function CustomBoardsPage() {
  const [shape, setShape] = useState<BoardShape>('heart');
  const [celebrantName, setCelebrantName] = useState('Nila');
  const [malayalamText, setMalayalamText] = useState('നില');
  const [includePhoto, setIncludePhoto] = useState(true);
  const [themeColor, setThemeColor] = useState<BoardThemeId>('spun-pink');
  const [notes, setNotes] = useState('');
  const [beadsCovered, setBeadsCovered] = useState(false);

  const addCustomBoard = usePartyBagStore((state) => state.addCustomBoard);
  const openDrawer = usePartyBagStore((state) => state.openDrawer);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    addCustomBoard({
      shape,
      celebrantName: celebrantName.trim() || 'Name TBD',
      malayalamText: malayalamText.trim(),
      includePhoto,
      themeColor,
      notes: notes.trim(),
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="keepsake-rule editorial-card-shadow rounded-2xl bg-[#FFFFFF] p-6 sm:p-8">
        <h1 className="font-display text-3xl text-[#1F161A] sm:text-4xl">
          Custom Name Revealing Board Studio
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#635259] sm:text-base">
          Crafted individually for your celebration in Heart, Round, or Square shapes.
          Personalize your board below, preview the peel-away bead reveal cover, and add
          your specification directly to your Party Bag.
        </p>
      </header>

      <div className="mt-7 grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:sticky lg:top-24 lg:col-span-6">
          <Reveal y={18}>
            <BoardLivePreview
              shape={shape}
              celebrantName={celebrantName}
              malayalamText={malayalamText}
              includePhoto={includePhoto}
              themeColor={themeColor}
              beadsCovered={beadsCovered}
              onToggleBeads={() => setBeadsCovered((value) => !value)}
            />
            <p className="mt-3 text-center text-xs text-[#635259]">
              All Custom Name Revealing Boards are made to order · Price on Request
            </p>
          </Reveal>
        </div>

        <Reveal y={20} delay={0.08} className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="keepsake-rule editorial-card-shadow space-y-6 rounded-2xl bg-[#FFFFFF] p-6 sm:p-8"
          >
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#635259]">
              1. Select Board Shape
            </span>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
              {SHAPES.map((item) => {
                const active = item.id === shape;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setShape(item.id)}
                    className={`cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-[#4A152C] bg-[#4A152C] text-[#FFFFFF]'
                        : 'border-[#E5D2DA] bg-[#F7EBF0] text-[#1F161A] hover:bg-[#F0DFE6]'
                    }`}
                  >
                    <p className="font-display text-base">{item.label}</p>
                    <p
                      className={`mt-0.5 text-[11px] leading-snug ${
                        active ? 'text-[#E5D2DA]' : 'text-[#635259]'
                      }`}
                    >
                      {item.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="board-celebrant-name"
              className="block text-xs font-semibold uppercase tracking-wider text-[#635259]"
            >
              2. Celebrant Name (Displayed on Board)
            </label>
            <input
              id="board-celebrant-name"
              type="text"
              required
              maxLength={36}
              value={celebrantName}
              onChange={(event) => setCelebrantName(event.target.value)}
              placeholder="Enter baby or celebrant name..."
              className="mt-2 w-full rounded-xl border border-[#E5D2DA] bg-[#F7EBF0] px-4 py-2.5 text-base font-medium text-[#1F161A] placeholder:text-[#635259]"
            />
          </div>

          <div>
            <label
              htmlFor="board-malayalam-text"
              className="block text-xs font-semibold uppercase tracking-wider text-[#635259]"
            >
              3. Optional Malayalam Script Line
            </label>
            <input
              id="board-malayalam-text"
              type="text"
              maxLength={40}
              value={malayalamText}
              onChange={(event) => setMalayalamText(event.target.value)}
              placeholder="Optional Malayalam subtitle (e.g. നില)"
              className="mt-2 w-full rounded-xl border border-[#E5D2DA] bg-[#F7EBF0] px-4 py-2.5 text-sm text-[#1F161A] placeholder:text-[#635259]"
            />
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-[#635259]">Quick sample names:</span>
              {MALAYALAM_PRESETS.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setMalayalamText(sample)}
                  className="cursor-pointer rounded-md border border-[#E5D2DA] bg-[#F0DFE6] px-2.5 py-0.5 text-xs text-[#1F161A] hover:bg-[#E5D2DA]"
                >
                  {sample}
                </button>
              ))}
              {malayalamText ? (
                <button
                  type="button"
                  onClick={() => setMalayalamText('')}
                  className="cursor-pointer px-2 py-0.5 text-[11px] text-[#635259] underline hover:text-[#1F161A]"
                >
                  Clear
                </button>
              ) : null}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#635259]">
              4. Photo Medallion &amp; Floral Theme
            </span>

            <label className="mt-2.5 flex cursor-pointer items-center gap-3 rounded-xl border border-[#E5D2DA] bg-[#F7EBF0] p-3">
              <input
                type="checkbox"
                checked={includePhoto}
                onChange={(event) => setIncludePhoto(event.target.checked)}
                className="sr-only"
              />
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                  includePhoto
                    ? 'border-[#4A152C] bg-[#4A152C] text-[#FFFFFF]'
                    : 'border-[#E5D2DA] bg-[#FFFFFF] text-transparent'
                }`}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#1F161A]">
                  Include printed baby/celebrant photo cameo
                </p>
                <p className="text-xs text-[#635259]">
                  Send your photo directly on WhatsApp after submitting your Quote Request
                </p>
              </div>
            </label>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {PALETTES.map((palette) => {
                const active = palette.id === themeColor;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => setThemeColor(palette.id)}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#4A152C] bg-[#4A152C] text-[#FFFFFF]'
                        : 'border-[#E5D2DA] bg-[#F7EBF0] text-[#1F161A] hover:bg-[#F0DFE6]'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: palette.swatch }}
                      className="h-4 w-4 shrink-0 rounded-full border border-[#FFFFFF]/80"
                    />
                    <span>{palette.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="board-extra-notes"
              className="block text-xs font-semibold uppercase tracking-wider text-[#635259]"
            >
              5. Extra Instructions (Optional)
            </label>
            <textarea
              id="board-extra-notes"
              rows={2}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="e.g., Need Wooden Welcome Easel prop along with this board"
              className="mt-2 w-full rounded-xl border border-[#E5D2DA] bg-[#F7EBF0] px-4 py-2.5 text-sm text-[#1F161A] placeholder:text-[#635259]"
            />
          </div>

          <div className="flex flex-col gap-2.5 border-t border-[#E5D2DA] pt-4 sm:flex-row">
            <button
              type="submit"
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#4A152C] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#360E20]"
            >
              <Sparkles className="h-4 w-4 text-[#C59B5F]" aria-hidden="true" />
              <span>Add Custom Board to Party Bag</span>
            </button>

            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#4A152C] bg-transparent px-5 py-3 text-sm font-semibold text-[#4A152C] transition-colors hover:bg-[#F0DFE6]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Review Party Bag</span>
            </button>
          </div>
          </form>
        </Reveal>
      </div>
    </div>
  );
}
export default CustomBoardsPage;
