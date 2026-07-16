import { Section, StaggerItem, StaggerReveal } from '../../../core/components/kit'
import { withNumerals } from '../../../core/utils/numeralText'
import type { RestaurantConfig } from '../../types'

export interface StarterContactSectionProps {
  config: RestaurantConfig
}

function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

/** Hours + contact grid (Pro uses visit panel inside the menu book). */
export function StarterContactSection({ config }: StarterContactSectionProps) {
  const { street, city, state, zip } = config.address
  const hours = Object.entries(config.openingHours)

  return (
    <Section
      id="contact"
      variant="low"
      eyebrow="Contact"
      title="Visit us"
      subtitle="Walk-ins welcome when tables allow — call ahead on busy weekends."
    >
      <StaggerReveal className="grid gap-6 lg:grid-cols-2" stagger={0.1}>
        <StaggerItem>
          <article className="card-surface h-full rounded-2xl p-6 md:p-8">
            <h3 className="text-mono-ui text-on-surface-variant/80">Location</h3>
            <address className="mt-3 not-italic">
              <p className="text-headline-sm text-primary">{withNumerals(street)}</p>
              <p className="text-body-md mt-1 text-on-surface-variant/90">
                {withNumerals(`${city}, ${state} ${zip}`)}
              </p>
            </address>
            <div className="mt-6 flex flex-col gap-3">
              <a href={phoneHref(config.phone)} className="text-body-md font-medium text-primary no-underline">
                {config.phone}
              </a>
              <a
                href={`mailto:${config.email}`}
                className="text-body-md text-on-surface-variant/90 no-underline hover:text-primary"
              >
                {config.email}
              </a>
              {config.mapUrl && (
                <a
                  href={config.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body-sm font-medium text-accent-electric no-underline"
                >
                  Get directions →
                </a>
              )}
            </div>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="card-surface h-full rounded-2xl p-6 md:p-8">
            <h3 className="text-mono-ui text-on-surface-variant/80">Opening hours</h3>
            <dl className="mt-4 space-y-3">
              {hours.map(([day, time]) => (
                <div key={day} className="flex items-baseline justify-between gap-4 border-b border-glass-stroke/60 pb-3 last:border-b-0">
                  <dt className="text-body-sm font-medium text-primary">{day}</dt>
                  <dd className="text-body-sm tabular-nums text-on-surface-variant/90">{time}</dd>
                </div>
              ))}
            </dl>
          </article>
        </StaggerItem>
      </StaggerReveal>
    </Section>
  )
}
