import { StaggerItem, StaggerReveal } from "../../core/components/kit"
import { MenuCardChapter } from '../components/MenuCardChapter'
import type { RestaurantConfig } from '../types'

export interface TestimonialsSectionProps {
  config: Pick<RestaurantConfig, 'testimonials'>
  title?: string
  subtitle?: string
  eyebrow?: string
  chapter?: string
  id?: string
}

function StarRating({ rating }: { rating: number }) {
  return (
    <p className="menu-card-quote__stars" aria-label={`${rating} out of 5 stars`} role="img">
      {'★'.repeat(rating)}
      <span style={{ opacity: 0.25 }}>{'★'.repeat(5 - rating)}</span>
    </p>
  )
}

/** Guest reviews — handwritten guest notes inside the menu booklet. */
export function TestimonialsSection({
  config,
  title = 'Guest Stories',
  subtitle = 'What our guests say about dining with us.',
  eyebrow = 'Testimonials',
  chapter = 'Chapter IV',
  id = 'testimonials',
}: TestimonialsSectionProps) {
  const testimonials = config.testimonials
  if (!testimonials?.length) return null

  return (
    <MenuCardChapter
      id={id}
      chapter={chapter}
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
    >
      <StaggerReveal className="menu-card-quotes-grid" stagger={0.08}>
        {testimonials.map((testimonial) => (
          <StaggerItem key={testimonial.id}>
            <article className="menu-card-quote">
              <span className="menu-card-quote__mark" aria-hidden="true">
                &ldquo;
              </span>
              <StarRating rating={testimonial.rating} />
              <blockquote className="menu-card-quote__text">{testimonial.quote}</blockquote>
              <footer className="menu-card-quote__footer">
                <p className="menu-card-quote__author">{testimonial.author}</p>
                {testimonial.role && (
                  <p className="menu-card-quote__role">{testimonial.role}</p>
                )}
              </footer>
            </article>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </MenuCardChapter>
  )
}
