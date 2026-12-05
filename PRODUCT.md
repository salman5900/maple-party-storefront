# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite + TypeScript + Tailwind CSS + Zustand + motion/react (Framer Motion), deployed to GitHub Pages (HashRouter + `base: './'`)

## Users

Families, parents, and event hosts in Kannur and Taliparamba (North Kerala) planning birthdays (especially 1st birthdays), naming ceremonies (*noolukettu* / *peridal*), engagements, baby showers, weddings, and local corporate gatherings — browsing décor props on mobile or desktop and confirming rentals over WhatsApp.

## Product Purpose

Replace a static 15-page rental PDF with a multi-page boutique storefront where visitors browse all 27 Rental Props, inspect items and Curated Looks via smooth shared-element card-to-center morphing, configure custom Name Revealing Boards, assemble a persistent Party Bag, and send a branch-routed WhatsApp Quote Request to Kannur or Taliparamba (with a one-click copyable summary fallback).

## Positioning

Local Kerala party décor rental boutique and bespoke Name Revealing Board studio with two walk-in showrooms (Kannur Near GMall and Taliparamba Chinmaya Road, Manna), carrying authentic regional and boho celebration props (*Charukasera*, rattan cradle stands, macramé teepees, kids’ Vespas, gold arches, monsoon transparent umbrellas, and personalized heart/round/square Name Revealing Boards) plus curated event setups.

## Operating Context

- 5 dedicated pages (`/` Home, `/catalog` Catalog, `/custom-boards` Custom Boards, `/showcase` Showcase, `/about` About & Branches) plus 1 global persistent Party Bag drawer.
- All 27 Rental Props are treated as a shared catalog inquireable from either Branch; visitors select Kannur or Taliparamba and Service Preference (Store Pickup vs. Ask about Delivery & Setup) at WhatsApp handoff.
- Restrained, GPU-composited page transitions (<280ms) and shared-element `layoutId` card-to-center morphing (`motion/react`) with automatic `prefers-reduced-motion` fallback.

## Capabilities and Constraints

- **27 Rental Props across 5 Prop Categories** (copy normalized from PDF typos while preserving `Charukasera`):
  1. *Arches & Backdrops*: Round Arch, U-Shape Arch, Square Arch, White Panel Arch Set
  2. *Boho & Seating*: Macramé Teepee Tent, Cradle Stand, Bamboo Chair Pair, Charukasera, Jute Pouf Chair, Teepee Bench, Teepee Stool Pair, Pastel Baby Chair
  3. *Milestone & Kids’ Props*: Giant Teddy & Plush Set, Mint Vespa Prop, Pastel Scooter Bike, Cursive "One" Stand, Stacked O-N-E Balloon Boxes, Transparent Umbrella
  4. *Lighting & Display Stands*: Gold Wireframe Cake Stands, Brass Candle Stands & Pots, Black Vintage Lanterns, Glass Cylinder LED Candles, Tripod Wicker Flower Pots
  5. *Mirrors, Signage & Reveals*: Full-Length Welcome Mirror, Vintage Tabletop Mirrors, Wooden Welcome Easel, "Call Me" Name Revealing Box
- **Custom Name Revealing Board builder**: Heart, Round, or Square shape; celebrant name; optional Malayalam text note; optional photo print toggle; theme color note — adds directly to Party Bag.
- **Curated Looks (Showcase)**: Styled event setups referencing real catalog Rental Props, with card-to-center morph and one-click "Add Full Look to Party Bag".
- **Truthfulness constraint**: All prices shown as `"Price on Request"` (schema supports optional INR price/deposit fields for future client rate card). Zero fabricated prices, fake reviews, invented star ratings, or made-up event counts.
- **Explicitly undecided / pending client verification before live launch**:
  - Taliparamba branch phone number is printed in the PDF as `99961 948 521` (11 digits — Indian mobile numbers are 10 digits; flagged in config for client confirmation).
  - Actual rental rates, security deposit rules, rental duration, and delivery/setup fees.
  - Store opening hours, Instagram handle, and Google Maps coordinates.
  - Final client-supplied high-resolution logo SVG/PNG and real prop photography.

## Brand Commitments

- Brand name: **Maple Party** (tagline: *Perfect Party Planners* / *Rent your PARTY*).
- Binding visual constraint: Move away from the catalog PDF's harsh hot pink and harsh marigold toward softer light pink and well-matched complementary tones.
- Multi-page architecture with smooth, lightweight page transitions and shared-element card-to-center morphing (clicked card smoothly glides/expands from its exact grid slot to screen center and glides back on close).

## Evidence on Hand

- Source: Client's 15-page Maple Party Rental Catalog PDF (reviewed in conversation; raw assets not yet provided).
- Kannur Branch: Maple Party, Near GMall, Kannur — Phone: `+91 88919 10163` (`8891 910 163`).
- Taliparamba Branch: Maple Party, Chinmaya Road, Manna, Taliparamba — Phone: `99961 948 521` (unverified 11-digit number from PDF; flagged in config).
- Media stance: PDF photos are low-res in-store snapshots (including photographer reflection on page 9 and `QMA PHOTOGRAPHY` watermark on page 15). Build uses a single swappable media manifest with cohesive, watermark-free generated visuals and a crisp vector Maple Party wordmark placeholder, clearly structured for drop-in replacement.

## Product Principles

1. Truth over filler — never fabricate prices, stock, reviews, or metrics.
2. Tactile discovery to one-tap WhatsApp handoff — every Rental Prop, Custom Board, and Curated Look moves cleanly into the Party Bag.
3. Physical, restrained motion — cards morph from origin to center and back; route transitions stay crisp and lightweight without heavy scroll-jacking.
4. Swappable by design — branch contacts, pricing fields, and visual assets live in typed manifests so client handoff updates require zero UI rewrites.

## Accessibility & Inclusion

- WCAG AA contrast on light-pink grounds, full keyboard accessibility with focus management and `Esc` dismissal on morphed overlays and Party Bag drawer, `prefers-reduced-motion` compliance, and mobile-first touch ergonomics for WhatsApp booking in Kerala.
