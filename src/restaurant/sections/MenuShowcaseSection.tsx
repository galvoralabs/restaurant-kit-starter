import { StaggerItem, StaggerReveal } from "../../core/components/kit"
import { MenuCardChapter } from '../components/MenuCardChapter'
import type { MenuCategory, MenuItem, RestaurantConfig } from '../types'

export interface MenuShowcaseSectionProps {
  config: Pick<RestaurantConfig, 'menuCategories'>
  title?: string
  subtitle?: string
  eyebrow?: string
  chapter?: string
  id?: string
}

function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <li className="menu-card-item menu-card-item--row">
      <div className="menu-card-item__text">
        <span className="menu-card-item__name">{item.name}</span>
        <p className="menu-card-item__description">{item.description}</p>
        {item.dietaryTags && item.dietaryTags.length > 0 && (
          <p className="menu-card-item__tags">{item.dietaryTags.join(' · ')}</p>
        )}
      </div>
      {item.image && (
        <div className="menu-card-item__thumb-wrap">
          <img
            src={item.image}
            alt=""
            className="menu-card-item__thumb"
            loading="lazy"
            aria-hidden="true"
          />
        </div>
      )}
      {item.price && <span className="menu-card-item__price">{item.price}</span>}
    </li>
  )
}

function MenuCategorySection({ category }: { category: MenuCategory }) {
  return (
    <section className="menu-card-menu-category">
      <h3 className="menu-card-menu-category__name">{category.name}</h3>
      {category.description && (
        <p className="menu-card-menu-category__description">{category.description}</p>
      )}
      <ul className="menu-card-menu-category__items">
        {category.items.map((item) => (
          <MenuItemRow key={item.id} item={item} />
        ))}
      </ul>
    </section>
  )
}

/** Full menu display — unified panel with row layout and dish thumbnails. */
export function MenuShowcaseSection({
  config,
  title = 'Our Menu',
  subtitle = 'Seasonal dishes crafted from the finest ingredients.',
  eyebrow = 'Menu',
  chapter = 'Chapter I',
  id = 'menu',
}: MenuShowcaseSectionProps) {
  return (
    <MenuCardChapter
      id={id}
      chapter={chapter}
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
    >
      <article className="menu-card-menu-panel">
        <StaggerReveal className="menu-card-menu-panel__categories" stagger={0.08}>
          {config.menuCategories.map((category) => (
            <StaggerItem key={category.id}>
              <MenuCategorySection category={category} />
            </StaggerItem>
          ))}
        </StaggerReveal>
      </article>
    </MenuCardChapter>
  )
}
