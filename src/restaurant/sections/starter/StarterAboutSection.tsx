import { Section, StaggerItem, StaggerReveal } from '../../../core/components/kit'
import type { RestaurantConfig } from '../../types'

export interface StarterAboutSectionProps {
  config: RestaurantConfig
}

/** Two-column about block (Pro uses heritage panels inside the menu book). */
export function StarterAboutSection({ config }: StarterAboutSectionProps) {
  const about = config.about
  if (!about) return null

  return (
    <Section
      id="about"
      variant="low"
      eyebrow="About"
      title={about.headline ?? 'Our story'}
      subtitle={`Seasonal ${config.cuisine.toLowerCase()} cooking and hospitality that turns first visits into traditions.`}
    >
      <StaggerReveal className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12" stagger={0.1}>
        {about.image && (
          <StaggerItem>
            <figure className="card-surface overflow-hidden rounded-2xl">
              <img
                src={about.image.url}
                alt={about.image.alt}
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
              {about.image.caption && (
                <figcaption className="border-t border-glass-stroke px-5 py-3 text-body-sm text-on-surface-variant/85">
                  {about.image.caption}
                </figcaption>
              )}
            </figure>
          </StaggerItem>
        )}

        <StaggerItem>
          <div className="flex flex-col gap-6">
            {about.heritage && (
              <p className="text-mono-ui text-on-surface-variant/80">
                {about.heritage.founded && <span>Est. {about.heritage.founded}</span>}
                {about.heritage.chef && (
                  <span>
                    {about.heritage.founded ? ' · ' : ''}
                    Chef {about.heritage.chef}
                  </span>
                )}
              </p>
            )}

            <p className="text-body-lg text-pretty text-on-surface-variant/90">{about.story}</p>

            {about.values.length > 0 && (
              <ul className="grid gap-4 sm:grid-cols-2">
                {about.values.map((value) => (
                  <li key={value.title} className="card-surface rounded-xl p-4">
                    <h3 className="text-body-md font-semibold text-primary">{value.title}</h3>
                    <p className="text-body-sm mt-1 text-on-surface-variant/85">{value.description}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </StaggerItem>
      </StaggerReveal>
    </Section>
  )
}
