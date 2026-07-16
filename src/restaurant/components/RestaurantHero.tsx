import { motion } from 'framer-motion'
import { useAnimation } from "../../core/hooks/useAnimation"
import { cn } from "../../core/utils/cn"
import { easePremium } from "../../core/utils/motion"
import type { RestaurantConfig } from '../types'
import { formatEstablishedLocation, resolveBrandingCopy } from '../utils/branding'
import './restaurant-hero.css'

export interface RestaurantHeroProps {
  config: RestaurantConfig
  className?: string
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.08 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: easePremium },
  },
}

const noMotion = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0 },
}

function splitTagline(tagline: string): { lead: string; accent: string } {
  const inMatch = tagline.match(/^(.+?)\s+(in\s+the\s+.+)$/i)
  if (inMatch) {
    return { lead: inMatch[1].trim(), accent: inMatch[2].trim() }
  }

  const inShort = tagline.match(/^(.+?)\s+(in\s+.+)$/i)
  if (inShort) {
    return { lead: inShort[1].trim(), accent: inShort[2].trim() }
  }

  const words = tagline.trim().split(/\s+/)
  if (words.length <= 2) {
    return { lead: tagline, accent: '' }
  }

  const mid = Math.ceil(words.length / 2)
  return {
    lead: words.slice(0, mid).join(' '),
    accent: words.slice(mid).join(' '),
  }
}

function heroLede(description: string): string {
  const first = description.split('.').find((sentence) => sentence.trim().length > 0)
  return first ? `${first.trim()}.` : description
}

/** Centered editorial hero — refined v2 of the reference typographic landing. */
export function RestaurantHero({ config, className }: RestaurantHeroProps) {
  const { reducedMotion } = useAnimation()
  const copy = resolveBrandingCopy(config)
  const item = reducedMotion ? noMotion : fadeUp
  const taglineParts = config.tagline ? splitTagline(config.tagline) : null
  const lede = config.description ? heroLede(config.description) : null
  const eyebrow = formatEstablishedLocation(config)

  return (
    <section className={cn('restaurant-hero', className)} aria-labelledby="hero-title">
      <motion.div
        className="restaurant-hero__stage"
        variants={reducedMotion ? undefined : stagger}
        initial={reducedMotion ? false : 'hidden'}
        animate={reducedMotion ? false : 'visible'}
      >
        <motion.div className="restaurant-hero__eyebrow" variants={item}>
          <span className="restaurant-hero__eyebrow-line" aria-hidden="true" />
          <p className="restaurant-hero__eyebrow-text">
            {eyebrow}
          </p>
          <span className="restaurant-hero__eyebrow-line" aria-hidden="true" />
        </motion.div>

        {taglineParts && (
          <motion.h1 id="hero-title" className="restaurant-hero__headline" variants={item}>
            <span className="restaurant-hero__headline-lead">{taglineParts.lead}</span>
            {taglineParts.accent && (
              <em className="restaurant-hero__headline-accent">{taglineParts.accent}</em>
            )}
          </motion.h1>
        )}

        {lede && (
          <motion.p className="restaurant-hero__lede" variants={item}>
            {lede}
          </motion.p>
        )}

        <motion.div className="restaurant-hero__actions" variants={item}>
          <a href="#contact" className="restaurant-hero__btn restaurant-hero__btn--primary">
            {copy.heroPrimaryCta}
          </a>
          <a href="#menu" className="restaurant-hero__btn restaurant-hero__btn--ghost">
            {copy.heroSecondaryCta}
          </a>
        </motion.div>

        <motion.a
          href="#gallery"
          className="restaurant-hero__discover"
          variants={item}
          aria-label={copy.heroDiscoverLabel}
        >
          <span className="restaurant-hero__discover-label">{copy.heroDiscoverLabel}</span>
          <span className="restaurant-hero__discover-line" aria-hidden="true" />
        </motion.a>
      </motion.div>
    </section>
  )
}
