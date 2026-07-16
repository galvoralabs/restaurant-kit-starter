import { Hero } from '../../core/components/kit'
import type { RestaurantConfig } from '../types'
import { formatEstablishedLocation, resolveBrandingCopy } from '../utils/branding'

export interface StarterHeroProps {
  config: RestaurantConfig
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

/** Starter hero — Kit Core split layout with photo (Pro uses typographic table-scene hero). */
export function StarterHero({ config }: StarterHeroProps) {
  const copy = resolveBrandingCopy(config)
  const taglineParts = config.tagline ? splitTagline(config.tagline) : null

  return (
    <>
      <Hero
        eyebrow={formatEstablishedLocation(config)}
        title={taglineParts?.lead ?? config.restaurantName}
        titleAccent={taglineParts?.accent}
        description={config.description ?? ''}
        actions={[
          { label: copy.heroPrimaryCta, href: '#contact', variant: 'primary' },
          { label: copy.heroSecondaryCta, href: '#menu', variant: 'secondary' },
        ]}
        visual={
          config.heroImage
            ? {
                image: config.heroImage,
                alt: `${config.restaurantName} dining room`,
              }
            : undefined
        }
      />

      {config.heroImage && (
        <div className="px-margin-mobile pb-10 lg:hidden md:px-margin-tablet">
          <div className="card-surface mx-auto max-w-lg overflow-hidden rounded-2xl">
            <img
              src={config.heroImage}
              alt=""
              className="aspect-[4/3] w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      )}
    </>
  )
}
