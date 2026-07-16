# Images & assets

## Folders

```
src/restaurant/assets/images/
├── hero.jpg
├── dishes/
└── gallery/
```

Reference in config:

```ts
restaurantImage("hero.jpg")
restaurantImage("dishes/pasta.jpg")
restaurantImage("gallery/interior.jpg")
```

## Formats

JPG, PNG, WebP, AVIF. Restart `npm run dev` after adding new files.

## Recommended sizes

| Use | Max width |
|-----|-----------|
| Hero | 1920px |
| Gallery | 1400px |
| Dishes | 1000px |

Optimize images manually before shipping. Keep filenames and folder paths unchanged so your config references still work.

## Favicon

No favicon is included (Vite’s default icon was removed).

1. Add `public/favicon.svg` (or `favicon.ico`)
2. Point `index.html` at it if the filename differs:

```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```

## Missing image error

Path in `restaurantImage()` must match a file under `assets/images/`. Check spelling and folder names.
