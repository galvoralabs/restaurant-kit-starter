/** Core type definitions for the Local Business Kit. */

export type AnimationLevel = 'minimal' | 'premium' | 'immersive'

/** @deprecated Use KitThemeConfig from `src/theme` for new work. */
export interface LegacyTheme {
  primaryColor: string
  secondaryColor: string
  accentColor: string
  backgroundColor: string
  textColor: string
  headingFont: string
  bodyFont: string
  fontUrl?: string
}

/** @deprecated Alias for LegacyTheme — kept for business config compatibility. */
export type Theme = LegacyTheme

export interface Business {
  name: string
  tagline: string
  description: string
  logo?: string
  heroImage?: string
  foundedYear?: number
  hours: Record<string, string>
}

export interface ContactInfo {
  phone: string
  email: string
  address: {
    street: string
    city: string
    state: string
    zip: string
  }
  mapUrl?: string
  social?: {
    facebook?: string
    instagram?: string
    linkedin?: string
    yelp?: string
  }
}

export interface SiteSettings {
  animationLevel: AnimationLevel
}

export interface Service {
  id: string
  name: string
  description: string
  icon?: string
  priceFrom?: string
}

export interface Project {
  id: string
  title: string
  category: string
  image: string
  description?: string
}

export interface WhyChooseItem {
  id: string
  title: string
  description: string
  icon?: string
}

export interface ProcessStep {
  id: string
  step: number
  title: string
  description: string
}

export interface CTAContent {
  headline: string
  subheadline: string
  primaryLabel: string
  secondaryLabel?: string
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  role?: string
  rating: number
}

export interface TrustBadge {
  id: string
  label: string
}

export interface Statistic {
  id: string
  value: string
  label: string
}

export interface BusinessConfig {
  settings: SiteSettings
  business: Business
  contact: ContactInfo
  theme: LegacyTheme
  services: Service[]
  projects: Project[]
  whyChooseUs: WhyChooseItem[]
  process: ProcessStep[]
  testimonials: Testimonial[]
  trustBadges: TrustBadge[]
  stats: Statistic[]
  cta: CTAContent
}
