import type { ContactInfo } from '../types'

export function formatAddress(address: ContactInfo['address']): string {
  const { street, city, state, zip } = address
  return `${street}, ${city}, ${state} ${zip}`
}
