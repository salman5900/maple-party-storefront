---
name: "Maple Party"
description: "Editorial Luxury soft-blush design system for Maple Party's 27 rental props, Hero Polaroid stack, custom Name Revealing Boards, and WhatsApp Party Bag."
colors:
  blush-ground: "#F7EBF0"
  surface-card: "#FFFFFF"
  blush-secondary: "#F0DFE6"
  border-subtle: "#E5D2DA"
  ink-primary: "#1F161A"
  ink-muted: "#635259"
  cta-primary: "#4A152C"
  cta-hover: "#360E20"
  accent-gold: "#C59B5F"
typography:
  display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "2.8rem"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0em"
  title:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.375
    letterSpacing: "0em"
  body:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Be Vietnam Pro, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "0.05em"
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "0.05em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  pill: "9999px"
  arch: "9999px 9999px 18px 18px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "56px"
components:
  button-primary:
    backgroundColor: "{colors.cta-primary}"
    textColor: "{colors.surface-card}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.cta-hover}"
    textColor: "{colors.surface-card}"
  button-added:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.surface-card}"
    typography: "{typography.label}"
    rounded: "0px"
    padding: "10px 14px"
  button-added-hover:
    backgroundColor: "{colors.cta-hover}"
    textColor: "{colors.surface-card}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.cta-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.blush-secondary}"
    textColor: "{colors.cta-primary}"
  chip-filter:
    backgroundColor: "{colors.blush-ground}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  chip-filter-selected:
    backgroundColor: "{colors.cta-primary}"
    textColor: "{colors.surface-card}"
  input-field:
    backgroundColor: "{colors.blush-ground}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "10px 16px"
  nav-editorial:
    backgroundColor: "#F7EBF0"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    padding: "12px 32px"
  card-prop:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "14px"
  card-look:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "16px"
  modal-inspection:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.xl}"
    width: "832px"
  drawer-party-bag:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-primary}"
    width: "512px"
---

# Design System: Maple Party

## Overview

**Creative North Star: "Editorial Luxury Soft-Blush Catalog"**

Maple Party's visual system pairs an airy soft-blush paper ground (`#F7EBF0`) and crisp elevated white product cards (`#FFFFFF` with subtle `#E5D2DA` borders and warm `rgba(31, 22, 26, 0.06)` depth) against deep plum-charcoal typography (`#1F161A`), muted mauve-gray subtitles (`#635259`), and rich claret-plum conversion controls (`#4A152C`). Brushed champagne gold (`#C59B5F`) is reserved strictly for ~10% high-value accents—active navigation underlines, hairline highlights, wax seals, focus rings, and icons on dark `#4A152C` and `#1F161A` surfaces.

Navigation blends translucently into the page canvas via `.editorial-navbar` (`rgba(247, 235, 240, 0.85)` with `12px` backdrop blur), while the site footer anchors the page in `#1F161A` with `#F7EBF0` / `#FFFFFF` / `#E5D2DA` ink and `#C59B5F` architectural dividers. Every rental item and custom Name Revealing Board preserves truthful `"Price on Request"` copy with physical shared-element `layoutId` modal inspection.

## Colors

### Primary
- **Deep Claret Plum** (`#4A152C`): Primary conversion CTA backgrounds (`Bag`, `Start Quote Bag`, `+ Add to Party Bag`, `Send WhatsApp Quote`), active filters/toggles, primary outline button borders and text, and highlighted `"Price on Request"` labels. Hover state deepens to `#360E20`.
- **Plum Charcoal** (`#1F161A`): Primary headings (`h1`–`h3`), body text, active nav text, editorial dark footer canvas, toast container background, and `"In Party Bag"` strip fill.

### Accent (~10% Usage)
- **Brushed Champagne Gold** (`#C59B5F`): Reserved for icons inside dark `#4A152C` buttons and the `#1F161A` footer, the gliding active navigation indicator, global `:focus-visible` outlines, wax seals, decorative dividers/icons, and badge border accents—never used as small text on light backgrounds to uphold WCAG AA contrast.

### Surfaces & Neutrals
- **Soft Blush Ground** (`#F7EBF0`): Main HTML/body canvas, hero showcase stage background, translucent navbar tint base (`85%`), filter pills at rest, modal/drawer secondary wells, and dark-footer ink.
- **Pure Elevated Card** (`#FFFFFF`): Rental prop cards, look cards, showroom cards, FAQ panels, Hero Polaroid print borders, modal containers, inquiry pill wrapper, and text on `#4A152C` / `#1F161A` CTAs.
- **Blush Tint Secondary** (`#F0DFE6`): Tinted section backgrounds (Custom Board spotlight band, How Renting Works panel, left inspection modal pane, occasion chips, secondary outline hover fill).
- **Subtle Rose Border** (`#E5D2DA`): Universal `1px` borders/dividers (`keepsake-rule`), scrollbar thumb, and soft secondary text on `#1F161A` footer cards.
- **Mauve Muted Ink** (`#635259`): Subtitles, metadata, Polaroid item counters (`01 / 04`), placeholders, inactive nav links, and form uppercase labels.

## Typography

- **Display Font:** `Young Serif` (`400`) for editorial display headings and card titles.
- **UI & Body Font:** `Be Vietnam Pro` (`400`–`700`) for descriptions, controls, buttons, and Malayalam calligraphy support.
- **Catalog Mono Font:** `JetBrains Mono` (`500`–`600`) with `tabular-nums` for `01`–`27`, `LOOK 01`–`05`, and bag counters.

## Elevation & Motion

- **Elevated Card Shadow**: `box-shadow: 0 4px 20px rgba(31, 22, 26, 0.06)` over `1px solid #E5D2DA` borders.
- **Hero Polaroid Stack (`HeroPolaroidStack`)**: Four layered `#FFFFFF` Polaroid prints with continuous single-arc hand-placed physics (`920ms`, `[0.22, 1, 0.36, 1]`), pausing on hover/focus/offscreen/reduced-motion.
- **Morphing Inspection & Scroll Reveals**: `layoutId` shared-element spring transitions (`stiffness: 350`, `damping: 32`, `mass: 0.85`), smooth `whileInView` `<Reveal>` sections, and frozen-location `AnimatePresence` route transitions inside `<MotionConfig reducedMotion="user">`.
