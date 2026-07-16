import { motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { useAnimation } from '../../hooks/useAnimation'
import { cn } from '../../utils/cn'
import { easePremium } from '../../utils/motion'
import { MobileNavMenu, MenuButton } from './MobileNavMenu'
import { MagneticButton } from './motion/MagneticButton'

export interface NavLink {
  label: string
  href: string
  active?: boolean
}

export interface NavbarProps {
  brand: string
  links?: NavLink[]
  ctaLabel?: string
  ctaHref?: string
  className?: string
}

const defaultLinks: NavLink[] = [
  { label: 'Framework', href: '#framework', active: true },
  { label: 'Components', href: '#components' },
  { label: 'Motion', href: '#motion' },
  { label: 'Tokens', href: '#tokens' },
]

export function Navbar({
  brand,
  links = defaultLinks,
  ctaLabel = 'Get Started',
  ctaHref = '#cta',
  className,
}: NavbarProps) {
  const { reducedMotion } = useAnimation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const nav = (
    <div
      className={cn(
        'glass-panel flex max-w-fit items-center gap-5 rounded-full px-5 py-2.5 sm:gap-7 sm:px-6 sm:py-3',
        'shadow-ambient-sm',
        className,
      )}
    >
      <a
        href="#"
        className="font-display truncate text-lg font-semibold tracking-tight text-primary no-underline sm:text-xl"
      >
        {brand}
      </a>

      <nav className="hidden items-center gap-5 md:flex md:gap-6" aria-label="Primary">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            aria-current={link.active ? 'page' : undefined}
            className={cn(
              'text-mono-ui no-underline transition-colors duration-300',
              link.active
                ? 'font-semibold text-primary'
                : 'font-medium text-on-surface-variant hover:text-primary',
            )}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <MagneticButton href={ctaHref} variant="primary" className="px-4 py-2 text-xs sm:text-sm">
        {ctaLabel}
      </MagneticButton>
    </div>
  )

  if (reducedMotion) {
    return (
      <header className="fixed inset-x-0 top-0 z-50 hidden justify-center pt-6 md:flex">
        {nav}
      </header>
    )
  }

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 hidden justify-center pt-6 md:flex"
      initial={{ y: -32, opacity: 0 }}
      animate={visible ? { y: 0, opacity: 1 } : { y: -32, opacity: 0 }}
      transition={{ duration: 0.7, ease: easePremium }}
    >
      {nav}
    </motion.header>
  )
}

export interface MobileNavbarProps extends NavbarProps {
  onMenuToggle?: () => void
}

export function MobileNavbarBar({
  brand,
  links = defaultLinks,
  ctaLabel = 'Start Building',
  ctaHref = '#cta',
}: NavbarProps) {
  const menuId = 'kit-mobile-nav-menu'
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-glass-stroke bg-background/80 backdrop-blur-xl md:hidden">
        <div className="flex items-center justify-between gap-4 px-margin-mobile py-3">
          <a
            href="#"
            className="font-display truncate text-lg font-semibold tracking-tight text-primary no-underline"
          >
            {brand}
          </a>
          <MenuButton open={menuOpen} onClick={toggleMenu} controlsId={menuId} />
        </div>
      </header>

      <MobileNavMenu
        open={menuOpen}
        onClose={closeMenu}
        links={links}
        ctaLabel={ctaLabel}
        ctaHref={ctaHref}
        menuId={menuId}
      />
    </>
  )
}
