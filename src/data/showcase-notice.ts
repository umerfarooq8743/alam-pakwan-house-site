import { author, getAuthorProfile } from "@/config/author";
import { AuthorProfileKind } from "@/data/types";

/**
 * What this website is, said once and reused everywhere it needs saying
 * (notice bar, header, hero, CTA band, FAQ, contact page). The whole site —
 * catering pages and the business platform — is a showcase of work by the
 * author, so "Get a site like this" goes to the author's contact, not the
 * kitchen's WhatsApp.
 */
export const SHOWCASE_CONTACT_HREF = `${getAuthorProfile(AuthorProfileKind.Portfolio).href}/#contact`;

export const showcaseNotice = {
  label: "Showcase",
  /** One line for the bar at the top of every page. */
  short: `This is a showcase of a catering website and business platform built by ${author.name} — explore every page, menu and platform screen freely. No sign-up or login needed.`,
  /** Shorter line for small screens. */
  compact: "A showcase — explore freely, no login needed.",
  /** One line under the hero actions. */
  hero: "A showcase website and platform — explore freely, no sign-up or login needed.",
  body: `This website is a showcase, built by ${author.name}, of a catering website together with the business platform behind it. Explore every page, the menu and all 22 platform modules and screens in as much detail as you like — there is nothing to sign up for or log in to. If you want a website and platform like this for your business, get in touch with ${author.name}.`,
  cta: { label: "Get a site like this", href: SHOWCASE_CONTACT_HREF },
} as const;
