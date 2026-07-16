import type { ReactNode } from 'react'

/** Renders digit runs in a clean sans tabular style — keeps serif for words. */
export function withNumerals(
  text: string,
  className = 'menu-card-numeral menu-card-numeral--inline',
): ReactNode {
  const parts = text.split(/(\d+)/)

  return parts.map((part, index) =>
    /^\d+$/.test(part) ? (
      <span key={`n-${index}`} className={className}>
        {part}
      </span>
    ) : (
      <span key={`t-${index}`}>{part}</span>
    ),
  )
}
