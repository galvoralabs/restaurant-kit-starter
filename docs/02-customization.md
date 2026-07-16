# Customization

Edit `src/restaurant/config/restaurant.ts`.

## Key fields

| Field | Purpose |
|-------|---------|
| `restaurantName` | Site title and branding |
| `tagline` | Hero headline |
| `description` | Intro copy |
| `address`, `phone`, `email` | Contact info |
| `openingHours` | Hours per day (`"Closed"` for closed days) |
| `menuCategories` | Menu courses and items |
| `galleryImages` | Photo gallery |
| `about` | Story, values, heritage |
| `testimonials` | Guest reviews |
| `social` | Instagram, Facebook, Yelp links |

## Images in menu & gallery

```ts
import { restaurantImage } from "../assets";

image: restaurantImage("dishes/my-dish.jpg"),
url: restaurantImage("gallery/room.jpg"),
```

Place files in `src/restaurant/assets/images/`.

## Theme

`src/restaurant/config/theme.ts`:

```ts
export const restaurantTheme = {
  mode: "light", // or "dark"
  industry: "restaurant",
};
```

## Starter layout

Sections render in a single scroll: hero → menu → gallery → about → testimonials → contact.

Reservation sheet and table-scene UI are **Pro only**.
