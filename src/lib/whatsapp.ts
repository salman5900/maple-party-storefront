import { BRANCH_BY_ID } from '../data/branches';
import type {
  BagPropLine,
  BranchId,
  CustomBoardSpec,
  RentalProp,
  ServicePreference,
} from '../types/domain';

interface QuoteFormatterInput {
  branchId: BranchId;
  servicePreference: ServicePreference;
  eventDate: string;
  eventType: string;
  props: readonly BagPropLine[];
  customBoards: readonly CustomBoardSpec[];
  propMap: ReadonlyMap<string, RentalProp>;
}

const SHAPE_LABELS: Record<CustomBoardSpec['shape'], string> = {
  heart: 'Heart',
  round: 'Round',
  square: 'Square',
};

const THEME_LABELS: Record<CustomBoardSpec['themeColor'], string> = {
  'spun-pink': 'Spun-Sugar Pink',
  'buttercream-gold': 'Buttercream & Gold',
  'peach-floral': 'Peach Floral',
  'lavender-blush': 'Lavender Blush',
};

export function buildQuoteMessage(input: QuoteFormatterInput): string {
  const branch = BRANCH_BY_ID.get(input.branchId);
  const serviceLabel =
    input.servicePreference === 'pickup'
      ? 'Store Pickup at Branch'
      : 'Delivery & Setup Inquiry';

  const lines: string[] = [
    'Hello Maple Party,',
    'I would like to request availability & pricing for the following Quote Request:',
    '',
    `Branch: ${branch?.name ?? 'Kannur Showroom'} (${branch?.landmark ?? ''})`,
  ];

  if (branch && !branch.phoneVerified) {
    lines.push(
      '[Note: Coordinated via Kannur Desk for Taliparamba Branch — please confirm Taliparamba branch desk availability]'
    );
  }

  lines.push(
    `Service Preference: ${serviceLabel}`,
    `Event Type: ${input.eventType.trim() || 'Not specified'}`,
    `Event Date: ${input.eventDate.trim() || 'Flexible / To be confirmed'}`,
    ''
  );

  if (input.props.length > 0) {
    lines.push('Selected Rental Props:');
    for (const line of input.props) {
      const prop = input.propMap.get(line.propId);
      const label = prop ? `[${prop.code}] ${prop.name}` : line.propId;
      const noteSuffix = line.note?.trim() ? ` — Note: ${line.note.trim()}` : '';
      lines.push(`- ${label} (Qty: ${line.quantity})${noteSuffix}`);
    }
    lines.push('');
  }

  if (input.customBoards.length > 0) {
    lines.push('Custom Name Revealing Boards:');
    input.customBoards.forEach((board, idx) => {
      const displayName = board.celebrantName.trim() || 'Name TBD';
      const mlText = board.malayalamText.trim()
        ? `, Malayalam: "${board.malayalamText.trim()}"`
        : '';
      const photo = board.includePhoto ? 'With Photo Print' : 'No Photo';
      const notes = board.notes.trim() ? `, Notes: ${board.notes.trim()}` : '';
      lines.push(
        `- Board #${idx + 1}: ${SHAPE_LABELS[board.shape]} Shape, Name: "${displayName}"${mlText}, Palette: ${THEME_LABELS[board.themeColor]}, ${photo}${notes}`
      );
    });
    lines.push('');
  }

  if (input.props.length === 0 && input.customBoards.length === 0) {
    lines.push('Inquiry: General décor consultation & pricing inquiry.');
    lines.push('');
  }

  lines.push('All items noted as Price on Request. Please confirm availability & pricing. Thank you!');
  return lines.join('\n');
}

export function buildWhatsAppUrl(branchId: BranchId, message: string): string {
  const branch = BRANCH_BY_ID.get(branchId);
  const kannurFallback = BRANCH_BY_ID.get('kannur')?.whatsappDigits ?? '918891910163';
  const digits = branch?.whatsappDigits ?? kannurFallback;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
