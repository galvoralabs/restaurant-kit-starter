import { Container } from "../../core/components/kit";
import { formatAddress } from "../../core/utils/format";
import { withNumerals } from "../../core/utils/numeralText";
import type { RestaurantConfig } from "../types";
import {
  formatEstablishedLocation,
  resolveBrandingCopy,
} from "../utils/branding";
import "./restaurant-footer.css";

export interface RestaurantFooterLink {
  label: string;
  href: string;
}

export interface RestaurantFooterProps {
  config: RestaurantConfig;
  links?: RestaurantFooterLink[];
}

function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function socialHref(network: string, value: string): string {
  if (network === "whatsapp") {
    if (/^https?:\/\//i.test(value)) return value;
    return `https://wa.me/${value.replace(/\D/g, "")}`;
  }
  return value;
}

function footerAbout(config: RestaurantConfig): string {
  if (config.description) return config.description;

  return `Seasonal ${config.cuisine.toLowerCase()} cooking and warm hospitality in ${config.address.city}.`;
}

function closingQuote(config: RestaurantConfig): string {
  const quote = config.testimonials?.[0]?.quote;
  if (quote) {
    return quote.length > 110 ? `${quote.slice(0, 107).trimEnd()}…` : quote;
  }
  return "We look forward to welcoming you to our table.";
}

function SocialIcon({ network }: { network: string }) {
  switch (network) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="restaurant-footer__social-icon"
        >
          <path
            fill="currentColor"
            d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm9.75 1.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
          />
        </svg>
      );
    case "facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="restaurant-footer__social-icon"
        >
          <path
            fill="currentColor"
            d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.5-1.5H17V5.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.1H8.2v3h2.7v8h2.6Z"
          />
        </svg>
      );
    case "yelp":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="restaurant-footer__social-icon"
        >
          <path
            fill="currentColor"
            d="M12 2.2 9.8 9.5 3.1 8.3c-.8-.1-1.2.9-.6 1.5l5.2 4.6-3.5 6.2c-.4.7.4 1.4 1 .9l5.8-4.1 5.8 4.1c.6.5 1.4-.2 1-.9l-3.5-6.2 5.2-4.6c.6-.6.2-1.6-.6-1.5l-6.7 1.2L12 2.2Z"
          />
        </svg>
      );
    case "whatsapp":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="restaurant-footer__social-icon"
        >
          <path
            fill="currentColor"
            d="M12 2a10 10 0 0 0-8.7 15l-1.1 4.1 4.2-1.1A10 10 0 1 0 12 2Zm0 2a8 8 0 0 1 6.4 12.7l-.3.5-.9 2.4-2.4-.6-.5.3A8 8 0 1 1 12 4Zm4.1 9.5c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.1-.3.2-.5.1-.2-.1-.9-.3-1.7-1-.6-.6-1.1-1.3-1.2-1.5-.1-.2 0-.3.1-.4l.5-.6c.1-.1.1-.2.2-.3 0-.1 0-.2 0-.3-.1-.1-.5-1.2-.7-1.6-.2-.4-.4-.3-.5-.3h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9 0 1.1.8 2.2.9 2.3.1.2 1.6 2.5 3.9 3.4.5.2.9.4 1.2.5.5.2 1 .2 1.4.1.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1 0-.1-.2-.1-.4-.2Z"
          />
        </svg>
      );
    default:
      return null;
  }
}

/** Editorial closing footer — single menu-back layout, not uneven cards. */
export function RestaurantFooter({
  config,
  links = [],
}: RestaurantFooterProps) {
  const copy = resolveBrandingCopy(config);
  const establishedLocation = formatEstablishedLocation(config);
  const formattedAddress = formatAddress(config.address);
  const aboutText = footerAbout(config);
  const quote = closingQuote(config);
  const quoteAuthor = config.testimonials?.[0]?.author;
  const social = config.social ?? {};
  const socialLinks = [
    ["instagram", social.instagram],
    ["facebook", social.facebook],
    ["yelp", social.yelp],
    ["whatsapp", social.whatsapp],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  const hoursEntries = Object.entries(config.openingHours);

  return (
    <footer className="restaurant-footer" aria-label="Site footer">
      <div className="restaurant-footer__glow" aria-hidden="true" />
      <div className="restaurant-footer__linen" aria-hidden="true" />

      <Container className="restaurant-footer__container">
        <div className="restaurant-footer__farewell">
          <p className="restaurant-footer__kicker">{copy.footerKicker}</p>
          <blockquote className="restaurant-footer__quote">
            <p>&ldquo;{quote}&rdquo;</p>
            {quoteAuthor && (
              <cite className="restaurant-footer__quote-author">
                — {quoteAuthor}
              </cite>
            )}
          </blockquote>
          <div className="restaurant-footer__rule" aria-hidden="true">
            <span className="restaurant-footer__rule-line" />
            <span className="restaurant-footer__rule-diamond">◆</span>
            <span className="restaurant-footer__rule-line" />
          </div>
        </div>

        <div className="restaurant-footer__slab">
          <section className="restaurant-footer__col restaurant-footer__col--brand">
            <a href="#" className="restaurant-footer__name">
              {config.restaurantName}
            </a>
            {config.tagline && (
              <p className="restaurant-footer__tagline">{config.tagline}</p>
            )}
            <p className="restaurant-footer__about">{aboutText}</p>
            <p className="restaurant-footer__est">{establishedLocation}</p>
          </section>

          <section className="restaurant-footer__col restaurant-footer__col--visit">
            <h2 className="restaurant-footer__col-title">Visit &amp; Hours</h2>
            <address className="restaurant-footer__address not-italic">
              {withNumerals(formattedAddress)}
            </address>
            <div className="restaurant-footer__contact-row">
              <a href={phoneHref(config.phone)}>{config.phone}</a>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${config.email}`}>Email</a>
              {config.mapUrl && (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={config.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Map
                  </a>
                </>
              )}
            </div>
            <dl className="restaurant-footer__hours">
              {hoursEntries.map(([day, time]) => (
                <div key={day} className="restaurant-footer__hours-row">
                  <dt>{day}</dt>
                  <dd>{time}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="restaurant-footer__col restaurant-footer__col--links">
            <h2 className="restaurant-footer__col-title">Explore</h2>
            {links.length > 0 && (
              <nav className="restaurant-footer__nav" aria-label="Footer">
                {links.map((link) => (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </nav>
            )}
            {socialLinks.length > 0 && (
              <div className="restaurant-footer__social">
                {socialLinks.map(([network, url]) => (
                  <a
                    key={network}
                    href={socialHref(network, url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="restaurant-footer__social-link"
                    aria-label={network}
                  >
                    <SocialIcon network={network} />
                  </a>
                ))}
              </div>
            )}
            <a href="#contact" className="restaurant-footer__reserve">
              {copy.contactCta}
            </a>
          </section>
        </div>

        <div className="restaurant-footer__bar">
          <p>
            &copy; {new Date().getFullYear()} {config.restaurantName}
          </p>
          <p className="restaurant-footer__bar-note">{copy.footerSignOff}</p>
        </div>
      </Container>
    </footer>
  );
}
