import type { ReactNode } from 'react'
import { RevealOnScroll } from "../../core/components/kit"
import { cn } from "../../core/utils/cn"

export interface MenuCardChapterProps {
  id?: string
  children: ReactNode
  chapter?: string
  eyebrow?: string
  title?: string
  subtitle?: string
  className?: string
}

/** A chapter on the linen menu board — ornamental header and section divider. */
export function MenuCardChapter({
  id,
  children,
  chapter,
  eyebrow,
  title,
  subtitle,
  className,
}: MenuCardChapterProps) {
  const titleId = title ? `${id ?? 'chapter'}-title` : undefined

  return (
    <section
      id={id}
      className={cn('menu-card-chapter', className)}
      aria-labelledby={titleId}
    >
      {(chapter || eyebrow || title || subtitle) && (
        <RevealOnScroll className="menu-card-chapter__header">
          {chapter && <p className="menu-card-chapter__chapter">{chapter}</p>}
          {eyebrow && <p className="menu-card-chapter__eyebrow">{eyebrow}</p>}
          {title && (
            <h2 id={titleId} className="menu-card-chapter__title">
              {title}
            </h2>
          )}
          {subtitle && <p className="menu-card-chapter__subtitle">{subtitle}</p>}
          <div className="menu-card-chapter__rule" aria-hidden="true">
            <span className="menu-card-chapter__rule-line" />
            <span className="menu-card-chapter__rule-diamond" />
            <span className="menu-card-chapter__rule-line" />
          </div>
        </RevealOnScroll>
      )}
      {children}
    </section>
  )
}
