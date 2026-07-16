import type { SemanticColors, ThemeFonts, ThemeMode } from './types'

/** Maps semantic token keys to --kit-* CSS custom property names. */
const COLOR_VAR_MAP: Record<keyof SemanticColors, string> = {
  background: '--kit-color-background',
  surface: '--kit-color-surface',
  surfaceDim: '--kit-color-surface-dim',
  surfaceBright: '--kit-color-surface-bright',
  surfaceContainerLowest: '--kit-color-surface-container-lowest',
  surfaceContainerLow: '--kit-color-surface-container-low',
  surfaceContainer: '--kit-color-surface-container',
  surfaceContainerHigh: '--kit-color-surface-container-high',
  surfaceContainerHighest: '--kit-color-surface-container-highest',
  surfaceCard: '--kit-color-surface-card',
  surfaceVariant: '--kit-color-surface-variant',
  onSurface: '--kit-color-on-surface',
  onSurfaceVariant: '--kit-color-on-surface-variant',
  onBackground: '--kit-color-on-background',
  primary: '--kit-color-primary',
  onPrimary: '--kit-color-on-primary',
  primaryContainer: '--kit-color-primary-container',
  onPrimaryContainer: '--kit-color-on-primary-container',
  secondary: '--kit-color-secondary',
  onSecondary: '--kit-color-on-secondary',
  secondaryContainer: '--kit-color-secondary-container',
  tertiary: '--kit-color-tertiary',
  outline: '--kit-color-outline',
  outlineVariant: '--kit-color-outline-variant',
  accent: '--kit-color-accent',
  accentElectric: '--kit-color-accent-electric',
  glassStroke: '--kit-color-glass-stroke',
  glassStrokeBright: '--kit-color-glass-stroke-bright',
  glassFill: '--kit-color-glass-fill',
  canvas: '--kit-color-canvas',
}

export function colorsToCssVars(colors: SemanticColors): Record<string, string> {
  const vars: Record<string, string> = {}

  for (const [key, cssVar] of Object.entries(COLOR_VAR_MAP)) {
    vars[cssVar] = colors[key as keyof SemanticColors]
  }

  return vars
}

export function fontsToCssVars(fonts: ThemeFonts): Record<string, string> {
  return {
    '--kit-font-display': fonts.display,
    '--kit-font-body': fonts.body,
  }
}

export function gradientsToCssVars(colors: SemanticColors): Record<string, string> {
  const accent = colors.accentElectric

  return {
    '--kit-gradient-hero-ambient': `radial-gradient(ellipse 50% 40% at 25% 25%, color-mix(in srgb, ${accent} 20%, transparent), transparent 70%)`,
    '--kit-gradient-cta-glow': `radial-gradient(ellipse 80% 60% at 50% 100%, color-mix(in srgb, ${accent} 8%, transparent), transparent 70%)`,
    '--kit-gradient-card-fade': `linear-gradient(to top, ${colors.background} 0%, transparent 100%)`,
    '--kit-shadow-glow': `0 0 48px color-mix(in srgb, ${accent} 12%, transparent)`,
    '--kit-shadow-glow-hover': `0 0 64px color-mix(in srgb, ${accent} 14%, transparent), 0 24px 48px rgba(0, 0, 0, 0.32)`,
  }
}

export function metaToCssVars(mode: ThemeMode): Record<string, string> {
  return {
    '--kit-theme-mode': mode,
  }
}

export const KIT_CSS_VAR_KEYS = [
  ...Object.values(COLOR_VAR_MAP),
  '--kit-font-display',
  '--kit-font-body',
  '--kit-gradient-hero-ambient',
  '--kit-gradient-cta-glow',
  '--kit-gradient-card-fade',
  '--kit-shadow-glow',
  '--kit-shadow-glow-hover',
  '--kit-theme-mode',
] as const
