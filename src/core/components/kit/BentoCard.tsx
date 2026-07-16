import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

export type BentoSurface = 'glass' | 'media'

export interface BentoCardProps {
  children: ReactNode
  className?: string
  colSpan?: 1 | 2
  rowSpan?: 1 | 2
  padding?: 'default' | 'none' | 'lg'
  glow?: boolean
  surface?: BentoSurface
  as?: 'div' | 'article'
}

const paddingClasses = {
  default: 'p-6 md:p-8',
  none: 'p-0',
  lg: 'p-8 md:p-10 lg:p-12',
}

export function BentoCard({
  children,
  className,
  colSpan = 1,
  rowSpan = 1,
  padding = 'default',
  glow = false,
  surface = 'glass',
  as: Tag = 'div',
}: BentoCardProps) {
  const isMedia = surface === 'media'

  return (
    <Tag
      className={cn(
        'group relative flex h-full min-h-[280px] flex-col',
        isMedia
          ? 'kit-media-surface'
          : cn(
              'glass-panel rounded-2xl',
              'transition-[background-color] duration-500 hover:bg-surface-card/90',
            ),
        !isMedia && paddingClasses[padding],
        isMedia && padding === 'none' && 'p-0',
        isMedia && padding !== 'none' && paddingClasses[padding],
        colSpan === 2 && 'md:col-span-2',
        rowSpan === 2 && 'lg:row-span-2 lg:min-h-[576px]',
        className,
      )}
    >
      {glow && (
        <div
          className="pointer-events-none absolute -bottom-20 -right-20 z-0 h-72 w-72 rounded-full bg-accent-electric opacity-[0.07] blur-[60px] transition-opacity duration-500 group-hover:opacity-[0.14]"
          aria-hidden="true"
        />
      )}
      {isMedia ? (
        children
      ) : (
        <div className="relative z-10 flex h-full flex-col">{children}</div>
      )}
    </Tag>
  )
}

export interface BentoGridProps {
  children: ReactNode
  className?: string
  minRowHeight?: string
}

export function BentoGrid({
  children,
  className,
  minRowHeight = '280px',
}: BentoGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 items-stretch gap-bento-gap md:grid-cols-2 lg:grid-cols-3',
        className,
      )}
      style={{ gridAutoRows: `minmax(${minRowHeight}, auto)` }}
    >
      {children}
    </div>
  )
}
