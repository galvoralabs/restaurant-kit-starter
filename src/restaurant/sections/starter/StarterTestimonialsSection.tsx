import { Section, StaggerItem, StaggerReveal } from '../../../core/components/kit'
import type { RestaurantConfig } from '../../types'

export interface StarterTestimonialsSectionProps {
  config: RestaurantConfig
}

function StarRating({ rating }: { rating: number }) {
  return (
    <p className="text-sm tracking-widest text-accent-electric" aria-label={`${rating} out of 5 stars`}>
      {'★'.repeat(rating)}
      <span className="text-on-surface-variant/25">{'★'.repeat(5 - rating)}</span>
    </p>
  )
}

/** Review cards (Pro uses sticky notes on the table rails). */
export function StarterTestimonialsSection({ config }: StarterTestimonialsSectionProps) {
  const testimonials = config.testimonials
  if (!testimonials?.length) return null

  return (
    <Section
      id="testimonials"
      eyebrow="Reviews"
      title="What guests say"
      subtitle="A few words from people who have joined us at the table."
    >
      <StaggerReveal className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" stagger={0.08}>
        {testimonials.map((testimonial) => (
          <StaggerItem key={testimonial.id}>
            <article className="card-surface flex h-full flex-col rounded-2xl p-6">
              <StarRating rating={testimonial.rating} />
              <blockquote className="text-body-md mt-4 flex-1 text-pretty text-on-surface-variant/90">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <footer className="mt-5 border-t border-glass-stroke pt-4">
                <p className="text-body-sm font-semibold text-primary">{testimonial.author}</p>
                {testimonial.role && (
                  <p className="text-mono-ui mt-0.5 text-[11px] uppercase tracking-wider text-on-surface-variant/70">
                    {testimonial.role}
                  </p>
                )}
              </footer>
            </article>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  )
}
