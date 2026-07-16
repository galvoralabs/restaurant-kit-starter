import { useEffect } from 'react'

/** Loads theme fonts from config at runtime. */
export function useThemeFonts(fontUrl?: string) {
  useEffect(() => {
    if (!fontUrl) return

    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = fontUrl
    document.head.appendChild(link)

    return () => {
      document.head.removeChild(link)
    }
  }, [fontUrl])
}
