import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useAnimation } from '../../../hooks/useAnimation'
import { useMagnetic } from '../../../hooks/useMagnetic'
import { cn } from '../../../utils/cn'
import { easePremium } from '../../../utils/motion'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-on-primary hover:bg-primary-container border-transparent shadow-ambient-sm',
  secondary:
    'bg-surface-card/60 text-primary hover:bg-surface-variant/80 border-glass-stroke backdrop-blur-md',
  ghost:
    'bg-transparent text-on-surface-variant hover:text-primary border-transparent',
}

const baseClasses =
  'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border px-6 py-3.5 text-mono-ui font-semibold no-underline transition-[background-color,box-shadow,color] duration-300 sm:px-8 sm:py-4'

export interface MagneticButtonProps {
  href?: string
  variant?: ButtonVariant
  className?: string
  children: ReactNode
  onClick?: () => void
  strength?: number
}

export function MagneticButton({
  href,
  variant = 'primary',
  className,
  children,
  onClick,
  strength = 0.28,
}: MagneticButtonProps) {
  const { reducedMotion } = useAnimation()
  const { ref, x, y, onMouseMove, onMouseLeave } = useMagnetic(strength)
  const classes = cn(baseClasses, variantClasses[variant], className)

  const motionProps = reducedMotion
    ? {}
    : {
        style: { x, y },
        whileHover: { scale: 1.03 },
        whileTap: { scale: 0.97 },
        transition: { duration: 0.25, ease: easePremium },
      }

  const inner = (
    <motion.span
      ref={ref}
      className={classes}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      {...motionProps}
    >
      {children}
    </motion.span>
  )

  if (href) {
    return (
      <a href={href} className="inline-block no-underline">
        {inner}
      </a>
    )
  }

  return inner
}
