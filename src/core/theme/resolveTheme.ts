import type { KitThemeConfig, ResolvedTheme, SemanticColors, ThemeFonts } from './types'
import {
  colorsToCssVars,
  fontsToCssVars,
  gradientsToCssVars,
  metaToCssVars,
} from './cssVars'
import { getModePalette } from './tokens/colors'
import { getIndustryOverrides } from './tokens/industries'
import { sharedFonts } from './tokens/shared'

function mergeColors(
  base: SemanticColors,
  ...overrides: Array<Partial<SemanticColors> | undefined>
): SemanticColors {
  return overrides.reduce<SemanticColors>(
    (acc, patch) => (patch ? { ...acc, ...patch } : acc),
    { ...base },
  )
}

function resolveFonts(config: KitThemeConfig): ThemeFonts {
  return {
    display: config.fonts?.display ?? sharedFonts.display,
    body: config.fonts?.body ?? sharedFonts.body,
    url: config.fonts?.url ?? sharedFonts.url,
  }
}

/** Resolves mode + industry + overrides into a full theme with CSS variables. */
export function resolveTheme(config: KitThemeConfig): ResolvedTheme {
  const modePalette = getModePalette(config.mode)
  const industryOverrides = getIndustryOverrides(config.industry)
  const colors = mergeColors(modePalette, industryOverrides, config.colors)
  const fonts = resolveFonts(config)

  const cssVars = {
    ...colorsToCssVars(colors),
    ...fontsToCssVars(fonts),
    ...gradientsToCssVars(colors),
    ...metaToCssVars(config.mode),
  }

  return {
    mode: config.mode,
    industry: config.industry,
    colors,
    fonts,
    cssVars,
  }
}

/** Default Kit Core theme — dark, industry-agnostic. */
export const defaultThemeConfig: KitThemeConfig = {
  mode: 'dark',
  industry: 'core',
}

export function createThemeConfig(
  overrides: Partial<KitThemeConfig> = {},
): KitThemeConfig {
  return {
    ...defaultThemeConfig,
    ...overrides,
    fonts: overrides.fonts
      ? { ...defaultThemeConfig.fonts, ...overrides.fonts }
      : defaultThemeConfig.fonts,
    colors: overrides.colors
      ? { ...defaultThemeConfig.colors, ...overrides.colors }
      : defaultThemeConfig.colors,
  }
}
