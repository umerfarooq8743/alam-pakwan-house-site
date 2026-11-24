import type { Service } from "./types";

/** Event services, verbatim from the original project's seed (server/src/scripts/seed.ts). */
export const SERVICES: Service[] = [
  {
    id: "svc-wedding",
    slug: "wedding-catering",
    title: "Wedding Catering",
    shortDescription: "Barat and walima menus planned around your guest list, your family’s favourites and the flow of the evening.",
    description: [
      "A wedding meal is remembered long after the day. We sit down with your family to plan a menu that suits the function, from a classic biryani-and-qorma barat to a fuller walima spread, and advise quantities based on your guest count, so every table is served well.",
      "Tell us about the venue, timing and number of guests, and we will prepare a tailored quotation.",
    ],
    highlights: ["Barat and walima menus", "Quantities planned for your guest count", "Biryani, qorma, kababs and desserts", "Tailored quotation for your date"],
    image: "biryani-festive",
    seoTitle: "Wedding Catering in Karachi",
  },
  {
    id: "svc-mehndi",
    slug: "mehndi-mayun-dholki",
    title: "Mehndi, Mayun & Dholki",
    shortDescription: "Festive, flavour-forward food for the colourful nights before the wedding.",
    description: [
      "Mehndi and mayun nights call for food that keeps the celebration going. We put together menus that are easy to serve to a lively crowd (fragrant pulao or biryani, karahi, kababs and something sweet) planned around the size and timing of your event.",
    ],
    highlights: ["Menus for mehndi, mayun and dholki", "Festive favourites, easy to serve", "Planned around your timings"],
    image: "buffet-line",
    seoTitle: "Mehndi & Mayun Catering in Karachi",
  },
  {
    id: "svc-birthday",
    slug: "birthday-celebrations",
    title: "Birthday Celebrations",
    shortDescription: "Birthday menus that please everyone at the table, from the children to the grandparents.",
    description: [
      "Whether it is a first birthday or a milestone celebration at home, we help you choose dishes that suit your guests and your budget, and prepare them fresh for the day.",
    ],
    highlights: ["Menus for home and hall parties", "Crowd-pleasing biryani, karahi and desserts", "Flexible quantities"],
    image: "table-spread",
    seoTitle: "Birthday Party Catering in Karachi",
  },
  {
    id: "svc-family",
    slug: "family-gatherings-dawats",
    title: "Family Gatherings & Dawats",
    shortDescription: "Anniversaries, engagements, Eid and Sunday dawats: home-style food without the work of cooking for a crowd.",
    description: [
      "Hosting family should be a pleasure, not a week in the kitchen. Tell us how many are coming and what your family loves, and we will prepare a dawat menu you can serve with pride, from a single deg of biryani to a complete spread.",
    ],
    highlights: ["Anniversaries, engagements and Eid", "From a single deg to a full spread", "Home-style taste"],
    image: "thali",
    seoTitle: "Dawat & Family Event Catering in Karachi",
  },
  {
    id: "svc-corporate",
    slug: "corporate-office-events",
    title: "Corporate & Office Events",
    shortDescription: "Reliable catering for office lunches, meetings, team celebrations and company events.",
    description: [
      "For offices and organisations we offer straightforward catering for lunches, meetings, team celebrations and larger company events. Share your headcount, schedule and any dietary needs, and we will propose a menu and quotation.",
    ],
    highlights: ["Office lunches and team events", "Menus planned around your headcount", "Clear quotations"],
    image: "buffet-chafing",
    seoTitle: "Corporate & Office Catering in Karachi",
  },
  {
    id: "svc-religious",
    slug: "religious-gatherings-custom-orders",
    title: "Religious Gatherings & Custom Orders",
    shortDescription: "Milad, Quran khwani, iftar, niaz and any occasion that needs food made with care.",
    description: [
      "For religious gatherings and special occasions, we prepare food in the quantities you need: deg orders, packed portions or a served meal. Let us know the occasion and number of people, and we will plan the rest with you.",
    ],
    highlights: ["Milad, Quran khwani, iftar and niaz", "Deg orders and custom quantities", "Planned with you"],
    image: "curry-pot",
    seoTitle: "Deg Orders, Milad & Iftar Catering in Karachi",
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const serviceById = (id: string) => SERVICES.find((s) => s.id === id);
