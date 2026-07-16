/**
 * Restaurant Kit Starter — free tier with core sections and Kit Core primitives.
 * Upgrade to Pro for table scene, menu rails, and reservation sheet.
 */

export { restaurantConfig, restaurantTheme } from "./config";
export { restaurantAssets } from "./assets";
export { listRestaurantImages, restaurantImage } from "./assets";
export { RestaurantHomePage } from "./RestaurantHomePage";
export type { RestaurantHomePageProps } from "./RestaurantHomePage";
export {
  MenuCardBook,
  MenuCardChapter,
  MenuCardCover,
  StarterHero,
  RestaurantHero,
  RestaurantFooter,
} from "./components";
export type {
  MenuCardBookProps,
  MenuCardChapterProps,
  MenuCardCoverProps,
  StarterHeroProps,
  RestaurantHeroProps,
  RestaurantFooterProps,
  RestaurantFooterLink,
} from "./components";

export { useMenuChapterSpy } from "./hooks/useMenuChapterSpy";

export {
  AboutSection,
  ContactSection,
  FeaturedDishesSection,
  FromTheKitchenSection,
  GallerySection,
  MenuShowcaseSection,
  TestimonialsSection,
} from "./sections";
export type {
  AboutSectionProps,
  ContactSectionProps,
  FeaturedDishesSectionProps,
  FromTheKitchenSectionProps,
  GallerySectionProps,
  MenuShowcaseSectionProps,
  TestimonialsSectionProps,
} from "./sections";

export type {
  FeaturedDish,
  GalleryImage,
  MenuCategory,
  MenuItem,
  OpeningHours,
  ReservationFormData,
  RestaurantAddress,
  RestaurantConfig,
} from "./types";
