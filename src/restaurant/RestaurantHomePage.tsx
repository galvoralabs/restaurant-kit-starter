import type { RestaurantConfig } from './types'
import {
  StarterAboutSection,
  StarterContactSection,
  StarterGallerySection,
  StarterMenuSection,
  StarterTestimonialsSection,
} from './sections/starter'

export interface RestaurantHomePageProps {
  config: RestaurantConfig
}

/** Starter layout — Kit Core sections (Pro uses linen menu book + table scene). */
export function RestaurantHomePage({ config }: RestaurantHomePageProps) {
  return (
    <>
      <StarterMenuSection config={config} />
      <StarterGallerySection config={config} />
      <StarterAboutSection config={config} />
      <StarterTestimonialsSection config={config} />
      <StarterContactSection config={config} />
    </>
  )
}
