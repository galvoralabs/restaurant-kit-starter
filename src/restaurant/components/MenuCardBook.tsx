import { forwardRef, type ReactNode } from 'react'
import { cn } from "../../core/utils/cn"
import './menu-card.css'

export interface MenuCardBookProps {
  children: ReactNode
  className?: string
}

/** Linen menu board — flat printed menu on the table surface (center column). */
export const MenuCardBook = forwardRef<HTMLDivElement, MenuCardBookProps>(function MenuCardBook(
  { children, className },
  ref,
) {
  return (
    <div ref={ref} className={cn('menu-linen', className)}>
      <div className="menu-linen__surface" role="document" aria-label="Restaurant menu">
        <div className="menu-linen__content">{children}</div>
      </div>
    </div>
  )
})

export interface MenuCardCoverProps {
  children: ReactNode
  ornament?: string
}

/** Cover spread — hero content with ornamental header rule. */
export function MenuCardCover({ children, ornament }: MenuCardCoverProps) {
  return (
    <div className="menu-card-cover">
      {ornament ? (
        <div className="menu-card-cover__ornament" aria-hidden="true">
          <span className="menu-card-cover__ornament-line" />
          <span className="menu-card-cover__ornament-glyph">{ornament}</span>
          <span className="menu-card-cover__ornament-line" />
        </div>
      ) : null}
      {children}
    </div>
  )
}
