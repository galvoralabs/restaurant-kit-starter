import { cn } from '../../utils/cn'

const icons = {
  tokens: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  components: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  motion: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M4 12h16M12 4v16" strokeLinecap="round" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  ),
  inherit: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M7 7h10v10H7z" strokeLinejoin="round" />
      <path d="M3 3h6v6H3zM15 15h6v6h-6z" strokeLinejoin="round" />
    </svg>
  ),
  reveal: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  parallax: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M8 3v18M16 3v18M3 8h18M3 16h18" strokeLinecap="round" />
    </svg>
  ),
  tilt: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M3 17l9-12 9 12H3z" strokeLinejoin="round" />
    </svg>
  ),
  magnetic: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" strokeLinecap="round" />
    </svg>
  ),
} as const

export type KitIconName = keyof typeof icons

export interface KitIconProps {
  name: KitIconName
  className?: string
}

export function KitIcon({ name, className }: KitIconProps) {
  return (
    <span className={cn('inline-flex text-primary', className)} aria-hidden="true">
      {icons[name]}
    </span>
  )
}

export interface IconBadgeProps {
  name: KitIconName
  className?: string
}

export function IconBadge({ name, className }: IconBadgeProps) {
  return (
    <div
      className={cn(
        'flex h-11 w-11 shrink-0 items-center justify-center rounded-full',
        'border border-glass-stroke bg-surface-card/80 text-primary',
        'shadow-[inset_0_1px_0_var(--color-glass-stroke-bright)]',
        className,
      )}
    >
      <KitIcon name={name} />
    </div>
  )
}
