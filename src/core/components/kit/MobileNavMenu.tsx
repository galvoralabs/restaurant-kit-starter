import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef } from 'react'
import { useAnimation } from '../../hooks/useAnimation'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { cn } from '../../utils/cn'
import { easePremium } from '../../utils/motion'
import type { NavLink } from './Navbar'
import { MagneticButton } from './motion/MagneticButton'

export interface MobileNavMenuProps {
  open: boolean
  onClose: () => void
  links: NavLink[]
  ctaLabel: string
  ctaHref: string
  menuId: string
}

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const panelVariants = {
  hidden: { opacity: 0, y: -12, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: easePremium },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.99,
    transition: { duration: 0.3, ease: easePremium },
  },
}

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.12 },
  },
  exit: {
    transition: { staggerChildren: 0.04, staggerDirection: -1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: easePremium },
  },
  exit: {
    opacity: 0,
    x: 12,
    transition: { duration: 0.2, ease: easePremium },
  },
}

interface MenuButtonProps {
  open: boolean
  onClick: () => void
  controlsId: string
}

export function MenuButton({ open, onClick, controlsId }: MenuButtonProps) {
  const { reducedMotion } = useAnimation()

  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controlsId}
      aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      onClick={onClick}
      className={cn(
        'relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
        'border border-glass-stroke bg-surface-card/60 backdrop-blur-md',
        'text-primary transition-colors hover:bg-surface-variant/60',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-electric',
      )}
    >
      <span className="relative block h-3.5 w-5" aria-hidden="true">
        {[0, 1, 2].map((line) => (
          <motion.span
            key={line}
            className="absolute left-0 block h-[1.5px] w-5 origin-center rounded-full bg-primary"
            initial={false}
            animate={
              reducedMotion
                ? { top: line * 6, rotate: 0, opacity: open && line === 1 ? 0 : 1 }
                : open
                  ? line === 0
                    ? { top: 6, rotate: 45 }
                    : line === 1
                      ? { opacity: 0, top: 6 }
                      : { top: 6, rotate: -45 }
                  : { top: line * 6, rotate: 0, opacity: 1 }
            }
            transition={{ duration: reducedMotion ? 0 : 0.3, ease: easePremium }}
          />
        ))}
      </span>
    </button>
  )
}

interface CloseButtonProps {
  onClick: () => void
  className?: string
}

function CloseButton({ onClick, className }: CloseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close navigation menu"
      className={cn(
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
        'border border-glass-stroke bg-surface-card/60 text-primary backdrop-blur-md',
        'transition-colors hover:bg-surface-variant/60',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-electric',
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
      </svg>
    </button>
  )
}

interface MenuPanelHeaderProps {
  onClose: () => void
  animated?: boolean
}

function MenuPanelHeader({ onClose, animated }: MenuPanelHeaderProps) {
  const header = (
    <div className="mb-4 flex items-center justify-between gap-4">
      <span className="text-label-sm text-on-surface-variant">Menu</span>
      <CloseButton onClick={onClose} />
    </div>
  )

  if (animated) {
    return (
      <motion.div variants={itemVariants} initial="hidden" animate="visible" exit="exit">
        {header}
      </motion.div>
    )
  }

  return header
}

interface MobileNavLinksProps {
  links: NavLink[]
  ctaLabel: string
  ctaHref: string
  onLinkClick: () => void
  animated?: boolean
}

function MobileNavLinks({ links, ctaLabel, ctaHref, onLinkClick, animated }: MobileNavLinksProps) {
  const linkClass = (active?: boolean) =>
    cn(
      'font-display block rounded-xl px-3 py-3.5 text-2xl tracking-tight no-underline transition-colors sm:text-[1.75rem]',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-electric',
      active
        ? 'text-primary'
        : 'text-on-surface-variant hover:bg-surface-card/50 hover:text-primary',
    )

  const ctaBlock = (
    <MagneticButton
      href={ctaHref}
      variant="primary"
      className="w-full justify-center"
      onClick={onLinkClick}
    >
      {ctaLabel}
    </MagneticButton>
  )

  if (animated) {
    return (
      <motion.nav
        aria-label="Mobile primary"
        variants={listVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex flex-col gap-1"
      >
        {links.map((link) => (
          <motion.a
            key={link.href}
            href={link.href}
            aria-current={link.active ? 'page' : undefined}
            onClick={onLinkClick}
            variants={itemVariants}
            className={linkClass(link.active)}
          >
            {link.label}
          </motion.a>
        ))}
        <motion.div
          variants={itemVariants}
          className="mt-5 border-t border-glass-stroke pt-6"
        >
          {ctaBlock}
        </motion.div>
      </motion.nav>
    )
  }

  return (
    <nav aria-label="Mobile primary">
      <ul className="flex flex-col gap-1">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              aria-current={link.active ? 'page' : undefined}
              onClick={onLinkClick}
              className={linkClass(link.active)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-6 border-t border-glass-stroke pt-6">{ctaBlock}</div>
    </nav>
  )
}

export function MobileNavMenu({
  open,
  onClose,
  links,
  ctaLabel,
  ctaHref,
  menuId,
}: MobileNavMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const { reducedMotion } = useAnimation()

  useBodyScrollLock(open)
  useFocusTrap(panelRef, open)

  const handleEscape = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    },
    [onClose],
  )

  useEffect(() => {
    if (!open) return
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [open, handleEscape])

  const handleLinkClick = () => {
    onClose()
  }

  const panelClass =
    'glass-panel absolute inset-x-3 top-[4.25rem] flex max-h-[calc(100svh-5.5rem)] flex-col overflow-hidden rounded-2xl shadow-ambient sm:inset-x-4'

  if (reducedMotion && open) {
    return (
      <div className="fixed inset-0 z-[100] md:hidden">
        <button
          type="button"
          className="absolute inset-0 bg-background/80 backdrop-blur-xl"
          aria-label="Close navigation menu"
          onClick={onClose}
        />
        <div
          ref={panelRef}
          id={menuId}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className={cn(panelClass, 'overflow-y-auto p-6 sm:p-8')}
        >
          <MenuPanelHeader onClose={onClose} />
          <MobileNavLinks
            links={links}
            ctaLabel={ctaLabel}
            ctaHref={ctaHref}
            onLinkClick={handleLinkClick}
          />
        </div>
      </div>
    )
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <motion.button
            type="button"
            className="absolute inset-0 bg-background/75 backdrop-blur-xl"
            aria-label="Close navigation menu"
            onClick={onClose}
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.35, ease: easePremium }}
          />

          <motion.div
            ref={panelRef}
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className={panelClass}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="overflow-y-auto p-6 sm:p-8">
              <MenuPanelHeader onClose={onClose} animated />
              <MobileNavLinks
                links={links}
                ctaLabel={ctaLabel}
                ctaHref={ctaHref}
                onLinkClick={handleLinkClick}
                animated
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
