import type { KitThemeConfig } from './types'
import { createThemeConfig } from './resolveTheme'

/** Preset theme configurations for Kit Core and future industry kits. */
export const themePresets = {
  coreDark: createThemeConfig({ mode: 'dark', industry: 'core' }),
  coreLight: createThemeConfig({ mode: 'light', industry: 'core' }),

  restaurantDark: createThemeConfig({ mode: 'dark', industry: 'restaurant' }),
  restaurantLight: createThemeConfig({ mode: 'light', industry: 'restaurant' }),

  dentalDark: createThemeConfig({ mode: 'dark', industry: 'dental' }),
  dentalLight: createThemeConfig({ mode: 'light', industry: 'dental' }),

  salonDark: createThemeConfig({ mode: 'dark', industry: 'salon' }),
  salonLight: createThemeConfig({ mode: 'light', industry: 'salon' }),

  gymDark: createThemeConfig({ mode: 'dark', industry: 'gym' }),
  gymLight: createThemeConfig({ mode: 'light', industry: 'gym' }),

  electricianDark: createThemeConfig({ mode: 'dark', industry: 'electrician' }),
  electricianLight: createThemeConfig({ mode: 'light', industry: 'electrician' }),
} as const satisfies Record<string, KitThemeConfig>

export type ThemePresetName = keyof typeof themePresets

export function getThemePreset(name: ThemePresetName): KitThemeConfig {
  return themePresets[name]
}
