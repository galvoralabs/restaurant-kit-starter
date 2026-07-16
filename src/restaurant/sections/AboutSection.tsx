import { StaggerItem, StaggerReveal } from "../../core/components/kit"
import { MenuCardChapter } from '../components/MenuCardChapter'
import type { RestaurantConfig } from '../types'

export interface AboutSectionProps {
  config: Pick<RestaurantConfig, 'about' | 'restaurantName' | 'cuisine'>
  title?: string
  subtitle?: string
  eyebrow?: string
  chapter?: string
  id?: string
}

/** Our Story — editorial about chapter with heritage, values, and pull quote. */
export function AboutSection({
  config,
  title,
  subtitle,
  eyebrow = 'About',
  chapter = 'Chapter III',
  id = 'about',
}: AboutSectionProps) {
  const about = config.about
  if (!about) return null

  const headline = title ?? 'Our Story'
  const sectionSubtitle =
    subtitle ??
    about.headline ??
    `Seasonal ${config.cuisine.toLowerCase()} cooking, natural wines, and hospitality that turns first visits into traditions.`

  return (
    <MenuCardChapter
      id={id}
      chapter={chapter}
      eyebrow={eyebrow}
      title={headline}
      subtitle={sectionSubtitle}
    >
      <article className="about-panel">
        <StaggerReveal className="about-panel__stage" stagger={0.1}>
          <StaggerItem>
            <div className="about-panel__story">
              {about.image && (
                <figure className="about-panel__figure">
                  <img
                    src={about.image.url}
                    alt={about.image.alt}
                    className="about-panel__image"
                    loading="lazy"
                  />
                  {about.image.caption && (
                    <figcaption className="about-panel__caption">
                      {about.image.caption}
                    </figcaption>
                  )}
                </figure>
              )}

              <div className="about-panel__copy">
                <div className="about-panel__ornament" aria-hidden="true">
                  <span className="about-panel__ornament-line" />
                  <span className="about-panel__ornament-diamond">◆</span>
                  <span className="about-panel__ornament-line" />
                </div>

                {about.heritage && (
                  <p className="about-panel__heritage">
                    {about.heritage.founded && (
                      <span>Est. {about.heritage.founded}</span>
                    )}
                    {about.heritage.chef && (
                      <span>
                        {about.heritage.founded ? ' · ' : ''}
                        Chef {about.heritage.chef}
                      </span>
                    )}
                  </p>
                )}

                <p className="about-panel__story-text">{about.story}</p>

                {about.heritage?.quote && (
                  <blockquote className="about-panel__chef-quote">
                    <p>&ldquo;{about.heritage.quote}&rdquo;</p>
                    {about.heritage.chef && (
                      <footer>— Chef {about.heritage.chef}</footer>
                    )}
                  </blockquote>
                )}
              </div>
            </div>
          </StaggerItem>

          {about.values.length > 0 && (
            <StaggerItem>
              <ul className="about-panel__values" aria-label="Our values">
                {about.values.map((value) => (
                  <li key={value.title} className="about-panel__value">
                    <span className="about-panel__value-mark" aria-hidden="true">
                      ◆
                    </span>
                    <h3 className="about-panel__value-title">{value.title}</h3>
                    <p className="about-panel__value-copy">{value.description}</p>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          )}

          {about.pullQuote && (
            <StaggerItem>
              <blockquote className="about-panel__pull-quote">
                <p className="about-panel__pull-quote-text">
                  &ldquo;{about.pullQuote.quote}&rdquo;
                </p>
                {about.pullQuote.author && (
                  <footer className="about-panel__pull-quote-author">
                    — {about.pullQuote.author}
                  </footer>
                )}
              </blockquote>
            </StaggerItem>
          )}
        </StaggerReveal>
      </article>
    </MenuCardChapter>
  )
}
