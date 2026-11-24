import type { MenuCategory } from "./types";

/** From server/src/scripts/menuCatalog.ts in the original project. */
export const MENU_CATEGORIES: MenuCategory[] = [
  { id: "cat-biryani", slug: "biryani-rice", name: "Biryani & Rice", description: "Deg-cooked biryani and pulao, the heart of every Karachi celebration.", image: "biryani-handi" },
  { id: "cat-karahi", slug: "handi-karahi", name: "Handi & Karahi", description: "Karahi and handi dishes cooked to order.", image: "karahi" },
  { id: "cat-curries", slug: "traditional-curries", name: "Traditional Curries", description: "Slow-cooked qorma, nihari, haleem and classic salans.", image: "qorma" },
  { id: "cat-bbq", slug: "bbq-kababs", name: "BBQ & Kababs", description: "Kababs, tikka and boti from the grill.", image: "bbq-platter" },
  { id: "cat-fried", slug: "fried-items-snacks", name: "Fried Items & Snacks", description: "Samosas, pakoras, broast and fried fish for iftar, hi-tea and starters.", image: "snack-platter" },
  { id: "cat-breads", slug: "breads", name: "Breads", description: "Fresh breads to go with curries and karahi.", image: "naan" },
  { id: "cat-desserts", slug: "desserts", name: "Desserts", description: "Halwa, kheer, zarda and traditional sweets to finish the meal.", image: "sweets-display" },
  { id: "cat-sides", slug: "sides-salads", name: "Sides & Salads", description: "Raita, salad and accompaniments.", image: "raita" },
  { id: "cat-beverages", slug: "beverages", name: "Beverages", description: "Chai, coffee, fresh juices and refreshing drinks for your guests.", image: "fresh-juices" },
  { id: "cat-chaat", slug: "chaat-starters", name: "Chaat & Starters", description: "Chana chaat, papri chaat, dahi chaat and fruit chaat: tangy, fresh starters for any event.", image: "papri-chaat" },
];

export const categoryById = (id: string) => MENU_CATEGORIES.find((c) => c.id === id);
export const categoryBySlug = (slug: string) => MENU_CATEGORIES.find((c) => c.slug === slug);
