import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useAnimation } from '../../hooks/useAnimation'
import { cn } from '../../utils/cn'
import { easePremium } from '../../utils/motion'
import { FloatingElement } from './motion/FloatingElement'
import { TiltCard } from './motion/TiltCard'

export interface ProjectCardProps {
  title: string
  category: string
  image: string
  description?: string
  className?: string
  featured?: boolean
  stats?: Array<{ value: string; label: string }>
}

export function ProjectCard({
  title,
  category,
  image,
  description,
  className,
  featured = false,
  stats,
}: ProjectCardProps) {
  const { reducedMotion } = useAnimation()

  const card = (
    <article
      className={cn(
        'group relative h-full min-h-[380px]',
        !featured && 'kit-media-surface',
        className,
      )}
    >
      <motion.img
        src={image}
        alt={title}
        className="kit-media-surface__media"
        whileHover={reducedMotion ? undefined : { scale: 1.04 }}
        transition={{ duration: 0.7, ease: easePremium }}
      />

      <div className="kit-media-surface__scrim" aria-hidden="true" />

      <div className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-8">
        <p className="text-label-sm">{category}</p>
        <h3 className="text-headline-md mt-2 text-primary">{title}</h3>
        {description && (
          <p className="text-body-md mt-2.5 line-clamp-2 text-on-surface-variant/90">
            {description}
          </p>
        )}
      </div>

      {stats?.map((stat, i) => (
        <FloatingElement
          key={stat.label}
          className={cn(
            'absolute z-10',
            i === 0 ? 'bottom-6 left-6' : 'top-6 right-6 text-right',
          )}
          amplitude={5}
          duration={4 + i}
          delay={i * 0.5}
        >
          <div className="glass-panel-subtle rounded-xl px-5 py-4">
            <span className="text-headline-sm text-primary">{stat.value}</span>
            <span className="text-mono-ui mt-0.5 block text-[11px] uppercase tracking-wider text-on-surface-variant">
              {stat.label}
            </span>
          </div>
        </FloatingElement>
      ))}
    </article>
  )

  if (featured) {
    return (
      <TiltCard className="kit-media-surface h-full" depth={7} glowOnHover>
        {card}
      </TiltCard>
    )
  }

  return card
}

export interface FeatureCardProps {
  title: string
  description: string
  icon?: ReactNode
  className?: string
}

export function FeatureCard({ title, description, icon, className }: FeatureCardProps) {
  return (
    <article
      className={cn(
        'glass-panel flex h-full flex-col rounded-2xl p-6 md:p-8',
        'transition-[background-color,box-shadow] duration-500 hover:bg-surface-card/90',
        className,
      )}
    >
      {icon && <div className="mb-5 md:mb-6">{icon}</div>}
      <h3 className="text-headline-md mb-2 text-primary">{title}</h3>
      <p className="text-body-md flex-1 text-balance text-on-surface-variant/90">
        {description}
      </p>
    </article>
  )
}
