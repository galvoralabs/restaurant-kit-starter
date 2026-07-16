/**
 * Maps Restaurant Kit config to Kit Core domain types.
 * Industry kits adapt their config; core sections stay unchanged.
 */

import type {
  Business,
  ContactInfo,
  CTAContent,
  Project,
  Service,
} from "../../core/types"
import type {
  FeaturedDish,
  GalleryImage,
  MenuCategory,
  RestaurantConfig,
} from './index'

function categoryIcon(name: string): string {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function formatMenuItems(category: MenuCategory): string {
  return category.items
    .map((item) => {
      const price = item.price ? ` (${item.price})` : ''
      return `${item.name}${price}`
    })
    .join(' · ')
}

export function toBusiness(config: RestaurantConfig): Business {
  return {
    name: config.restaurantName,
    tagline: config.tagline ?? `Authentic ${config.cuisine}`,
    description:
      config.description ??
      `Experience ${config.cuisine} cuisine crafted with seasonal ingredients and warm hospitality.`,
    logo: config.logo,
    heroImage:
      config.heroImage ??
      config.featuredDishes[0]?.image ??
      config.galleryImages[0]?.url,
    hours: config.openingHours,
  }
}

export function toContact(config: RestaurantConfig): ContactInfo {
  return {
    phone: config.phone,
    email: config.email,
    address: config.address,
    mapUrl: config.mapUrl,
    social: config.social,
  }
}

export function menuCategoriesToServices(categories: MenuCategory[]): Service[] {
  return categories.map((category) => ({
    id: category.id,
    name: category.name,
    description: category.description ?? formatMenuItems(category),
    icon: categoryIcon(category.name),
  }))
}

export function featuredDishesToProjects(dishes: FeaturedDish[]): Project[] {
  return dishes.map((dish) => ({
    id: dish.id,
    title: dish.name,
    category: dish.category ?? "Chef's Selection",
    image: dish.image,
    description: dish.description,
  }))
}

export function galleryToProjects(images: GalleryImage[]): Project[] {
  return images.map((image) => ({
    id: image.id,
    title: image.caption ?? image.alt,
    category: 'Gallery',
    image: image.url,
    description: image.alt,
  }))
}

export function toReservationCTA(config: RestaurantConfig): CTAContent {
  return {
    headline: 'Reserve your table',
    subheadline: `Join us for an unforgettable ${config.cuisine.toLowerCase()} dining experience.`,
    primaryLabel: 'Book a table',
    secondaryLabel: `Call ${config.phone}`,
  }
}
