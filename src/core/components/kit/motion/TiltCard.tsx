import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useAnimation } from '../../../hooks/useAnimation'
import { useTilt } from '../../../hooks/useTilt'
import { cn } from '../../../utils/cn'
import { easePremium } from '../../../utils/motion'

export interface TiltCardProps {
  children: ReactNode
  className?: string
  depth?: number
  glowOnHover?: boolean
}

export function TiltCard({
  children,
  className,
  depth = 10,
  glowOnHover = false,
}: TiltCardProps) {
  const { reducedMotion } = useAnimation()
  const { ref, rotateX, rotateY, onMouseMove, onMouseLeave, enabled } = useTilt(depth)

  if (reducedMotion || !enabled) {
    return (
      <div className={cn('kit-media-surface', className)}>{children}</div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className={cn('perspective-container kit-media-surface', className)}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileHover={{
        boxShadow: glowOnHover ? 'var(--kit-shadow-glow-hover)' : 'var(--shadow-ambient)',
        transition: { duration: 0.5, ease: easePremium },
      }}
    >
      {children}
    </motion.div>
  )
}
