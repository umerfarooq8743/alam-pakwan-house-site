import type { Metadata } from "next";
import { authorPersonJsonLd } from "@/config/author";
import { BUSINESS } from "@/config/business";
import { FAQS } from "@/data/faqs";
import type { Dish, Service, CateringPackage } from "@/data/types";
import { IMAGES, type ImageKey } from "@/data/images";
import { PRICE_UNIT_LABELS } from "@/data/types";

export const SITE_URL = BUSINESS.websiteUrl;
export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

const DEFAULT_DESCRIPTION =
  "Wedding, mehndi, birthday, family and corporate catering in Karachi. Biryani, pulao, qorma, karahi, kababs and desserts. Request a quote from Alam Pakwan House.";

export interface PageMetaInput {
  title: string;
  description?: string;
  path: string;
  image?: ImageKey;
  noIndex?: boolean;
}

/** Builds consistent page metadata: title, description, canonical, Open Graph and Twitter cards. */
export function pageMetadata({ title, description = DEFAULT_DESCRIPTION, path, image, noIndex }: PageMetaInput): Metadata {
  const img = image ? IMAGES[image] : null;
  const images = img ? [{ url: img.src, width: img.width, height: img.height, alt: img.alt }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: BUSINESS.name,
      locale: "en_PK",
      url: path,
      title: `${title} | ${BUSINESS.name}`,
      description,
      ...(images ? { images } : {}),
    },
    twitter: { card: "summary_large_image", title: `${title} | ${BUSINESS.name}`, description, ...(img ? { images: [img.src] } : {}) },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* ---------------- JSON-LD ---------------- */

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    url: SITE_URL,
    logo: absoluteUrl("/brand/icon-512.png"),
    email: BUSINESS.email,
    telephone: "+92 333 2202279",
    sameAs: Object.values(BUSINESS.social),
  };
}

/** Food establishment / caterer. No ratings or reviews: none are verified. */
export function localBusinessJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": ["FoodEstablishment", "LocalBusiness"],
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: SITE_URL,
    image: absoluteUrl("/brand/og-default.jpg"),
    logo: absoluteUrl("/brand/icon-512.png"),
    telephone: "+92 333 2202279",
    email: BUSINESS.email,
    servesCuisine: ["Pakistani", "Mughlai", "BBQ"],
    priceRange: "On quotation",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: `${BUSINESS.address.area}, ${BUSINESS.address.city}`,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: BUSINESS.geo.lat, longitude: BUSINESS.geo.lng },
    hasMap: BUSINESS.mapUrl,
    openingHours: BUSINESS.hours.schema,
    areaServed: { "@type": "City", name: "Karachi" },
    hasMenu: absoluteUrl("/menu"),
    sameAs: Object.values(BUSINESS.social),
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BUSINESS.name,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
    creator: authorPersonJsonLd(),
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/menu?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function menuJsonLd(sections: { name: string; dishes: Dish[] }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${BUSINESS.name} catering menu`,
    url: absoluteUrl("/menu"),
    hasMenuSection: sections
      .filter((s) => s.dishes.length)
      .map((s) => ({ "@type": "MenuSection", name: s.name, hasMenuItem: s.dishes.map(menuItemJsonLd) })),
  };
}

export function menuItemJsonLd(d: Dish): JsonLd {
  const priced = d.priceOptions.filter((o) => o.price != null);
  return {
    "@type": "MenuItem",
    name: d.name,
    description: d.description,
    url: absoluteUrl(`/menu/${d.slug}`),
    image: absoluteUrl(IMAGES[d.image].src),
    // Offers only when a real price is set. Otherwise the item is sold on quotation.
    ...(priced.length
      ? { offers: priced.map((o) => ({ "@type": "Offer", price: o.price, priceCurrency: "PKR", description: PRICE_UNIT_LABELS[o.unit] })) }
      : {}),
  };
}

export function serviceJsonLd(s: Service): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: s.title,
    name: `${s.title} in Karachi`,
    description: s.shortDescription,
    url: absoluteUrl(`/services/${s.slug}`),
    image: absoluteUrl(IMAGES[s.image].src),
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "City", name: "Karachi" },
  };
}

export function packageJsonLd(p: CateringPackage): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Catering package",
    name: p.name,
    description: p.description,
    url: absoluteUrl(`/packages/${p.slug}`),
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "City", name: "Karachi" },
  };
}

export function faqJsonLd(faqs = FAQS): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}
