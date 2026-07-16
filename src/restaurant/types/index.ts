/** Restaurant Kit type definitions — industry-specific config shape. */

import type { SiteSettings, Testimonial } from "../../core/types"

export type OpeningHours = Record<string, string>

export interface RestaurantAddress {
  street: string
  city: string
  state: string
  zip: string
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price?: string
  image?: string
  dietaryTags?: string[]
}

export interface MenuCategory {
  id: string
  name: string
  description?: string
  items: MenuItem[]
}

export interface FeaturedDish {
  id: string
  name: string
  description: string
  image: string
  price?: string
  category?: string
}

export interface GalleryImage {
  id: string
  url: string
  alt: string
  caption?: string
  description?: string
}

export interface AboutValue {
  title: string
  description: string
}

export interface AboutHeritage {
  founded?: string
  chef?: string
  quote?: string
}

/** Optional UI copy and labels — falls back to sensible defaults when omitted. */
export interface RestaurantBranding {
  /** Overrides about.heritage.founded for "Est. {year}" labels */
  establishedYear?: string
  footerKicker?: string
  footerSignOff?: string
  heroPrimaryCta?: string
  heroSecondaryCta?: string
  heroDiscoverLabel?: string
  /** Pro reservation button label */
  reserveCta?: string
  /** Starter / contact-only CTA label */
  contactCta?: string
  /** Menu cover ornament — defaults to "Est. {year}" when year is set */
  menuOrnament?: string
}

export interface AboutContent {
  headline?: string
  story: string
  heritage?: AboutHeritage
  values: AboutValue[]
  image?: {
    url: string
    alt: string
    caption?: string
  }
  pullQuote?: {
    quote: string
    author?: string
  }
}

export type ReservationMethod = 'whatsapp' | 'email' | 'external'

export interface ReservationSettings {
  method: ReservationMethod
  /** Party size at or above this triggers a call-us prompt instead of WhatsApp. */
  largePartyThreshold?: number
  slotIntervalMinutes?: number
  /** Minutes before closing for the last bookable slot. */
  lastSeatingMinutesBeforeClose?: number
  whatsappIntro?: string
  externalUrl?: string
}

export interface ReservationFormData {
  date: string
  time: string
  partySize: number
  name: string
  phone: string
  email: string
  notes: string
}

/** Primary configuration object for a Restaurant Kit site. */
export interface RestaurantConfig {
  restaurantName: string
  cuisine: string
  address: RestaurantAddress
  phone: string
  email: string
  openingHours: OpeningHours
  menuCategories: MenuCategory[]
  featuredDishes: FeaturedDish[]
  reservationEnabled: boolean
  galleryImages: GalleryImage[]
  /** Optional presentation fields — adapters supply defaults when omitted. */
  tagline?: string
  description?: string
  heroImage?: string
  logo?: string
  mapUrl?: string
  social?: {
    facebook?: string
    instagram?: string
    yelp?: string
    /** WhatsApp number or full wa.me / api.whatsapp.com URL */
    whatsapp?: string
  }
  testimonials?: Testimonial[]
  about?: AboutContent
  reservation?: ReservationSettings
  branding?: RestaurantBranding
  settings?: SiteSettings
}
