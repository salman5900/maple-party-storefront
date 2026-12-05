export type PropCategoryId =
  | 'arches-backdrops'
  | 'boho-seating'
  | 'milestone-kids'
  | 'lighting-display'
  | 'mirrors-signage';

export interface PropCategoryMeta {
  id: PropCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export type OccasionTag =
  | '1st Birthday'
  | 'Naming Ceremony'
  | 'Birthday Party'
  | 'Engagement'
  | 'Baby Shower'
  | 'Outdoor Shoot'
  | 'Wedding'
  | 'Corporate';

export interface RentalProp {
  id: string;
  code: string;
  name: string;
  categoryId: PropCategoryId;
  occasions: readonly OccasionTag[];
  shortDescription: string;
  stylingNote: string;
  dimensionsHint?: string;
  imageKey: string;
  featured?: boolean;
  priceInr?: number | null;
  depositInr?: number | null;
}

export type BoardShape = 'heart' | 'round' | 'square';

export type BoardThemeId =
  | 'spun-pink'
  | 'buttercream-gold'
  | 'peach-floral'
  | 'lavender-blush';

export interface CustomBoardSpec {
  id: string;
  shape: BoardShape;
  celebrantName: string;
  malayalamText: string;
  includePhoto: boolean;
  themeColor: BoardThemeId;
  notes: string;
}

export interface CuratedLook {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  occasion: OccasionTag;
  venueVibe: string;
  description: string;
  propIds: readonly string[];
  imageKey: string;
}

export type BranchId = 'kannur' | 'taliparamba';

export type ServicePreference = 'pickup' | 'delivery-setup';

export interface Branch {
  id: BranchId;
  name: string;
  area: string;
  addressLine: string;
  landmark: string;
  phoneDisplay: string;
  whatsappDigits: string | null;
  phoneVerified: boolean;
  verificationNote?: string;
  hoursNote: string;
  mapsUrl?: string | null;
  instagramHandle?: string | null;
}

export interface BagPropLine {
  propId: string;
  quantity: number;
  note?: string;
}
