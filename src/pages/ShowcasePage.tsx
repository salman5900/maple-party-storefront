import { useState } from 'react';
import { AnimatePresence, LayoutGroup } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { Reveal } from '../components/motion/Reveal';
import { LookCard } from '../components/showcase/LookCard';
import { LookDetailModal } from '../components/showcase/LookDetailModal';
import { CURATED_LOOKS } from '../data/looks';
import { usePartyBagStore } from '../store/usePartyBagStore';
import type { CuratedLook, OccasionTag } from '../types/domain';

const SHOWCASE_OCCASIONS: readonly ('all' | OccasionTag)[] = [
  'all',
  '1st Birthday',
  'Naming Ceremony',
  'Engagement',
  'Wedding',
] as const;

export function ShowcasePage() {
  const [occasionFilter, setOccasionFilter] = useState<'all' | OccasionTag>('all');
  const [selectedLook, setSelectedLook] = useState<CuratedLook | null>(null);
  const openDrawer = usePartyBagStore((state) => state.openDrawer);

  const visibleLooks =
    occasionFilter === 'all'
      ? CURATED_LOOKS
      : CURATED_LOOKS.filter((look) => look.occasion === occasionFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="keepsake-rule editorial-card-shadow rounded-2xl bg-[#FFFFFF] p-6 sm:p-8">
        <h1 className="font-display text-3xl text-[#1F161A] sm:text-4xl">
          Curated Celebration Showcase
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#635259] sm:text-base">
          Explore full styled celebration setups combining our arches, boho seating,
          milestone props, and lighting. Open any look to customize which pieces you want
          to shortlist into your Party Bag.
        </p>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E5D2DA] pt-4">
          {SHOWCASE_OCCASIONS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setOccasionFilter(item)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                occasionFilter === item
                  ? 'border-[#4A152C] bg-[#4A152C] text-[#FFFFFF]'
                  : 'border-[#E5D2DA] bg-[#F7EBF0] text-[#1F161A] hover:bg-[#F0DFE6]'
              }`}
            >
              {item === 'all' ? 'All Setups (5)' : item}
            </button>
          ))}
        </div>
      </header>

      <LayoutGroup id="showcase-looks">
        <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleLooks.map((look, index) => (
            <Reveal key={look.id} delay={(index % 3) * 0.06} y={20} className="h-full">
              <LookCard look={look} onInspect={setSelectedLook} />
            </Reveal>
          ))}
        </div>

        <AnimatePresence>
          {selectedLook ? (
            <LookDetailModal
              look={selectedLook}
              onClose={() => setSelectedLook(null)}
            />
          ) : null}
        </AnimatePresence>
      </LayoutGroup>

      <Reveal y={20}>
        <section className="keepsake-rule mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#F0DFE6] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-2xl text-[#1F161A]">
              Planning a custom birthday, wedding, or corporate theme?
            </h2>
            <p className="mt-1 text-sm text-[#635259]">
              Open your Party Bag to ask our Kannur or Taliparamba showroom team about full
              venue styling and Delivery &amp; Setup availability.
            </p>
          </div>
          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#4A152C] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#360E20]"
          >
            <MessageCircle className="h-4 w-4 text-[#C59B5F]" aria-hidden="true" />
            <span>Inquire via Party Bag</span>
          </button>
        </section>
      </Reveal>
    </div>
  );
}
export default ShowcasePage;
