import { useContext } from 'react'
import { ThemeContext } from './themeContext'

export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }

  return context
}

/** Safe accessor when ThemeProvider may be absent (e.g. legacy pages). */
export function useThemeOptional() {
  return useContext(ThemeContext)
}
