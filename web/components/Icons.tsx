import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const FishIcon = (p: P) => (
  <svg {...base} strokeWidth={1.4} {...p}>
    <path d="M16.7 8.5c1.6 1 2.8 2.3 3.3 3.5-.5 1.2-1.7 2.5-3.3 3.5-1.7 1.1-3.7 1.7-5.7 1.7-3.6 0-6.6-2-8-5.2 1.4-3.2 4.4-5.2 8-5.2 2 0 4 .6 5.7 1.7Z" />
    <path d="m20 12 2.5-2.2v4.4L20 12Z" />
    <circle cx="8" cy="11" r=".8" fill="currentColor" />
  </svg>
);
export const WaveIcon = (p: P) => (
  <svg {...base} strokeWidth={1.4} {...p}>
    <path d="M2 8c2.2 0 2.2 2 4.4 2S8.6 8 10.8 8 13 10 15.2 10 17.4 8 19.6 8 21.8 10 24 10" />
    <path d="M2 14c2.2 0 2.2 2 4.4 2s2.2-2 4.4-2 2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2" />
  </svg>
);
export const PinIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
export const PhoneIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);
export const MailIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 6 10-6" />
  </svg>
);
export const ClockIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const SearchIcon = (p: P) => (
  <svg {...base} strokeWidth={1.6} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base} strokeWidth={1.6} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base} strokeWidth={1.6} {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);
export const LeafIcon = (p: P) => (
  <svg {...base} strokeWidth={1.4} {...p}>
    <path d="M4 20c0-8 6-14 16-15 0 10-5 15-12 15H4Z" />
    <path d="M9 15c2-3 5-5 8-6" />
  </svg>
);
export const StarIcon = (p: P) => (
  <svg {...base} strokeWidth={1.4} {...p}>
    <path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6L12 16.8 6.7 19.6l1.1-6L3.4 9.4l6-.8L12 3Z" />
  </svg>
);
export const ChefIcon = (p: P) => (
  <svg {...base} strokeWidth={1.4} {...p}>
    <path d="M7 21h10v-6H7v6Z" />
    <path d="M8 15a5 5 0 0 1-1-9.9 4 4 0 0 1 7.6-1.3A4.5 4.5 0 1 1 16 15" />
  </svg>
);
export const CupIcon = (p: P) => (
  <svg {...base} strokeWidth={1.4} {...p}>
    <path d="M5 4h12v6a6 6 0 0 1-12 0V4Z" />
    <path d="M17 6h2a2.5 2.5 0 0 1 0 5h-2" />
    <path d="M3 21h16" />
  </svg>
);
export const BowlIcon = (p: P) => (
  <svg {...base} strokeWidth={1.4} {...p}>
    <path d="M3 11h18a9 9 0 0 1-18 0Z" />
    <path d="M12 7c0-1.5-1-2 0-4" />
  </svg>
);
export const CakeIcon = (p: P) => (
  <svg {...base} strokeWidth={1.4} {...p}>
    <path d="M4 20h16v-6a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v6Z" />
    <path d="M12 8V5" />
    <path d="M4 16c2 0 2-1.5 4-1.5S10 16 12 16s2-1.5 4-1.5S18 16 20 16" />
  </svg>
);
export const FacebookIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M14 8h3V4.5h-3A4.5 4.5 0 0 0 9.5 9v2H7v3.5h2.5V21H13v-6.5h3l.5-3.5H13V9c0-.6.4-1 1-1Z" />
  </svg>
);
export const InstagramIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
  </svg>
);
export const InfoIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5" />
    <circle cx="12" cy="8" r=".8" fill="currentColor" />
  </svg>
);

/** Icons the admin can pick from for the "why us" blocks. */
export const FEATURE_ICONS: Record<string, (p: P) => React.JSX.Element> = {
  fish: FishIcon,
  wave: WaveIcon,
  chef: ChefIcon,
  star: StarIcon,
  leaf: LeafIcon,
  bowl: BowlIcon,
  cup: CupIcon,
  cake: CakeIcon,
  clock: ClockIcon,
  pin: PinIcon,
};

export const CATEGORY_ICONS: Record<string, (p: P) => React.JSX.Element> = {
  fish: FishIcon,
  seafood: WaveIcon,
  salads: LeafIcon,
  soups: BowlIcon,
  mains: ChefIcon,
  sides: LeafIcon,
  desserts: CakeIcon,
  drinks: CupIcon,
};
