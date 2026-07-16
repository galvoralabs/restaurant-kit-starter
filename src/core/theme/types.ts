/** Theme engine types — Kit Core semantic token system. */

export type ThemeMode = 'dark' | 'light'

export type IndustryKit =
  | 'core'
  | 'restaurant'
  | 'dental'
  | 'salon'
  | 'gym'
  | 'electrician'

/** Semantic color tokens consumed by components via CSS variables. */
export interface SemanticColors {
  background: string
  surface: string
  surfaceDim: string
  surfaceBright: string
  surfaceContainerLowest: string
  surfaceContainerLow: string
  surfaceContainer: string
  surfaceContainerHigh: string
  surfaceContainerHighest: string
  surfaceCard: string
  surfaceVariant: string
  onSurface: string
  onSurfaceVariant: string
  onBackground: string
  primary: string
  onPrimary: string
  primaryContainer: string
  onPrimaryContainer: string
  secondary: string
  onSecondary: string
  secondaryContainer: string
  tertiary: string
  outline: string
  outlineVariant: string
  accent: string
  accentElectric: string
  glassStroke: string
  glassStrokeBright: string
  glassFill: string
  canvas: string
}

export interface ThemeFonts {
  display: string
  body: string
  url: string
}

/** Partial overrides — industry kits and per-site config merge on top of mode palette. */
export type ColorOverrides = Partial<SemanticColors>

export interface KitThemeConfig {
  mode: ThemeMode
  industry: IndustryKit
  fonts?: Partial<ThemeFonts>
  colors?: ColorOverrides
}

export interface ResolvedTheme {
  mode: ThemeMode
  industry: IndustryKit
  colors: SemanticColors
  fonts: ThemeFonts
  cssVars: Record<string, string>
}

export interface ThemeContextValue {
  config: KitThemeConfig
  resolved: ResolvedTheme
  setMode: (mode: ThemeMode) => void
  setIndustry: (industry: IndustryKit) => void
}
