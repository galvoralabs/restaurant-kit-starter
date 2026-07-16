import { StaggerItem, StaggerReveal } from "../../core/components/kit"
import { MenuCardChapter } from '../components/MenuCardChapter'
import type { GalleryImage, RestaurantConfig } from '../types'

export interface GallerySectionProps {
  config: Pick<RestaurantConfig, 'galleryImages'>
  title?: string
  subtitle?: string
  eyebrow?: string
  chapter?: string
  id?: string
}

function SpaceVignette({
  image,
  reverse = false,
}: {
  image: GalleryImage
  reverse?: boolean
}) {
  const title = image.caption ?? image.alt

  return (
    <article
      className={`space-vignette${reverse ? ' space-vignette--reverse' : ''}`}
      aria-label={title}
    >
      <figure className="space-vignette__figure">
        <img
          src={image.url}
          alt={image.alt}
          className="space-vignette__image"
          loading="lazy"
        />
      </figure>
      <div className="space-vignette__story">
        <div className="space-vignette__rule" aria-hidden="true">
          <span className="space-vignette__rule-line" />
          <span className="space-vignette__rule-diamond">◆</span>
        </div>
        <h3 className="space-vignette__title">{title}</h3>
        {image.description && (
          <p className="space-vignette__copy">{image.description}</p>
        )}
      </div>
    </article>
  )
}

/** Our Space — alternating image-and-story vignettes on solid caption panels. */
export function GallerySection({
  config,
  title = 'Our Space',
  subtitle = 'A sculptural salon, communal tables, a garden bar, and the pass where every plate is finished.',
  eyebrow = 'Gallery',
  chapter = 'Chapter II',
  id = 'gallery',
}: GallerySectionProps) {
  return (
    <MenuCardChapter
      id={id}
      chapter={chapter}
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
    >
      <StaggerReveal className="space-vignettes" stagger={0.12}>
        {config.galleryImages.map((image, index) => (
          <StaggerItem key={image.id}>
            <SpaceVignette image={image} reverse={index % 2 === 1} />
          </StaggerItem>
        ))}
      </StaggerReveal>
    </MenuCardChapter>
  )
}
