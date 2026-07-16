import type { RestaurantConfig } from '../types'

export interface RestaurantBrandingCopy {
  footerKicker: string
  footerSignOff: string
  heroPrimaryCta: string
  heroSecondaryCta: string
  heroDiscoverLabel: string
  reserveCta: string
  contactCta: string
  menuOrnament?: string
}

export function getEstablishedYear(config: RestaurantConfig): string | undefined {
  return config.branding?.establishedYear ?? config.about?.heritage?.founded
}

export function formatEstablished(config: RestaurantConfig): string | undefined {
  const year = getEstablishedYear(config)
  return year ? `Est. ${year}` : undefined
}

/** Hero eyebrow and footer established line — e.g. "Est. 2018 · Chicago". */
export function formatEstablishedLocation(config: RestaurantConfig): string {
  const established = formatEstablished(config)
  const parts = [established, config.address.city].filter(Boolean)
  return parts.join(' · ') || config.cuisine
}

export function resolveBrandingCopy(config: RestaurantConfig): RestaurantBrandingCopy {
  const established = formatEstablished(config)

  return {
    footerKicker: config.branding?.footerKicker ?? 'Until your next visit',
    footerSignOff: config.branding?.footerSignOff ?? 'We look forward to seeing you.',
    heroPrimaryCta:
      config.branding?.heroPrimaryCta ??
      (config.reservationEnabled ? 'Book your table' : 'Contact us'),
    heroSecondaryCta: config.branding?.heroSecondaryCta ?? 'View menu',
    heroDiscoverLabel: config.branding?.heroDiscoverLabel ?? 'Discover',
    reserveCta: config.branding?.reserveCta ?? 'Reserve a table',
    contactCta: config.branding?.contactCta ?? 'Contact us',
    menuOrnament: config.branding?.menuOrnament ?? established,
  }
}
