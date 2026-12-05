import type { Branch, BranchId } from '../types/domain';

export const BRANCHES: readonly Branch[] = [
  {
    id: 'kannur',
    name: 'Kannur Showroom',
    area: 'Kannur',
    addressLine: 'Near GMall, Kannur, Kerala',
    landmark: 'Near GMall',
    phoneDisplay: '8891 910 163',
    whatsappDigits: '918891910163',
    phoneVerified: true,
    hoursNote: 'Call or WhatsApp for current showroom hours',
    mapsUrl: null,
    instagramHandle: null,
  },
  {
    id: 'taliparamba',
    name: 'Taliparamba Showroom',
    area: 'Taliparamba',
    addressLine: 'Chinmaya Road, Manna, Taliparamba, Kerala',
    landmark: 'Chinmaya Road, Manna',
    phoneDisplay: '99961 948 521',
    whatsappDigits: null,
    phoneVerified: false,
    verificationNote:
      'Printed as 11 digits in the source catalog — please confirm the 10-digit WhatsApp number before live launch; inquiries can be coordinated via our Kannur desk.',
    hoursNote: 'Call or WhatsApp for current showroom hours',
    mapsUrl: null,
    instagramHandle: null,
  },
] as const;

export const BRANCH_BY_ID: ReadonlyMap<BranchId, Branch> = new Map(
  BRANCHES.map((branch) => [branch.id, branch])
);
