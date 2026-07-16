import { Section, StaggerItem, StaggerReveal } from '../../../core/components/kit'
import type { RestaurantConfig } from '../../types'

export interface StarterGallerySectionProps {
  config: RestaurantConfig
}

/** Simple image grid (Pro uses editorial vignettes inside the menu book). */
export function StarterGallerySection({ config }: StarterGallerySectionProps) {
  return (
    <Section
      id="gallery"
      eyebrow="Gallery"
      title="Our space"
      subtitle="The dining room, bar, and kitchen — where every evening comes together."
    >
      <StaggerReveal className="grid gap-5 sm:grid-cols-2" stagger={0.08}>
        {config.galleryImages.map((image) => (
          <StaggerItem key={image.id}>
            <figure className="card-surface group overflow-hidden rounded-2xl">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              {(image.caption || image.description) && (
                <figcaption className="border-t border-glass-stroke px-5 py-4">
                  {image.caption && (
                    <p className="text-body-md font-semibold text-primary">{image.caption}</p>
                  )}
                  {image.description && (
                    <p className="text-body-sm mt-1 text-on-surface-variant/85">{image.description}</p>
                  )}
                </figcaption>
              )}
            </figure>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  )
}
