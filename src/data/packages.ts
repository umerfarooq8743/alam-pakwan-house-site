import type { CateringPackage } from "./types";

/**
 * Quotation-only packages from the original project's seed.
 * The source defines no add-ons, so `addOnDishIds` is empty: the site invites
 * customers to ask about extras instead. Add menu dish IDs here when confirmed.
 */
const INCLUSIONS = ["Dishes can be swapped or added on request", "Quantities planned with you for your guest count"];

export const PACKAGES: CateringPackage[] = [
  {
    id: "pkg-shaadi-dawat",
    slug: "shaadi-dawat",
    name: "Shaadi Dawat",
    description:
      "A classic wedding menu built around our biryani and beef qorma, with kababs and dessert. Every dish and quantity can be adjusted for your function.",
    dishIds: ["dish-chicken-biryani", "dish-beef-qorma", "dish-kababs", "dish-kheer", "dish-raita-salad"],
    serviceIds: ["svc-wedding", "svc-mehndi"],
    inclusions: INCLUSIONS,
    addOnDishIds: [],
    priceBasis: "custom_quote",
    price: null,
    image: "biryani-bowl",
    featured: true,
    status: "review",
  },
  {
    id: "pkg-family-dawat",
    slug: "family-dawat",
    name: "Family Dawat",
    description:
      "A warm, home-style spread for family gatherings and celebrations: pulao, karahi and halwa, planned for your number of guests.",
    dishIds: ["dish-chicken-pulao", "dish-chicken-karahi", "dish-halwa", "dish-raita-salad"],
    serviceIds: ["svc-family", "svc-birthday"],
    inclusions: INCLUSIONS,
    addOnDishIds: [],
    priceBasis: "custom_quote",
    price: null,
    image: "mutton-karahi",
    featured: false,
    status: "review",
  },
  {
    id: "pkg-office-lunch",
    slug: "office-lunch",
    name: "Office Lunch",
    description: "A simple, satisfying lunch for offices and meetings. Tell us your headcount and schedule for a quotation.",
    dishIds: ["dish-chicken-biryani", "dish-raita-salad", "dish-kheer"],
    serviceIds: ["svc-corporate"],
    inclusions: INCLUSIONS,
    addOnDishIds: [],
    priceBasis: "custom_quote",
    price: null,
    image: "biryani-classic",
    featured: false,
    status: "review",
  },
];

export const packageBySlug = (slug: string) => PACKAGES.find((p) => p.slug === slug);
export const packagesForService = (serviceId: string) => PACKAGES.filter((p) => p.serviceIds.includes(serviceId));
export const packagesWithDish = (dishId: string) => PACKAGES.filter((p) => p.dishIds.includes(dishId));
