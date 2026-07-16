import type { ThemeMode } from '../../types'
import { darkColors } from './dark'
import { lightColors } from './light'

export { darkColors, lightColors }

export function getModePalette(mode: ThemeMode) {
  return mode === 'light' ? lightColors : darkColors
}
