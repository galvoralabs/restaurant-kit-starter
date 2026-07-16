/**
 * Design tokens — re-exports from the theme engine.
 * Color values are resolved at runtime via ThemeProvider; static references use dark defaults.
 */

import {
  darkColors,
  sharedFonts,
  sharedMotion,
  sharedRadius,
  sharedSpacing,
} from '../theme'

export {
  darkColors as colors,
  darkColors,
  lightColors,
  getModePalette,
  industryColorOverrides,
  sharedFonts as fonts,
  sharedMotion as motion,
  sharedRadius as radius,
  sharedSpacing as spacing,
} from '../theme'

export const typography = {
  display: {
    xl: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontSize: '84px',
      fontWeight: 700,
      lineHeight: '92px',
      letterSpacing: '-0.02em',
    },
    xlMobile: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontSize: '48px',
      fontWeight: 700,
      lineHeight: '56px',
      letterSpacing: '-0.01em',
    },
  },
  headline: {
    lg: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontSize: '48px',
      fontWeight: 600,
      lineHeight: '56px',
    },
    lgMobile: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontSize: '32px',
      fontWeight: 600,
      lineHeight: '40px',
    },
    md: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontSize: '32px',
      fontWeight: 500,
      lineHeight: '40px',
    },
    sm: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontSize: '24px',
      fontWeight: 500,
      lineHeight: '32px',
    },
  },
  body: {
    lg: {
      fontFamily: "'Geist', system-ui, sans-serif",
      fontSize: '18px',
      fontWeight: 400,
      lineHeight: '28px',
    },
    md: {
      fontFamily: "'Geist', system-ui, sans-serif",
      fontSize: '16px',
      fontWeight: 400,
      lineHeight: '24px',
    },
  },
  label: {
    sm: {
      fontFamily: "'Geist', system-ui, sans-serif",
      fontSize: '12px',
      fontWeight: 600,
      lineHeight: '16px',
      letterSpacing: '0.05em',
    },
  },
  mono: {
    ui: {
      fontFamily: "'Geist', system-ui, sans-serif",
      fontSize: '14px',
      fontWeight: 500,
      lineHeight: '20px',
      letterSpacing: '-0.01em',
    },
  },
} as const

export const shadows = {
  ambient: 'var(--shadow-ambient)',
  ambientSm: 'var(--shadow-ambient-sm)',
  ambientLg: 'var(--shadow-ambient-lg)',
  glow: 'var(--shadow-glow)',
  insetTop: 'var(--shadow-inset-top)',
} as const

export const gradients = {
  heroAmbient: 'var(--kit-gradient-hero-ambient)',
  cardFade: 'var(--kit-gradient-card-fade)',
  ctaGlow: 'var(--kit-gradient-cta-glow)',
} as const

export const tokens = {
  colors: darkColors,
  typography,
  shadows,
  gradients,
  radius: sharedRadius,
  spacing: sharedSpacing,
  motion: sharedMotion,
  fonts: sharedFonts,
} as const

export type DesignTokens = typeof tokens
