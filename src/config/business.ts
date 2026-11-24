/**
 * Single source of truth for business contact details.
 *
 * Values come from the original Alam Pakwan House project
 * (server/src/lib/defaultSettings.ts), which took them from the business's
 * previous website, Google listing and Instagram.
 *
 * - Never copy these values into components; import `BUSINESS` instead.
 * - A value set to `null` is unknown and is hidden on the site. Fill it in here
 *   once the owner confirms it.
 * - `pendingConfirmation` lists details the original project asked the owner
 *   to confirm. They are shown, but kept in one list so they are easy to review.
 */
export const BUSINESS = {
  name: "Alam Pakwan House",
  legalName: "Alam Pakwan House",
  tagline: "Traditional taste, prepared with care",
  positioning: "Premium Catering & Hospitality Experience",
  description:
    "Traditional Pakistani catering from Malir, Karachi: biryani, pulao, qorma, kababs and desserts for weddings, family gatherings and events.",

  /** Display format. */
  phone: "0333 2202279",
  /** International format, digits only, used for wa.me links. */
  whatsapp: "923332202279",
  email: "s.m.tariqimam8743@gmail.com",

  address: {
    street: "RCD Road, near Beza Masjid, S-2 Saudabad",
    area: "Malir",
    city: "Karachi",
    postalCode: "75080",
    region: "Sindh",
    country: "PK",
    full: "RCD Road, near Beza Masjid, S-2 Saudabad, Malir, Karachi 75080",
    plusCode: "V5XX+JC7",
  },
  geo: { lat: 24.8990625, lng: 67.1985625 },
  mapUrl: "https://www.google.com/maps/search/?api=1&query=24.8990625,67.1985625",

  hours: {
    label: "Daily, 12 PM – 11 PM",
    /** schema.org openingHours format. */
    schema: "Mo-Su 12:00-23:00",
  },
  serviceArea: "Events across Karachi. Delivery area confirmed per booking.",

  /** Unknown. Set a year here to show "Serving Karachi since …". */
  foundedYear: null as number | null,

  social: {
    instagram: "https://www.instagram.com/alampakwanhouse_official/",
    facebook: "https://www.facebook.com/alampakwnhouse.393/",
    youtube: "https://www.youtube.com/@alampakwanhouse",
  },

  /** Production URL. Override with NEXT_PUBLIC_SITE_URL on Vercel. */
  websiteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://alam-pakwan-house.vercel.app").replace(/\/$/, ""),

  whatsappGreeting: "Assalam o Alaikum! I would like to ask about catering for an event.",
  pricingNote: "Prices depend on guest count, menu and date. Request a quote for an exact figure.",

  pendingConfirmation: ["Combined address line", "Opening hours", "Package contents", "Founding year", "Dishes flagged for review"],
} as const;

export type Business = typeof BUSINESS;

export const telHref = (phone: string = BUSINESS.phone) => {
  const digits = phone.replace(/[^\d+]/g, "");
  // Local Pakistani mobile (03xx…) → +92 3xx…
  const intl = digits.startsWith("0") ? `+92${digits.slice(1)}` : digits.startsWith("+") ? digits : `+${digits}`;
  return `tel:${intl}`;
};

export const mailHref = (subject?: string, email: string = BUSINESS.email) =>
  `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
