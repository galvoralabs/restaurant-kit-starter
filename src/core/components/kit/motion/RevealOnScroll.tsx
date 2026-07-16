import { motion, useScroll, useTransform } from 'framer-motion'
import type { ReactNode, RefObject } from 'react'
import { useAnimation } from '../../../hooks/useAnimation'
import { cn } from '../../../utils/cn'
import { easePremium } from '../../../utils/motion'

export interface RevealOnScrollProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  distance?: number
  once?: boolean
}

const directionMap = {
  up: { x: 0, y: 1 },
  down: { x: 0, y: -1 },
  left: { x: 1, y: 0 },
  right: { x: -1, y: 0 },
  none: { x: 0, y: 0 },
}

export function RevealOnScroll({
  children,
  className,
  delay = 0,
  direction = 'up',
  distance,
  once = true,
}: RevealOnScrollProps) {
  const { preset, reducedMotion } = useAnimation()
  const offset = distance ?? preset.revealDistance
  const dir = directionMap[direction]

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        x: dir.x * offset,
        y: dir.y * offset,
      }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: '-60px' }}
      transition={{
        duration: preset.duration,
        delay,
        ease: easePremium,
      }}
    >
      {children}
    </motion.div>
  )
}

export interface StaggerRevealProps {
  children: ReactNode
  className?: string
  stagger?: number
}

export function StaggerReveal({ children, className, stagger }: StaggerRevealProps) {
  const { preset, reducedMotion } = useAnimation()
  const staggerDelay = stagger ?? preset.staggerDelay

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay } },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
  direction = 'up',
}: {
  children: ReactNode
  className?: string
  direction?: RevealOnScrollProps['direction']
}) {
  const { preset, reducedMotion } = useAnimation()
  const dir = directionMap[direction ?? 'up']
  const offset = preset.revealDistance

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: {
          opacity: 0,
          x: dir.x * offset,
          y: dir.y * offset,
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: { duration: preset.duration, ease: easePremium },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export interface ParallaxContainerProps {
  children: ReactNode
  className?: string
  targetRef?: RefObject<HTMLElement | null>
  speed?: number
  direction?: 'vertical' | 'horizontal'
}

export function ParallaxContainer({
  children,
  className,
  targetRef,
  speed = 0.28,
  direction = 'vertical',
}: ParallaxContainerProps) {
  const { preset, reducedMotion } = useAnimation()
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  })

  const range = speed * 100
  const transform = useTransform(scrollYProgress, [0, 1], [`-${range}%`, `${range}%`])

  if (reducedMotion || !preset.parallax) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn('will-change-transform', className)}
      style={direction === 'vertical' ? { y: transform } : { x: transform }}
    >
      {children}
    </motion.div>
  )
}
