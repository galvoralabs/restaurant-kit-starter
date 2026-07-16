/**
 * Mode-independent design tokens — shared across all themes and industry kits.
 * Referenced by CSS @theme and available to JS consumers.
 */

export const sharedFonts = {
  display: "'Playfair Display', Georgia, serif",
  body: "'Geist', system-ui, sans-serif",
  url: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Playfair+Display:wght@500;600;700&display=swap',
} as const

export const sharedRadius = {
  sm: '0.25rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.5rem',
  '2xl': '2rem',
  full: '9999px',
} as const

export const sharedSpacing = {
  unit: 4,
  containerMax: 1440,
  gutter: 24,
  marginDesktop: 64,
  marginTablet: 32,
  marginMobile: 20,
  bentoGap: 16,
  sectionY: 96,
  sectionYLg: 140,
  cardPadding: 32,
  cardPaddingLg: 48,
} as const

export const sharedMotion = {
  duration: {
    instant: 0.15,
    fast: 0.25,
    normal: 0.5,
    slow: 0.65,
    slower: 0.8,
  },
  ease: {
    out: [0.22, 1, 0.36, 1] as const,
    premium: [0.2, 0.8, 0.2, 1] as const,
  },
  distance: {
    reveal: 32,
    revealSm: 16,
    parallax: 28,
    float: 12,
  },
} as const
