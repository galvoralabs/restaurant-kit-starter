import { StaggerItem, StaggerReveal } from "../../core/components/kit"
import { MenuCardChapter } from '../components/MenuCardChapter'
import type { RestaurantConfig } from '../types'

export interface FeaturedDishesSectionProps {
  config: Pick<RestaurantConfig, 'featuredDishes'>
  title?: string
  subtitle?: string
  eyebrow?: string
  chapter?: string
  id?: string
}

/** Chef's picks — featured dishes as menu booklet spreads. */
export function FeaturedDishesSection({
  config,
  title = "Chef's Picks",
  subtitle = 'Signature dishes our guests return for again and again.',
  eyebrow = 'Featured',
  chapter = 'Chapter I',
  id = 'featured',
}: FeaturedDishesSectionProps) {
  return (
    <MenuCardChapter
      id={id}
      chapter={chapter}
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
    >
      <StaggerReveal className="menu-card-dish-grid" stagger={0.08}>
        {config.featuredDishes.map((dish, index) => (
          <StaggerItem key={dish.id}>
            <article
              className={`menu-card-dish${index === 0 ? ' menu-card-dish--featured' : ''}`}
            >
              {dish.image && (
                <div className="menu-card-dish__image-wrap">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="menu-card-dish__image"
                    loading="lazy"
                  />
                  {index === 0 && (
                    <span className="menu-card-dish__badge">Chef&apos;s choice</span>
                  )}
                </div>
              )}
              <div className="menu-card-dish__body">
                <p className="menu-card-dish__category">{dish.category ?? "Chef's Selection"}</p>
                <h3 className="menu-card-dish__name">{dish.name}</h3>
                <p className="menu-card-dish__description">{dish.description}</p>
                {dish.price && <p className="menu-card-dish__price">{dish.price}</p>}
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </MenuCardChapter>
  )
}
