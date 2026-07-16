import { StaggerItem, StaggerReveal } from "../../core/components/kit"
import { MenuCardChapter } from '../components/MenuCardChapter'
import { withNumerals } from "../../core/utils/numeralText"
import type { RestaurantConfig } from '../types'

export interface ContactSectionProps {
  config: Pick<
    RestaurantConfig,
    'openingHours' | 'address' | 'phone' | 'email' | 'mapUrl'
  >
  title?: string
  subtitle?: string
  eyebrow?: string
  chapter?: string
  id?: string
}

function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

function VisitIcon({ name }: { name: 'pin' | 'phone' | 'email' | 'clock' }) {
  switch (name) {
    case 'pin':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="visit-panel__icon-svg">
          <path
            fill="currentColor"
            d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
          />
        </svg>
      )
    case 'phone':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="visit-panel__icon-svg">
          <path
            fill="currentColor"
            d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.3 21 3 13.7 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1l-2.2 2.2Z"
          />
        </svg>
      )
    case 'email':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="visit-panel__icon-svg">
          <path
            fill="currentColor"
            d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z"
          />
        </svg>
      )
    case 'clock':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="visit-panel__icon-svg">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 11h4v-2h-3V7h-2v6Z"
          />
        </svg>
      )
  }
}

/** Visit Us — unified panel with address hero, hours, and contact details. */
export function ContactSection({
  config,
  title = 'Visit Us',
  subtitle = 'Join us in the West Loop — reservations encouraged on weekends, walk-ins when tables allow.',
  eyebrow = 'Contact',
  chapter = 'Chapter IV',
  id = 'contact',
}: ContactSectionProps) {
  const { street, city, state, zip } = config.address
  const hours = Object.entries(config.openingHours)

  return (
    <MenuCardChapter
      id={id}
      chapter={chapter}
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
    >
      <article className="visit-panel">
        <StaggerReveal className="visit-panel__stage" stagger={0.1}>
          <StaggerItem>
            <header className="visit-panel__hero">
              <div className="visit-panel__ornament" aria-hidden="true">
                <span className="visit-panel__ornament-line" />
                <span className="visit-panel__ornament-diamond">◆</span>
                <span className="visit-panel__ornament-line" />
              </div>
              <p className="visit-panel__hero-eyebrow">Find us</p>
              <address className="visit-panel__address not-italic">
                <span className="visit-panel__street">{withNumerals(street)}</span>
                <span className="visit-panel__city">
                  {withNumerals(`${city}, ${state} ${zip}`)}
                </span>
              </address>
              {config.mapUrl && (
                <a
                  href={config.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="visit-panel__directions"
                >
                  <VisitIcon name="pin" />
                  Get directions
                </a>
              )}
            </header>
          </StaggerItem>

          <div className="visit-panel__details">
            <StaggerItem>
              <section className="visit-panel__block" aria-labelledby="visit-hours-title">
                <div className="visit-panel__block-head">
                  <span className="visit-panel__block-icon" aria-hidden="true">
                    <VisitIcon name="clock" />
                  </span>
                  <h3 id="visit-hours-title" className="visit-panel__block-title">
                    Opening Hours
                  </h3>
                </div>
                <dl className="visit-panel__hours">
                  {hours.map(([day, time]) => {
                    const closed = time.toLowerCase() === 'closed'
                    return (
                      <div
                        key={day}
                        className={`visit-panel__hours-row${closed ? ' visit-panel__hours-row--closed' : ''}`}
                      >
                        <dt>{day}</dt>
                        <dd className="menu-card-numeral">{time}</dd>
                      </div>
                    )
                  })}
                </dl>
              </section>
            </StaggerItem>

            <StaggerItem>
              <section className="visit-panel__block" aria-labelledby="visit-reach-title">
                <div className="visit-panel__block-head">
                  <span className="visit-panel__block-icon" aria-hidden="true">
                    <VisitIcon name="phone" />
                  </span>
                  <h3 id="visit-reach-title" className="visit-panel__block-title">
                    Reach Us
                  </h3>
                </div>
                <ul className="visit-panel__contacts">
                  <li className="visit-panel__contact">
                    <span className="visit-panel__contact-label">Phone</span>
                    <a
                      href={phoneHref(config.phone)}
                      className="visit-panel__contact-link menu-card-numeral"
                    >
                      {config.phone}
                    </a>
                  </li>
                  <li className="visit-panel__contact">
                    <span className="visit-panel__contact-label">Email</span>
                    <a
                      href={`mailto:${config.email}`}
                      className="visit-panel__contact-link"
                    >
                      {config.email}
                    </a>
                  </li>
                </ul>
              </section>
            </StaggerItem>
          </div>
        </StaggerReveal>
      </article>
    </MenuCardChapter>
  )
}
