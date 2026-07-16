/**
 * Resolves restaurant content images from `assets/images/`.
 * Drop files into that folder and reference them by relative path in config.
 *
 * @example restaurantImage('hero.jpg')
 * @example restaurantImage('dishes/osso-buco.jpg')
 */
const imageModules = import.meta.glob('./images/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

function normalizeImagePath(relativePath: string): string {
  return relativePath.replace(/\\/g, '/').replace(/^\//, '')
}

export function restaurantImage(relativePath: string): string {
  if (/^https?:\/\//i.test(relativePath)) {
    return relativePath
  }

  const normalized = normalizeImagePath(relativePath)
  const key = `./images/${normalized}`
  const url = imageModules[key]

  if (!url) {
    const available = Object.keys(imageModules)
      .map((entry) => entry.replace('./images/', ''))
      .join(', ')
    throw new Error(
      `Restaurant image not found: "${normalized}". Available: ${available || '(none)'}`,
    )
  }

  return url
}

/** Lists bundled image paths — useful for tooling and validation. */
export function listRestaurantImages(): string[] {
  return Object.keys(imageModules).map((key) => key.replace('./images/', ''))
}
