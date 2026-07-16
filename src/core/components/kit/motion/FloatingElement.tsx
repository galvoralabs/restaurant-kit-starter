import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useAnimation } from '../../../hooks/useAnimation'
import { cn } from '../../../utils/cn'
import { easePremium } from '../../../utils/motion'

export interface FloatingElementProps {
  children: ReactNode
  className?: string
  amplitude?: number
  duration?: number
  delay?: number
}

export function FloatingElement({
  children,
  className,
  amplitude = 10,
  duration = 5,
  delay = 0,
}: FloatingElementProps) {
  const { preset, reducedMotion } = useAnimation()

  if (reducedMotion || !preset.float) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn('will-change-transform', className)}
      animate={{ y: [-amplitude, amplitude, -amplitude] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: easePremium,
      }}
    >
      {children}
    </motion.div>
  )
}
