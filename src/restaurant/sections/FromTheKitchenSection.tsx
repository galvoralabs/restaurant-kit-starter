import type { CSSProperties } from 'react'
import { StaggerItem, StaggerReveal } from "../../core/components/kit"
import { MenuCardChapter } from '../components/MenuCardChapter'
import type { MenuCategory, RestaurantConfig } from '../types'

const COURSE_ACCENTS = [
  { bar: '#c17f59', wash: 'rgba(193, 127, 89, 0.11)' },
  { bar: '#7d8f5e', wash: 'rgba(125, 143, 94, 0.11)' },
  { bar: '#9c6b4a', wash: 'rgba(156, 107, 74, 0.11)' },
  { bar: '#b8942e', wash: 'rgba(184, 148, 46, 0.12)' },
] as const

export interface FromTheKitchenSectionProps {
  config: Pick<RestaurantConfig, 'menuCategories' | 'tagline' | 'description' | 'cuisine' | 'about'>
  title?: string
  subtitle?: string
  eyebrow?: string
  chapter?: string
  id?: string
  footnote?: string
}

function KitchenCourseSlip({
  category,
  index,
}: {
  category: MenuCategory
  index: number
}) {
  const accent = COURSE_ACCENTS[index % COURSE_ACCENTS.length]
  const highlights = category.items.slice(0, 3)

  return (
    <article
      className={`kitchen-course-slip${index % 2 === 1 ? ' kitchen-course-slip--tilt' : ''}`}
      style={
        {
          '--course-accent': accent.bar,
          '--course-wash': accent.wash,
        } as CSSProperties
      }
    >
      <span className="kitchen-course-slip__tab" aria-hidden="true" />
      <div className="kitchen-course-slip__body">
        <h3 className="kitchen-course-slip__name">{category.name}</h3>
        {category.description && (
          <p className="kitchen-course-slip__description">{category.description}</p>
        )}
        {highlights.length > 0 && (
          <ul className="kitchen-course-slip__tags" aria-label={`${category.name} highlights`}>
            {highlights.map((item) => (
              <li key={item.id} className="kitchen-course-slip__tag">
                {item.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

/** Menu philosophy — course overview without a dish catalog. Chef's picks live on the table rail. */
export function FromTheKitchenSection({
  config,
  title = 'From the Kitchen',
  subtitle,
  eyebrow = 'Kitchen',
  chapter = 'Chapter I',
  id = 'menu',
  footnote = 'Our menu shifts with the market — ask your server for tonight’s seasonal additions.',
}: FromTheKitchenSectionProps) {
  const sectionSubtitle =
    subtitle ??
    config.tagline ??
    `Seasonal ${config.cuisine.toLowerCase()} cooking, handmade pasta, and wood-fired plates.`

  const seasonalValue = config.about?.values.find((value) =>
    value.title.toLowerCase().includes('seasonal'),
  )

  return (
    <MenuCardChapter
      id={id}
      chapter={chapter}
      eyebrow={eyebrow}
      title={title}
      subtitle={sectionSubtitle}
    >
      <article className="kitchen-panel">
        {config.description && (
          <div className="kitchen-panel__intro">
            <div className="kitchen-panel__ornament" aria-hidden="true">
              <span className="kitchen-panel__ornament-line" />
              <span className="kitchen-panel__ornament-diamond">◆</span>
              <span className="kitchen-panel__ornament-line" />
            </div>
            <p className="kitchen-panel__intro-text">{config.description}</p>
            {seasonalValue && (
              <p className="kitchen-panel__seasonal">
                <span className="kitchen-panel__seasonal-label">{seasonalValue.title}</span>
                {seasonalValue.description}
              </p>
            )}
          </div>
        )}

        <div className="kitchen-panel__guide">
          <header className="kitchen-panel__guide-header">
            <span className="kitchen-panel__guide-line" aria-hidden="true" />
            <p className="kitchen-panel__guide-label">Top Courses</p>
            <span className="kitchen-panel__guide-line" aria-hidden="true" />
          </header>

          <StaggerReveal className="kitchen-panel__courses" stagger={0.09}>
            {config.menuCategories.map((category, index) => (
              <StaggerItem key={category.id}>
                <KitchenCourseSlip category={category} index={index} />
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>

        <footer className="kitchen-panel__footnote">
          <div className="kitchen-panel__footnote-ornament" aria-hidden="true">
            <span className="kitchen-panel__footnote-line" />
            <span className="kitchen-panel__footnote-diamond">◆</span>
            <span className="kitchen-panel__footnote-line" />
          </div>
          <p className="kitchen-panel__footnote-text">{footnote}</p>
        </footer>
      </article>
    </MenuCardChapter>
  )
}
