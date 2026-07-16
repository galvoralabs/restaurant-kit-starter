import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'
import { Container } from './Container'
import { RevealOnScroll } from './motion/RevealOnScroll'

export interface SectionProps {
  id?: string
  children: ReactNode
  className?: string
  containerClassName?: string
  variant?: 'default' | 'lowest' | 'low' | 'elevated'
  title?: string
  subtitle?: string
  eyebrow?: string
  bleed?: boolean
}

const variantClasses = {
  default: 'bg-background',
  lowest: 'bg-surface-container-lowest',
  low: 'bg-surface-container-low',
  elevated: 'bg-surface-container',
}

export function Section({
  id,
  children,
  className,
  containerClassName,
  variant = 'default',
  title,
  subtitle,
  eyebrow,
  bleed = false,
}: SectionProps) {
  const titleId = title ? `${id ?? 'section'}-title` : undefined

  return (
    <section
      id={id}
      className={cn(
        'relative py-section-y lg:py-section-y-lg',
        variantClasses[variant],
        className,
      )}
      aria-labelledby={titleId}
    >
      <Container className={cn(bleed ? 'max-w-[var(--spacing-container-max)]' : undefined, containerClassName)}>
        {(eyebrow || title || subtitle) && (
          <RevealOnScroll className="mb-10 md:mb-14 lg:mb-16">
            {eyebrow && (
              <p className="text-label-sm mb-3 flex items-center gap-2.5 md:mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-electric" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 id={titleId} className="text-headline-lg mb-3 max-w-3xl text-balance text-primary md:mb-4">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-body-lg max-w-2xl text-pretty text-on-surface-variant/90">{subtitle}</p>
            )}
          </RevealOnScroll>
        )}
        {children}
      </Container>
    </section>
  )
}
