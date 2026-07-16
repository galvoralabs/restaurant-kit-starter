import type { CSSProperties } from 'react'
import type { LegacyTheme } from '../types'
import { resolveTheme, type KitThemeConfig } from '../theme'

/** Maps legacy business config theme to Kit theme engine CSS variables. */
export function legacyThemeToCssVars(theme: LegacyTheme): CSSProperties {
  const resolved = resolveTheme({
    mode: 'dark',
    industry: 'core',
    colors: {
      primary: theme.primaryColor,
      secondary: theme.secondaryColor,
      accent: theme.accentColor,
      accentElectric: theme.accentColor,
      background: theme.backgroundColor,
      onSurface: theme.textColor,
      onBackground: theme.textColor,
    },
    fonts: {
      display: theme.headingFont,
      body: theme.bodyFont,
      url: theme.fontUrl,
    },
  })

  return resolved.cssVars as CSSProperties
}

/** @deprecated Use legacyThemeToCssVars */
export const themeToCssVars = legacyThemeToCssVars

export function headingFontStyle(theme?: LegacyTheme): CSSProperties | undefined {
  return theme ? { fontFamily: theme.headingFont } : undefined
}

/** Converts a KitThemeConfig to inline styles for non-provider contexts. */
export function kitThemeToCssVars(config: KitThemeConfig): CSSProperties {
  return resolveTheme(config).cssVars as CSSProperties
}
