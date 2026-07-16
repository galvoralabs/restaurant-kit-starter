import { useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { useThemeFonts } from '../hooks/useThemeFonts'
import type { IndustryKit, KitThemeConfig, ThemeMode } from './types'
import { KIT_CSS_VAR_KEYS } from './cssVars'
import { createThemeConfig, resolveTheme } from './resolveTheme'
import { ThemeContext } from './themeContext'
import type { ThemeContextValue } from './types'

export interface ThemeProviderProps {
  config?: KitThemeConfig
  children: ReactNode
}

function applyThemeToDocument(resolved: ReturnType<typeof resolveTheme>) {
  const root = document.documentElement

  root.dataset.kitTheme = resolved.mode
  root.dataset.kitIndustry = resolved.industry
  root.style.colorScheme = resolved.mode

  for (const key of KIT_CSS_VAR_KEYS) {
    const value = resolved.cssVars[key]
    if (value !== undefined) {
      root.style.setProperty(key, value)
    }
  }
}

function clearThemeFromDocument() {
  const root = document.documentElement

  delete root.dataset.kitTheme
  delete root.dataset.kitIndustry
  root.style.colorScheme = ''

  for (const key of KIT_CSS_VAR_KEYS) {
    root.style.removeProperty(key)
  }
}

export function ThemeProvider({ config: initialConfig, children }: ThemeProviderProps) {
  const [config, setConfig] = useState<KitThemeConfig>(
    () => createThemeConfig(initialConfig),
  )

  const resolved = useMemo(() => resolveTheme(config), [config])

  useThemeFonts(resolved.fonts.url)

  useLayoutEffect(() => {
    applyThemeToDocument(resolved)
    return () => clearThemeFromDocument()
  }, [resolved])

  const value = useMemo<ThemeContextValue>(
    () => ({
      config,
      resolved,
      setMode: (mode: ThemeMode) => setConfig((prev) => ({ ...prev, mode })),
      setIndustry: (industry: IndustryKit) =>
        setConfig((prev) => ({ ...prev, industry })),
    }),
    [config, resolved],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
