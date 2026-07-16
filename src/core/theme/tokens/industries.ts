import type { ColorOverrides, IndustryKit } from '../types'

/**
 * Industry accent overrides — layered on mode palettes.
 * Surfaces and typography stay Kit Core; accent carries industry identity.
 */
export const industryColorOverrides: Record<IndustryKit, ColorOverrides> = {
  core: {},
  restaurant: {
    accent: '#c45c26',
    accentElectric: '#e85d2a',
  },
  dental: {
    accent: '#0ea5e9',
    accentElectric: '#38bdf8',
  },
  salon: {
    accent: '#b8866b',
    accentElectric: '#d4a574',
  },
  gym: {
    accent: '#16a34a',
    accentElectric: '#22c55e',
  },
  electrician: {
    accent: '#ca8a04',
    accentElectric: '#eab308',
  },
}

export function getIndustryOverrides(industry: IndustryKit): ColorOverrides {
  return industryColorOverrides[industry] ?? {}
}
