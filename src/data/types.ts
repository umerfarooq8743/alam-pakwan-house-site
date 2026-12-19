import type { ImageKey } from "./images";

/**
 * Content status.
 *  - "confirmed": listed by the business itself (old website / Instagram).
 *  - "review":    published in the original project but flagged "needs review"
 *                 by the owner. Shown, but listed in README for confirmation.
 */
export type ContentStatus = "confirmed" | "review";

/** Selling units from the original project (shared/constants.ts). */
export const PRICE_UNITS = [
  "per_person",
  "per_kg",
  "per_deg",
  "per_tray",
  "per_dozen",
  "per_piece",
  "per_plate",
  "custom_quote",
  "per_half_deg",
  "per_litre",
  "per_glass",
  "per_cup",
  "per_jug",
  "per_box",
  "per_platter",
] as const;
export type PriceUnit = (typeof PRICE_UNITS)[number];

export const PRICE_UNIT_LABELS: Record<PriceUnit, string> = {
  per_person: "per person",
  per_kg: "per kg",
  per_deg: "per deg",
  per_tray: "per tray",
  per_dozen: "per dozen",
  per_piece: "per piece",
  per_plate: "per plate",
  custom_quote: "on quotation",
  per_half_deg: "per half deg",
  per_litre: "per litre",
  per_glass: "per glass",
  per_cup: "per cup",
  per_jug: "per jug",
  per_box: "per box",
  per_platter: "per platter",
};

export const UNIT_SHORT: Record<PriceUnit, string> = {
  per_person: "person",
  per_kg: "kg",
  per_deg: "deg",
  per_tray: "tray",
  per_dozen: "dozen",
  per_piece: "piece",
  per_plate: "plate",
  custom_quote: "lot",
  per_half_deg: "half deg",
  per_litre: "litre",
  per_glass: "glass",
  per_cup: "cup",
  per_jug: "jug",
  per_box: "box",
  per_platter: "platter",
};

/** A price option. `price: null` means "on quotation". No real prices are known. */
export interface PriceOption {
  unit: Exclude<PriceUnit, "custom_quote">;
  price: number | null;
}

export interface MenuCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: ImageKey;
}

export interface Dish {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  description: string;
  image: ImageKey;
  priceOptions: PriceOption[];
  featured: boolean;
  status: ContentStatus;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string[];
  highlights: string[];
  image: ImageKey;
  seoTitle?: string;
}

export type PackagePriceBasis = "per_person" | "per_event" | "custom_quote";

export interface CateringPackage {
  id: string;
  slug: string;
  name: string;
  description: string;
  dishIds: string[];
  serviceIds: string[];
  inclusions: string[];
  /** Optional extras the customer can ask for. Only dishes from the menu. */
  addOnDishIds: string[];
  priceBasis: PackagePriceBasis;
  price: number | null;
  image: ImageKey;
  featured: boolean;
  status: ContentStatus;
}

export const GALLERY_CATEGORIES = ["Food", "Event setups"] as const;
export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image: ImageKey;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  eventType?: string;
  /** Must be true (owner has permission and the review is genuine) to be shown. */
  verified: boolean;
}

export type FaqTopic = "Ordering" | "Menu & packages" | "Quotations & payment" | "Contact" | "Business platform";

export interface Faq {
  id: string;
  question: string;
  answer: string;
  topic: FaqTopic;
  /** "source": copied from the original project's published FAQs. "docs": written from its documentation. */
  origin: "source" | "docs";
}

/* ── Author credit ──────────────────────────────────────────────────────────
 * Shared by the footer, the business platform page, page metadata, structured data and
 * /humans.txt. The values live in `src/config/author.ts`. */

/**
 * Kinds of author profile. A const object plus a matching union type: it reads
 * and narrows like an enum, but it is erasable TypeScript (no `enum` emit).
 */
export const AuthorProfileKind = {
  Portfolio: "portfolio",
  GitHub: "github",
  LinkedIn: "linkedin",
} as const;

export type AuthorProfileKind = (typeof AuthorProfileKind)[keyof typeof AuthorProfileKind];

export interface AuthorProfile {
  readonly kind: AuthorProfileKind;
  /** Network name shown to visitors, e.g. "GitHub". */
  readonly label: string;
  /** Username or host, shown under the label. */
  readonly handle: string;
  /** Absolute https URL. */
  readonly href: string;
}

export interface Author {
  readonly name: string;
  readonly role: string;
  /** Completes "…a full-stack software engineer who …". */
  readonly focus: string;
  /** Display order. The portfolio comes first. */
  readonly profiles: readonly AuthorProfile[];
}
