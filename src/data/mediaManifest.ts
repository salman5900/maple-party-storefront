export interface MediaAssetEntry {
  src: string;
  alt: string;
  sourceAttribution: string;
}

function asset(src: string, alt: string, sourceAttribution: string): MediaAssetEntry {
  return { src, alt, sourceAttribution };
}

export const MEDIA_MANIFEST: Record<string, MediaAssetEntry> = {
  hero: asset(
    './images/hero-celebration.jpg',
    'Sunlit floral ceremony archway framed with gold chairs for an outdoor celebration',
    'Unsplash curated photography — replace at public/images/hero-celebration.jpg'
  ),

  // 01–04: Arches & Backdrops
  'round-arch': asset(
    './images/props/round-arch.jpg',
    'Pastel pink and blue floral ceremony arch framed by white event seating',
    'Unsplash curated photography — replace at public/images/props/round-arch.jpg'
  ),
  'u-shape-arch': asset(
    './images/props/u-shape-arch.jpg',
    'U-Shape Arch keepsake studio specimen plate (studio photo pending)',
    'Maple Party specimen plate — replace with client photo at public/images/props/u-shape-arch.jpg'
  ),
  'square-arch': asset(
    './images/props/square-arch.jpg',
    'Lush outdoor garden floral arch framed against natural greenery',
    'Unsplash curated photography — replace at public/images/props/square-arch.jpg'
  ),
  'white-panel-arch-set': asset(
    './images/props/white-panel-arch-set.jpg',
    'White Panel Arch Set keepsake studio specimen plate (studio photo pending)',
    'Maple Party specimen plate — replace with client photo at public/images/props/white-panel-arch-set.jpg'
  ),

  // 05–12: Boho & Seating
  'macrame-teepee-tent': asset(
    './images/props/macrame-teepee-tent.jpg',
    'Outdoor A-frame canvas teepee tent styled with cushions and warm string lights',
    'Unsplash curated photography — replace at public/images/props/macrame-teepee-tent.jpg'
  ),
  'cradle-stand': asset(
    './images/props/cradle-stand.jpg',
    'Woven natural wicker infant cradle bassinet by sheer curtains',
    'Unsplash curated photography — replace at public/images/props/cradle-stand.jpg'
  ),
  'bamboo-chair-pair': asset(
    './images/props/bamboo-chair-pair.jpg',
    'Sunlit bohemian woven macramé garden chair and natural timber stool',
    'Unsplash curated photography — replace at public/images/props/bamboo-chair-pair.jpg'
  ),
  charukasera: asset(
    './images/props/charukasera.jpg',
    'Heritage wooden and woven cane armchair in warm natural daylight',
    'Unsplash curated photography — replace at public/images/props/charukasera.jpg'
  ),
  'jute-pouf-chair': asset(
    './images/props/jute-pouf-chair.jpg',
    'Jute Pouf Chair keepsake studio specimen plate (studio photo pending)',
    'Maple Party specimen plate — replace with client photo at public/images/props/jute-pouf-chair.jpg'
  ),
  'teepee-bench': asset(
    './images/props/teepee-bench.jpg',
    'Teepee Bench keepsake studio specimen plate (studio photo pending)',
    'Maple Party specimen plate — replace with client photo at public/images/props/teepee-bench.jpg'
  ),
  'teepee-stool-pair': asset(
    './images/props/teepee-stool-pair.jpg',
    'Teepee Stool Pair keepsake studio specimen plate (studio photo pending)',
    'Maple Party specimen plate — replace with client photo at public/images/props/teepee-stool-pair.jpg'
  ),
  'pastel-baby-chair': asset(
    './images/props/pastel-baby-chair.jpg',
    'Pastel Baby Chair keepsake studio specimen plate (studio photo pending)',
    'Maple Party specimen plate — replace with client photo at public/images/props/pastel-baby-chair.jpg'
  ),

  // 13–18: Milestone & Kids' Props
  'mint-vespa-prop': asset(
    './images/props/mint-vespa-prop.jpg',
    'Vintage mint-green Vespa scooter prop in sunlit detail',
    'Unsplash curated photography — replace at public/images/props/mint-vespa-prop.jpg'
  ),
  'giant-teddy-plush': asset(
    './images/props/giant-teddy-plush.jpg',
    'Plush cream teddy bear seated inside a white woven basket',
    'Unsplash curated photography — replace at public/images/props/giant-teddy-plush.jpg'
  ),
  'pastel-scooter-bike': asset(
    './images/props/pastel-scooter-bike.jpg',
    'Classic pastel cream-silver retro scooter prop',
    'Unsplash curated photography — replace at public/images/props/pastel-scooter-bike.jpg'
  ),
  'cursive-one-stand': asset(
    './images/props/cursive-one-stand.jpg',
    'Cursive One Stand keepsake studio specimen plate (studio photo pending)',
    'Maple Party specimen plate — replace with client photo at public/images/props/cursive-one-stand.jpg'
  ),
  'stacked-one-boxes': asset(
    './images/props/stacked-one-boxes.jpg',
    'Stacked O-N-E Balloon Boxes keepsake studio specimen plate (studio photo pending)',
    'Maple Party specimen plate — replace with client photo at public/images/props/stacked-one-boxes.jpg'
  ),
  'transparent-umbrella': asset(
    './images/props/transparent-umbrella.jpg',
    'Clear dome transparent umbrella prop in soft rainlight',
    'Unsplash curated photography — replace at public/images/props/transparent-umbrella.jpg'
  ),

  // 19–23: Lighting & Display Stands
  'gold-wireframe-cake-stands': asset(
    './images/props/gold-wireframe-cake-stands.jpg',
    'Celebration cake staged atop a tall gold pedestal stand',
    'Unsplash curated photography — replace at public/images/props/gold-wireframe-cake-stands.jpg'
  ),
  'brass-candle-stands-pots': asset(
    './images/props/brass-candle-stands-pots.jpg',
    'Vintage antique brass candelabra with lit taper candles',
    'Unsplash curated photography — replace at public/images/props/brass-candle-stands-pots.jpg'
  ),
  'black-vintage-lanterns': asset(
    './images/props/black-vintage-lanterns.jpg',
    'Matte black metal architectural lantern beside woven floral basket',
    'Unsplash curated photography — replace at public/images/props/black-vintage-lanterns.jpg'
  ),
  'glass-cylinder-led-candles': asset(
    './images/props/glass-cylinder-led-candles.jpg',
    'Warm glowing pillar candles in evening light',
    'Unsplash curated photography — replace at public/images/props/glass-cylinder-led-candles.jpg'
  ),
  'tripod-wicker-flower-pots': asset(
    './images/props/tripod-wicker-flower-pots.jpg',
    'Tripod Wicker Flower Pots keepsake studio specimen plate (studio photo pending)',
    'Maple Party specimen plate — replace with client photo at public/images/props/tripod-wicker-flower-pots.jpg'
  ),

  // 24–27: Mirrors, Signage & Reveals
  'full-length-welcome-mirror': asset(
    './images/props/full-length-welcome-mirror.jpg',
    'Full-height ornate gold mirror ready for welcome event lettering',
    'Unsplash curated photography — replace at public/images/props/full-length-welcome-mirror.jpg'
  ),
  'vintage-tabletop-mirrors': asset(
    './images/props/vintage-tabletop-mirrors.jpg',
    'Ornate carved baroque gold vintage mirror for display tables',
    'Unsplash curated photography — replace at public/images/props/vintage-tabletop-mirrors.jpg'
  ),
  'wooden-welcome-easel': asset(
    './images/props/wooden-welcome-easel.jpg',
    'Sunlit natural pine wooden A-frame display easel',
    'Unsplash curated photography — replace at public/images/props/wooden-welcome-easel.jpg'
  ),
  'name-revealing-box': asset(
    './images/props/name-revealing-box.jpg',
    'Call Me Name Revealing Box keepsake studio specimen plate (studio photo pending)',
    'Maple Party specimen plate — replace with client photo at public/images/props/name-revealing-box.jpg'
  ),

  // Curated Looks (Showcase)
  'look-coastal-boho': asset(
    './images/showcase/look-coastal-boho.jpg',
    'Coastal boho sand teepee tent lit at golden hour for 1st birthday shoots',
    'Unsplash curated photography — replace at public/images/showcase/look-coastal-boho.jpg'
  ),
  'look-teddy-milestone': asset(
    './images/showcase/look-teddy-milestone.jpg',
    'Teddy & ONE Milestone Studio keepsake setup specimen plate (setup photo pending)',
    'Maple Party specimen plate — replace with client setup photo at public/images/showcase/look-teddy-milestone.jpg'
  ),
  'look-garden-arch': asset(
    './images/showcase/look-garden-arch.jpg',
    'Evening timber garden canopy illuminated by warm overhead lights',
    'Unsplash curated photography — replace at public/images/showcase/look-garden-arch.jpg'
  ),
  'look-naming-ceremony': asset(
    './images/showcase/look-naming-ceremony.jpg',
    'Kerala Naming Ceremony & Reveal keepsake setup specimen plate (setup photo pending)',
    'Maple Party specimen plate — replace with client setup photo at public/images/showcase/look-naming-ceremony.jpg'
  ),
  'look-welcome-entrance': asset(
    './images/showcase/look-welcome-entrance.jpg',
    'Pastel Welcome & Mirror Entrance keepsake setup specimen plate (setup photo pending)',
    'Maple Party specimen plate — replace with client setup photo at public/images/showcase/look-welcome-entrance.jpg'
  ),
};

export function resolveMediaUrl(key: string): MediaAssetEntry {
  const entry = MEDIA_MANIFEST[key] ?? MEDIA_MANIFEST.hero;
  const normalized = entry.src.replace(/^\.\//, '');
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return {
    ...entry,
    src: `${base}${normalized}`,
  };
}
