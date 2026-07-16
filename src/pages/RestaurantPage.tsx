import { useEffect, useMemo } from "react";
import type { AnimationLevel } from "../core/types";
import { AnimationProvider } from "../core/contexts/AnimationProvider";
import { CTABlock, Footer } from "../core/components/kit";
import { MobileNavbarBar, Navbar } from "../core/components/kit/Navbar";
import {
  RestaurantHomePage,
  StarterHero,
  restaurantConfig,
  restaurantTheme,
} from "../restaurant";
import { resolveBrandingCopy } from "../restaurant/utils/branding";
import { useMenuChapterSpy } from "../restaurant/hooks/useMenuChapterSpy";
import { ThemeProvider } from "../core/theme";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

const MENU_CHAPTERS = ["menu", "gallery", "about", "contact"] as const;

/**
 * Restaurant Kit Starter — clean Kit Core layout.
 * Upgrade to Pro for the table scene, menu book rails, and reservation sheet.
 */
export function RestaurantPage() {
  const config = restaurantConfig;
  const copy = resolveBrandingCopy(config);
  const animationLevel = (config.settings?.animationLevel ?? "premium") as AnimationLevel;
  const activeChapter = useMenuChapterSpy(MENU_CHAPTERS);

  const links = useMemo(
    () =>
      navLinks.map((link) => ({
        ...link,
        active: activeChapter != null && link.href === `#${activeChapter}`,
      })),
    [activeChapter],
  );

  const footerLinks = useMemo(
    () => navLinks.map(({ label, href }) => ({ label, href })),
    [],
  );

  useEffect(() => {
    document.title = `${config.restaurantName} | ${config.tagline ?? config.cuisine}`

    const description =
      config.description?.split('.').find((s) => s.trim().length > 0)?.trim() ??
      config.tagline
    if (description) {
      const content = description.endsWith('.') ? description : `${description}.`
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('name', 'description')
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', content.slice(0, 160))
    }
  }, [config.restaurantName, config.tagline, config.cuisine, config.description]);

  return (
    <ThemeProvider config={restaurantTheme}>
      <AnimationProvider level={animationLevel}>
        <div className="min-h-screen bg-background text-on-surface antialiased">
          <Navbar
            brand={config.restaurantName}
            links={links}
            ctaLabel="Contact"
            ctaHref="#contact"
          />
          <MobileNavbarBar
            brand={config.restaurantName}
            links={links}
            ctaLabel="Contact"
            ctaHref="#contact"
          />

          <main>
            <StarterHero config={config} />
            <RestaurantHomePage config={config} />
            <CTABlock
              headline="Ready to join us?"
              subheadline={copy.footerSignOff}
              primaryAction={{ label: copy.contactCta, href: "#contact" }}
              secondaryAction={{ label: copy.heroSecondaryCta, href: "#menu" }}
            />
          </main>

          <Footer
            brand={config.restaurantName}
            tagline={config.tagline}
            links={footerLinks}
          />
        </div>
      </AnimationProvider>
    </ThemeProvider>
  );
}
