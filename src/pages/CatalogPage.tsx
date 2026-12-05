import { useDeferredValue, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, LayoutGroup } from 'motion/react';
import { RotateCcw, Search } from 'lucide-react';
import { PropCard } from '../components/catalog/PropCard';
import { PropDetailModal } from '../components/catalog/PropDetailModal';
import { Reveal } from '../components/motion/Reveal';
import { PROP_CATEGORIES, RENTAL_PROPS } from '../data/props';
import type { OccasionTag, PropCategoryId, RentalProp } from '../types/domain';

const OCCASION_FILTERS: readonly OccasionTag[] = [
  '1st Birthday',
  'Naming Ceremony',
  'Birthday Party',
  'Engagement',
  'Baby Shower',
  'Outdoor Shoot',
  'Wedding',
  'Corporate',
] as const;

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as PropCategoryId | null;

  const [selectedCategory, setSelectedCategory] = useState<PropCategoryId | 'all'>(
    initialCategory && PROP_CATEGORIES.some((cat) => cat.id === initialCategory)
      ? initialCategory
      : 'all'
  );
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionTag | 'all'>('all');
  const [searchText, setSearchText] = useState('');
  const deferredSearch = useDeferredValue(searchText.trim().toLowerCase());
  const [selectedProp, setSelectedProp] = useState<RentalProp | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get('category') as PropCategoryId | null;
    if (paramCat && PROP_CATEGORIES.some((cat) => cat.id === paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  function handleCategoryChange(nextCategory: PropCategoryId | 'all') {
    setSelectedCategory(nextCategory);
    if (nextCategory === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: nextCategory }, { replace: true });
    }
  }

  function resetFilters() {
    setSelectedCategory('all');
    setSelectedOccasion('all');
    setSearchText('');
    setSearchParams({}, { replace: true });
  }

  const filteredProps = RENTAL_PROPS.filter((prop) => {
    if (selectedCategory !== 'all' && prop.categoryId !== selectedCategory) {
      return false;
    }
    if (selectedOccasion !== 'all' && !prop.occasions.includes(selectedOccasion)) {
      return false;
    }
    if (deferredSearch) {
      const haystack =
        `${prop.code} ${prop.name} ${prop.shortDescription} ${prop.occasions.join(' ')}`.toLowerCase();
      if (!haystack.includes(deferredSearch)) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="keepsake-rule editorial-card-shadow rounded-2xl bg-[#FFFFFF] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-3xl text-[#1F161A] sm:text-4xl">
              Party Décor Rental Catalog
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#635259] sm:text-base">
              All 27 catalog Rental Props available for inquiry from our Kannur &amp;
              Taliparamba showrooms. Click any item to inspect full pairing notes, or tap
              Add to shortlist straight into your Party Bag.
            </p>
          </div>
          <p className="font-mono-code shrink-0 rounded-full border border-[#C59B5F]/50 bg-[#F7EBF0] px-4 py-1.5 text-xs font-semibold text-[#1F161A]">
            Showing {filteredProps.length} of {RENTAL_PROPS.length} props · Price on Request
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-[#E5D2DA] pt-5">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by prop category">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className={`cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === 'all'
                    ? 'border-[#4A152C] bg-[#4A152C] text-[#FFFFFF]'
                    : 'border-[#E5D2DA] bg-[#F7EBF0] text-[#1F161A] hover:bg-[#F0DFE6]'
                }`}
              >
                All (27)
              </button>
              {PROP_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategoryChange(category.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedCategory === category.id
                      ? 'border-[#4A152C] bg-[#4A152C] text-[#FFFFFF]'
                      : 'border-[#E5D2DA] bg-[#F7EBF0] text-[#1F161A] hover:bg-[#F0DFE6]'
                  }`}
                >
                  {category.shortLabel}
                </button>
              ))}
            </div>

            <div className="relative w-full xl:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#635259]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                aria-label="Search rental props by name, code, or keyword"
                placeholder="Search prop or code..."
                className="w-full rounded-full border border-[#E5D2DA] bg-[#F7EBF0] py-2 pr-4 pl-10 text-sm text-[#1F161A] placeholder:text-[#635259]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by occasion">
            <span className="mr-1 text-xs font-semibold text-[#635259]">Occasion:</span>
            <button
              type="button"
              onClick={() => setSelectedOccasion('all')}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                selectedOccasion === 'all'
                  ? 'bg-[#4A152C] text-[#FFFFFF]'
                  : 'bg-[#F0DFE6] text-[#1F161A] hover:bg-[#E5D2DA]'
              }`}
            >
              Any
            </button>
            {OCCASION_FILTERS.map((occasion) => (
              <button
                key={occasion}
                type="button"
                onClick={() =>
                  setSelectedOccasion((current) =>
                    current === occasion ? 'all' : occasion
                  )
                }
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  selectedOccasion === occasion
                    ? 'bg-[#4A152C] text-[#FFFFFF]'
                    : 'bg-[#F0DFE6] text-[#1F161A] hover:bg-[#E5D2DA]'
                }`}
              >
                {occasion}
              </button>
            ))}
          </div>
        </div>
      </header>

      <LayoutGroup id="catalog-props">
        {filteredProps.length === 0 ? (
          <div className="keepsake-rule editorial-card-shadow mt-8 rounded-2xl bg-[#FFFFFF] p-12 text-center">
            <h2 className="font-display text-2xl text-[#1F161A]">
              No matching props found
            </h2>
            <p className="mt-2 text-sm text-[#635259]">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4A152C] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#360E20]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProps.map((prop, index) => (
              <Reveal key={prop.id} delay={(index % 4) * 0.045} y={18} className="h-full">
                <PropCard
                  prop={prop}
                  layoutPrefix="catalog-prop"
                  onInspect={setSelectedProp}
                />
              </Reveal>
            ))}
          </div>
        )}

        <AnimatePresence>
          {selectedProp ? (
            <PropDetailModal
              prop={selectedProp}
              layoutPrefix="catalog-prop"
              onClose={() => setSelectedProp(null)}
            />
          ) : null}
        </AnimatePresence>
      </LayoutGroup>
    </div>
  );
}
export default CatalogPage;
