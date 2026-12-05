import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, LayoutGroup } from 'motion/react';
import { ArrowRight, MapPin, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { BoardLivePreview } from '../components/boards/BoardLivePreview';
import { PropCard } from '../components/catalog/PropCard';
import { PropDetailModal } from '../components/catalog/PropDetailModal';
import { HeroPolaroidStack } from '../components/home/HeroPolaroidStack';
import { Reveal } from '../components/motion/Reveal';
import { LookCard } from '../components/showcase/LookCard';
import { LookDetailModal } from '../components/showcase/LookDetailModal';
import { MapleSelect, type MapleSelectOption } from '../components/ui/MapleSelect';
import { BRANCHES } from '../data/branches';
import { CURATED_LOOKS } from '../data/looks';
import { FEATURED_HOME_PROPS, PROP_CATEGORIES, RENTAL_PROPS } from '../data/props';
import { usePartyBagStore } from '../store/usePartyBagStore';
import type { BoardShape, BranchId, CuratedLook, RentalProp, ServicePreference } from '../types/domain';

const CATEGORY_COUNTS = new Map(
  PROP_CATEGORIES.map((category) => [
    category.id,
    RENTAL_PROPS.filter((prop) => prop.categoryId === category.id).length,
  ])
);

const QUICK_BOARD_SHAPES: readonly { id: BoardShape; label: string }[] = [
  { id: 'heart', label: 'Heart' },
  { id: 'round', label: 'Round' },
  { id: 'square', label: 'Square' },
] as const;

const HERO_BRANCH_OPTIONS: readonly MapleSelectOption<BranchId>[] = [
  { value: 'kannur', label: 'Kannur (Near GMall)' },
  { value: 'taliparamba', label: 'Taliparamba (Manna)' },
] as const;

const HERO_SERVICE_OPTIONS: readonly MapleSelectOption<ServicePreference>[] = [
  { value: 'pickup', label: 'Store Pickup' },
  { value: 'delivery-setup', label: 'Delivery & Setup Inquiry' },
] as const;

export function HomePage() {
  const [selectedProp, setSelectedProp] = useState<RentalProp | null>(null);
  const [selectedLook, setSelectedLook] = useState<CuratedLook | null>(null);
  const [previewShape, setPreviewShape] = useState<BoardShape>('heart');
  const [previewBeads, setPreviewBeads] = useState(false);

  const branchId = usePartyBagStore((state) => state.branchId);
  const servicePreference = usePartyBagStore((state) => state.servicePreference);
  const setBranchId = usePartyBagStore((state) => state.setBranchId);
  const setServicePreference = usePartyBagStore((state) => state.setServicePreference);
  const openDrawer = usePartyBagStore((state) => state.openDrawer);

  const spotlightLooks = CURATED_LOOKS.slice(0, 2);

  return (
    <div className="pb-12">
      {/* First Viewport Keepsake Ribbon Band */}
      <section
        id="hero-showcase"
        className="keepsake-rule-bottom bg-[#F7EBF0]"
      >
        <div className="mx-auto max-w-7xl px-4 pt-7 pb-8 sm:px-6 sm:pt-9 sm:pb-10 lg:px-8 lg:py-11 xl:py-12">
          <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <HeroPolaroidStack />
            </div>

            <div className="lg:col-span-7">
              <h1 className="font-display max-w-xl text-3xl leading-[1.08] tracking-[-0.025em] text-[#1F161A] sm:text-4xl lg:text-[2.8rem]">
                Rent the celebration. Keep the memory.
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#635259] sm:text-[15px]">
                Boutique party décor prop rentals, styled milestone setups, and bespoke
                Heart, Round &amp; Square Name Revealing Boards across Kannur and
                Taliparamba.
              </p>

              {/* Interactive Branch & Service Inquiry Pill */}
              <div className="keepsake-rule editorial-card-shadow mt-5 flex flex-col gap-2 rounded-2xl bg-[#FFFFFF] p-2 sm:flex-row sm:items-center sm:rounded-full sm:p-1.5">
                <label className="sr-only" htmlFor="hero-branch-select">
                  Select branch
                </label>
                <MapleSelect
                  id="hero-branch-select"
                  value={branchId}
                  options={HERO_BRANCH_OPTIONS}
                  onChange={setBranchId}
                  ariaLabel="Select branch"
                  variant="pill"
                  className="sm:w-[190px] sm:border-r sm:border-[#E5D2DA] sm:pr-1"
                />

                <label className="sr-only" htmlFor="hero-service-select">
                  Select service preference
                </label>
                <MapleSelect
                  id="hero-service-select"
                  value={servicePreference}
                  options={HERO_SERVICE_OPTIONS}
                  onChange={setServicePreference}
                  ariaLabel="Select service preference"
                  variant="pill"
                  className="sm:flex-1"
                />

                <button
                  id="hero-primary-cta"
                  type="button"
                  onClick={openDrawer}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#4A152C] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#360E20] sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#C59B5F]" aria-hidden="true" />
                  <span>Start Quote Bag</span>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#1F161A]">
                <Link
                  to="/catalog"
                  className="inline-flex items-center gap-1.5 underline decoration-[#C59B5F] hover:text-[#4A152C]"
                >
                  <span>Explore all 27 Rental Props</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/custom-boards"
                  className="inline-flex items-center gap-1.5 text-[#635259] underline decoration-[#C59B5F]/60 hover:text-[#1F161A]"
                >
                  <span>Customize a Name Revealing Board</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Featured Rental Props Shelf (Peeking below Hero Stage) */}
        <section id="featured-rental-props" className="pt-7 sm:pt-8">
          <LayoutGroup id="home-featured-props">
            <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="font-display text-lg text-[#1F161A] sm:text-xl">
                Featured Rental Props
              </h2>
              <Link
                to="/catalog"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A152C] hover:text-[#360E20]"
              >
                <span>View full 27-item catalog</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURED_HOME_PROPS.map((prop) => (
                <PropCard
                  key={prop.id}
                  prop={prop}
                  layoutPrefix="home-prop"
                  onInspect={setSelectedProp}
                />
              ))}
            </div>

            <AnimatePresence>
              {selectedProp ? (
                <PropDetailModal
                  prop={selectedProp}
                  layoutPrefix="home-prop"
                  onClose={() => setSelectedProp(null)}
                />
              ) : null}
            </AnimatePresence>
          </LayoutGroup>
        </section>

        {/* Five Prop Categories Directory */}
        <section className="mt-12">
          <Reveal y={16}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-2xl text-[#1F161A] sm:text-3xl">
                Browse by Prop Category
              </h2>
              <Link
                to="/catalog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A152C] hover:text-[#360E20]"
              >
                <span>Open full catalog</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="keepsake-rule editorial-card-shadow mt-5 divide-y divide-[#E5D2DA] overflow-hidden rounded-xl bg-[#FFFFFF]">
            {PROP_CATEGORIES.map((category, index) => {
              const count = CATEGORY_COUNTS.get(category.id) ?? 0;
              return (
                <Reveal key={category.id} delay={index * 0.05} y={14}>
                  <Link
                    to={`/catalog?category=${category.id}`}
                    className="group flex flex-col justify-between gap-3 px-5 py-4 no-underline transition-colors hover:bg-[#F0DFE6]/65 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-display text-lg text-[#1F161A] group-hover:underline group-hover:decoration-[#C59B5F]">
                        {category.label}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#635259]">{category.description}</p>
                    </div>
                    <span className="font-mono-code inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#E5D2DA] bg-[#F7EBF0] px-3 py-1 text-xs font-semibold text-[#1F161A] sm:self-center">
                      <span className="tabular-nums">{count} props</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#C59B5F]" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Custom Name Revealing Board Interactive Spotlight */}
        <section className="keepsake-rule mt-14 grid items-center gap-8 rounded-2xl bg-[#F0DFE6] px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal y={20} className="lg:col-span-6">
            <BoardLivePreview
              shape={previewShape}
              celebrantName="Nila"
              malayalamText="നില"
              includePhoto
              themeColor="spun-pink"
              beadsCovered={previewBeads}
              onToggleBeads={() => setPreviewBeads((covered) => !covered)}
            />
          </Reveal>

          <Reveal y={20} delay={0.08} className="lg:col-span-6">
            <h2 className="font-display text-2xl leading-tight text-[#1F161A] sm:text-3xl">
              Customize a Name Revealing Board
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#635259] sm:text-base">
              Made to order in Heart, Round, or Square silhouettes for naming ceremonies
              and 1st birthdays. Add the baby’s name, optional Malayalam calligraphy, and a
              photo medallion—then drop your spec straight into your Party Bag.
            </p>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#635259]">
                Preview Shape Live
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {QUICK_BOARD_SHAPES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPreviewShape(item.id)}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                      previewShape === item.id
                        ? 'border-[#4A152C] bg-[#4A152C] text-[#FFFFFF]'
                        : 'border-[#E5D2DA] bg-[#FFFFFF] text-[#1F161A] hover:bg-[#F7EBF0]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/custom-boards"
                className="inline-flex items-center gap-2 rounded-full bg-[#4A152C] px-6 py-3 text-sm font-semibold text-[#FFFFFF] no-underline transition-colors hover:bg-[#360E20]"
              >
                <Sparkles className="h-4 w-4 text-[#C59B5F]" aria-hidden="true" />
                <span>Open Custom Board Studio</span>
              </Link>
              <span className="text-xs font-semibold text-[#635259]">
                Price on Request · Made to order
              </span>
            </div>
          </Reveal>
        </section>

        {/* Curated Showcase Teaser */}
        <section className="mt-14">
          <Reveal y={16}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-2xl text-[#1F161A] sm:text-3xl">
                Curated Celebration Looks
              </h2>
              <Link
                to="/showcase"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A152C] hover:text-[#360E20]"
              >
                <span>See all 5 styled looks</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <LayoutGroup id="home-curated-looks">
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {spotlightLooks.map((look, index) => (
                <Reveal key={look.id} delay={index * 0.08} y={20} className="h-full">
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
        </section>

        {/* Rental Flow + Showrooms Summary */}
        <section className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal y={20} className="lg:col-span-5">
            <div className="keepsake-rule h-full rounded-xl bg-[#F0DFE6] p-6">
              <h2 className="font-display text-2xl text-[#1F161A]">How Renting Works</h2>
              <ol className="mt-4 space-y-4 text-sm text-[#1F161A]">
                <li className="border-b border-[#E5D2DA] pb-3">
                  <p className="font-semibold text-[#1F161A]">Shortlist props &amp; boards</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#635259]">
                    Tap any prop to inspect details smoothly, add pieces to your Party Bag, or
                    build a personalized Name Revealing Board.
                  </p>
                </li>
                <li className="border-b border-[#E5D2DA] pb-3">
                  <p className="font-semibold text-[#1F161A]">Pick your branch &amp; date</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#635259]">
                    Choose Kannur or Taliparamba along with Store Pickup or a Delivery &amp;
                    Setup inquiry.
                  </p>
                </li>
                <li>
                  <p className="font-semibold text-[#1F161A]">Confirm directly on WhatsApp</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#635259]">
                    Your Quote Request arrives cleanly formatted so our showroom confirms live
                    availability and pricing right away.
                  </p>
                </li>
              </ol>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {BRANCHES.map((branch, index) => (
              <Reveal key={branch.id} delay={(index + 1) * 0.08} y={20} className="h-full">
                <div className="keepsake-rule editorial-card-shadow flex h-full flex-col justify-between rounded-xl bg-[#FFFFFF] p-6">
                  <div>
                    <h3 className="font-display text-xl text-[#1F161A]">{branch.name}</h3>
                    <p className="mt-2 flex items-start gap-2 text-sm text-[#635259]">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]"
                        aria-hidden="true"
                      />
                      <span>{branch.addressLine}</span>
                    </p>
                    <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#1F161A]">
                      <Phone className="h-4 w-4 shrink-0 text-[#C59B5F]" aria-hidden="true" />
                      <span className="tabular-nums">{branch.phoneDisplay}</span>
                    </p>
                    <p className="mt-2 text-xs text-[#635259]">{branch.hoursNote}</p>
                  </div>

                  <Link
                    to="/about"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A152C] hover:text-[#360E20]"
                  >
                    <span>Branch details &amp; FAQ</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
