import { Section, StaggerItem, StaggerReveal } from '../../../core/components/kit'
import type { MenuCategory, MenuItem, RestaurantConfig } from '../../types'

export interface StarterMenuSectionProps {
  config: RestaurantConfig
}

function MenuRow({ item }: { item: MenuItem }) {
  return (
    <li className="flex items-start justify-between gap-4 border-b border-glass-stroke py-4 last:border-b-0">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <h4 className="text-body-md font-semibold text-primary">{item.name}</h4>
          {item.dietaryTags && item.dietaryTags.length > 0 && (
            <span className="text-mono-ui text-[10px] uppercase tracking-wider text-on-surface-variant/70">
              {item.dietaryTags.join(' · ')}
            </span>
          )}
        </div>
        <p className="text-body-sm mt-1 text-pretty text-on-surface-variant/85">{item.description}</p>
      </div>
      {item.price && (
        <span className="text-body-md shrink-0 font-medium tabular-nums text-primary">{item.price}</span>
      )}
    </li>
  )
}

function MenuCategoryBlock({ category }: { category: MenuCategory }) {
  return (
    <article className="card-surface rounded-2xl p-6 md:p-8">
      <header className="mb-5 border-b border-glass-stroke pb-4">
        <h3 className="text-headline-sm text-primary">{category.name}</h3>
        {category.description && (
          <p className="text-body-sm mt-1 text-on-surface-variant/85">{category.description}</p>
        )}
      </header>
      <ul className="divide-y divide-glass-stroke/60">
        {category.items.map((item) => (
          <MenuRow key={item.id} item={item} />
        ))}
      </ul>
    </article>
  )
}

/** Full menu list with prices — clean cards (Pro uses linen book + course slips). */
export function StarterMenuSection({ config }: StarterMenuSectionProps) {
  return (
    <Section
      id="menu"
      variant="low"
      eyebrow="Menu"
      title="From the kitchen"
      subtitle={`Seasonal ${config.cuisine.toLowerCase()} dishes — ask your server for tonight's additions.`}
    >
      <StaggerReveal className="grid gap-6 md:gap-8" stagger={0.08}>
        {config.menuCategories.map((category) => (
          <StaggerItem key={category.id}>
            <MenuCategoryBlock category={category} />
          </StaggerItem>
        ))}
      </StaggerReveal>
    </Section>
  )
}
