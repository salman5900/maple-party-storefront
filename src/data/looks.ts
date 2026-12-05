import type { CuratedLook } from '../types/domain';

export const CURATED_LOOKS: readonly CuratedLook[] = [
  {
    id: 'coastal-boho-first-birthday',
    code: 'LOOK 01',
    title: 'Coastal Boho 1st Birthday',
    subtitle: 'Teepee, Mint Vespa & Plush Shoot',
    occasion: '1st Birthday',
    venueVibe: 'Beach, lawn & sunlit garden shoots',
    description:
      'Airy Macramé Teepee Tent paired with our Mint Vespa Prop, plush teddies, and wireframe stands.',
    propIds: [
      'macrame-teepee-tent',
      'mint-vespa-prop',
      'giant-teddy-plush',
      'tripod-wicker-flower-pots',
      'gold-wireframe-cake-stands',
    ],
    imageKey: 'look-coastal-boho',
  },
  {
    id: 'teddy-one-milestone-studio',
    code: 'LOOK 02',
    title: 'Teddy & “ONE” Milestone Studio',
    subtitle: 'Warm Cake-Smash & Balloon Cubes',
    occasion: '1st Birthday',
    venueVibe: 'Indoor party hall & studio backdrop',
    description:
      'Soft pastel stage uniting Stacked O-N-E Boxes, Cursive One Stand, Giant Teddy, and baby seating.',
    propIds: [
      'stacked-one-boxes',
      'giant-teddy-plush',
      'cursive-one-stand',
      'pastel-baby-chair',
      'jute-pouf-chair',
    ],
    imageKey: 'look-teddy-milestone',
  },
  {
    id: 'garden-arch-lantern-evening',
    code: 'LOOK 03',
    title: 'Garden Arch & Lantern Evening',
    subtitle: 'Round Floral Portal & Warm Candlelight',
    occasion: 'Engagement',
    venueVibe: 'Evening courtyard, terrace & twilight garden',
    description:
      'Romantic Round Arch portal lit by flameless LED candles, matte black lanterns, and cane chairs.',
    propIds: [
      'round-arch',
      'black-vintage-lanterns',
      'glass-cylinder-led-candles',
      'brass-candle-stands-pots',
      'bamboo-chair-pair',
    ],
    imageKey: 'look-garden-arch',
  },
  {
    id: 'kerala-naming-ceremony-reveal',
    code: 'LOOK 04',
    title: 'Kerala Naming Ceremony & Reveal',
    subtitle: 'Heirloom Cane Cradle & Name Reveal',
    occasion: 'Naming Ceremony',
    venueVibe: 'Family home, courtyard & intimate hall',
    description:
      'Woven rattan Cradle Stand and heritage Charukasera paired with our Name Revealing Box and easel.',
    propIds: [
      'cradle-stand',
      'charukasera',
      'name-revealing-box',
      'wooden-welcome-easel',
      'teepee-bench',
    ],
    imageKey: 'look-naming-ceremony',
  },
  {
    id: 'pastel-welcome-entrance',
    code: 'LOOK 05',
    title: 'Pastel Welcome & Mirror Entrance',
    subtitle: 'Stepped Arches & Selfie Mirror Foyer',
    occasion: 'Wedding',
    venueVibe: 'Reception entrance, auditorium foyer & bridal shower',
    description:
      'Stepped U-Shape Arch layered with White Panel Arches, Full-Length Mirror, and vintage tabletop frames.',
    propIds: [
      'u-shape-arch',
      'full-length-welcome-mirror',
      'vintage-tabletop-mirrors',
      'white-panel-arch-set',
      'transparent-umbrella',
    ],
    imageKey: 'look-welcome-entrance',
  },
] as const;
