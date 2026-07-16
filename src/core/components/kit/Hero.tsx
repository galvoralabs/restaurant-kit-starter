import { useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import { easePremium } from '../../utils/motion'
import { useAnimation } from '../../hooks/useAnimation'
import { Container } from './Container'
import { MagneticButton } from './motion/MagneticButton'
import { RevealOnScroll, StaggerItem, StaggerReveal } from './motion/RevealOnScroll'
import { TiltCard } from './motion/TiltCard'

export interface HeroAction {
  label: string
  href: string
  variant?: 'primary' | 'secondary'
}

export interface HeroProps {
  eyebrow?: string
  title: string
  titleAccent?: string
  description: string
  actions?: HeroAction[]
  visual?: {
    image: string
    alt: string
    stats?: Array<{ value: string; label: string }>
  }
  className?: string
}

const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}

const heroItem = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: easePremium },
  },
}

export function Hero({
  eyebrow,
  title,
  titleAccent,
  description,
  actions = [],
  visual,
  className,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { reducedMotion } = useAnimation()

  const textBlock = (
    <div className="flex max-w-2xl flex-col gap-6 md:gap-8">
      {eyebrow && (
        <div className="glass-panel inline-flex w-max items-center gap-2.5 rounded-full px-4 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-electric" aria-hidden="true" />
          <span className="text-label-sm normal-case tracking-[0.12em] text-primary">
            {eyebrow}
          </span>
        </div>
      )}

      <h1 className="text-display-xl text-balance text-primary">
        {title}
        {titleAccent && (
          <>
            <br />
            <span className="font-normal italic text-on-surface-variant/85">{titleAccent}</span>
          </>
        )}
      </h1>

      <p className="text-body-lg max-w-lg text-pretty text-on-surface-variant/90">{description}</p>

      {actions.length > 0 && (
        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:gap-4">
          {actions.map((action) => (
            <MagneticButton
              key={action.href}
              href={action.href}
              variant={action.variant ?? 'primary'}
              className="w-full justify-center sm:w-auto"
            >
              {action.label}
            </MagneticButton>
          ))}
        </div>
      )}
    </div>
  )

  const visualBlock = visual && (
    <TiltCard className="relative hidden h-[520px] w-full lg:block" depth={7} glowOnHover>
      <div className="card-surface absolute inset-0 overflow-hidden rounded-2xl">
        <img
          src={visual.image}
          alt={visual.alt}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent"
          aria-hidden="true"
        />
        {visual.stats?.map((stat, i) => (
          <div
            key={stat.label}
            className={cn(
              'glass-panel-subtle absolute rounded-xl px-5 py-4',
              i === 0 ? 'bottom-6 left-6' : 'top-6 right-6 text-right',
            )}
          >
            <span className="text-headline-sm text-primary">{stat.value}</span>
            <span className="text-mono-ui mt-0.5 block text-[11px] uppercase tracking-wider text-on-surface-variant">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </TiltCard>
  )

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 sm:pt-28 md:pt-32 md:pb-20',
        className,
      )}
      aria-labelledby="hero-title"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30 kit-gradient-hero-ambient"
        aria-hidden="true"
      />

      <Container className="relative z-10 grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-gutter">
        {reducedMotion ? (
          <>
            <div id="hero-title">{textBlock}</div>
            {visualBlock}
          </>
        ) : (
          <>
            <motion.div id="hero-title" variants={heroContainer} initial="hidden" animate="visible">
              <motion.div variants={heroItem}>{textBlock}</motion.div>
            </motion.div>
            <motion.div variants={heroContainer} initial="hidden" animate="visible">
              <motion.div variants={heroItem}>{visualBlock}</motion.div>
            </motion.div>
          </>
        )}
      </Container>
    </section>
  )
}

export interface CTABlockProps {
  headline: string
  subheadline?: string
  primaryAction: HeroAction
  secondaryAction?: HeroAction
  className?: string
}

export function CTABlock({
  headline,
  subheadline,
  primaryAction,
  secondaryAction,
  className,
}: CTABlockProps) {
  return (
    <section
      id="cta"
      className={cn(
        'relative overflow-hidden py-section-y lg:py-section-y-lg',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 kit-gradient-cta-glow"
        aria-hidden="true"
      />
      <Container>
        <RevealOnScroll>
          <div className="glass-panel mx-auto max-w-3xl rounded-2xl px-6 py-12 text-center sm:px-10 md:p-14 lg:p-16">
            <h2 className="text-headline-lg text-balance text-primary">{headline}</h2>
            {subheadline && (
              <p className="text-body-lg mx-auto mt-4 max-w-lg text-pretty text-on-surface-variant/90">
                {subheadline}
              </p>
            )}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
              <MagneticButton href={primaryAction.href} variant="primary">
                {primaryAction.label}
              </MagneticButton>
              {secondaryAction && (
                <MagneticButton href={secondaryAction.href} variant="secondary">
                  {secondaryAction.label}
                </MagneticButton>
              )}
            </div>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  )
}

export interface FooterLink {
  label: string
  href: string
}

export interface FooterProps {
  brand: string
  tagline?: string
  links?: FooterLink[]
  className?: string
}

export function Footer({
  brand,
  tagline,
  links = [],
  className,
}: FooterProps) {
  return (
    <footer
      className={cn(
        'border-t border-glass-stroke bg-surface-container-lowest py-16 md:py-20',
        className,
      )}
    >
      <Container>
        <div className="flex flex-col items-center justify-between gap-10 md:flex-row md:gap-8">
          <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
            <a
              href="#"
              className="font-display text-[2rem] font-bold leading-none tracking-tighter text-primary no-underline sm:text-5xl md:text-[3.5rem]"
            >
              {brand}
            </a>
            {tagline && (
              <p className="text-body-md text-on-surface-variant/80">{tagline}</p>
            )}
          </div>
          {links.length > 0 && (
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3" aria-label="Footer">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-mono-ui text-on-surface-variant no-underline transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </Container>
    </footer>
  )
}

export { StaggerReveal, StaggerItem }
