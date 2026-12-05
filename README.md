# Maple Party — Storefront & Custom Name Board Studio

Multi-page party décor rental storefront, styled celebration showcase, and interactive custom Name Revealing Board studio built for **Maple Party** across **Kannur (Near GMall)** and **Taliparamba (Chinmaya Road, Manna)**, Kerala.

## Features

- **27-Item Rental Catalog (`#/catalog`)**: Searchable and filterable across 5 Prop Categories (*Arches & Backdrops*, *Boho & Seating*, *Milestone & Kids’ Props*, *Lighting & Display Stands*, *Mirrors, Signage & Reveals*) and 8 occasion tags, with shared-element `layoutId` card-to-center inspection modals (`Price on Request` truthfully until branch confirmation).
- **Interactive Custom Name Revealing Board Studio (`#/custom-boards`)**: Live HTML5 `<canvas>` preview supporting Heart, Round, and Square silhouettes, celebrant name lettering, Malayalam script line, optional photo cameo, floral theme palettes, and peel-away bead cover preview.
- **Curated Celebration Showcase (`#/showcase`)**: 5 complete styled looks with selectable per-prop checklists that add directly into the Party Bag.
- **Persistent WhatsApp Party Bag**: Zustand-persisted shortlist (`maple-party-bag-v1`) supporting quantity controls, custom boards, event date, celebration type, branch routing (`Kannur` / `Taliparamba`), Store Pickup vs. Delivery & Setup inquiry, formatted quote preview, clipboard fallback, and WhatsApp dispatch.
- **Editorial Luxury Motion & Aesthetics**: Soft blush ground (`#F7EBF0`), elevated white cards (`#FFFFFF`), plum-charcoal typography (`#1F161A`), deep claret CTAs (`#4A152C`), brushed champagne gold accents (`#C59B5F`), initial-launch `WelcomeCurtain`, looping `HeroPolaroidStack`, and custom rounded `MapleSelect` dropdowns.

## Tech Stack

- **Framework:** React 19, TypeScript, Vite 6
- **Styling & Icons:** Tailwind CSS v4, `lucide-react`
- **Routing & State:** `react-router-dom` (`HashRouter` + `base: './'` for static GitHub Pages), Zustand
- **Animation & Fonts:** `motion/react` (`MotionConfig reducedMotion="user"`), `@fontsource/young-serif`, `@fontsource/be-vietnam-pro`, `@fontsource/jetbrains-mono`

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev        # Start Vite dev server
npm run typecheck  # Run TypeScript compiler check (tsc --noEmit)
npm run build      # Build production bundle into dist/
npm run preview    # Preview built production bundle locally
```

## Project Structure

- `src/pages/` — `HomePage`, `CatalogPage`, `CustomBoardsPage`, `ShowcasePage`, `AboutPage`
- `src/components/` — `HeroPolaroidStack`, `PropCard`, `PropDetailModal`, `LookCard`, `LookDetailModal`, `BoardLivePreview`, `PartyBagDrawer`, `MapleSelect`, `WelcomeCurtain`, `SiteHeader`, `SiteFooter`
- `src/data/` — Branch definitions (`branches.ts`), 27 Rental Props (`props.ts`), 5 Curated Looks (`looks.ts`), swappable media paths (`mediaManifest.ts`)
- `src/store/` — Persistent Party Bag store (`usePartyBagStore.ts`)
- `DESIGN.md`, `PRODUCT.md`, `GLOSSARY.md`, `docs/adr/` — Design system tokens, product brief, domain glossary, and architecture decision records
