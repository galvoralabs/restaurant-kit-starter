import type { RestaurantConfig } from '../types'

export function generalWhatsappHref(config: RestaurantConfig): string {
  const source = config.social?.whatsapp ?? config.phone
  if (source.startsWith('http')) return source
  const digits = source.replace(/\D/g, '')
  return `https://wa.me/${digits}`
}
