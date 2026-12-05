const LEAF_PATH =
  'M16 3.5L18.1 9.2L23.5 7.2L21.1 12.6L26.8 14.3L21.6 17.8L23 21.4L17.3 20.3V28.5H14.7V20.3L9 21.4L10.4 17.8L5.2 14.3L10.9 12.6L8.5 7.2L13.9 9.2L16 3.5Z';

interface MapleMarkProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export function MapleMark({ className = 'w-8 h-8', variant = 'light' }: MapleMarkProps) {
  const isDark = variant === 'dark';

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="16"
        cy="16"
        r="15"
        fill={isDark ? '#1F161A' : '#FFFFFF'}
        stroke="#C59B5F"
        strokeWidth="1.5"
      />
      <path d={LEAF_PATH} fill={isDark ? '#F7EBF0' : '#4A152C'} />
    </svg>
  );
}

export function MapleWaxSeal({ className = 'w-6 h-6' }: MapleMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="16" cy="16" r="14.5" fill="#F0DFE6" stroke="#C59B5F" strokeWidth="1.25" />
      <circle
        cx="16"
        cy="16"
        r="11.5"
        stroke="#C59B5F"
        strokeOpacity="0.65"
        strokeWidth="0.75"
        strokeDasharray="2 2"
      />
      <path d={LEAF_PATH} fill="#4A152C" />
    </svg>
  );
}
