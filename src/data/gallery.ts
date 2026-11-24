import type { GalleryItem } from "./types";

/**
 * Gallery from the original project (seed.ts + menuCatalog.ts). All photos are
 * licensed representative images, not photos of the business's own events.
 */
const G: [image: GalleryItem["image"], title: string, category: GalleryItem["category"]][] = [
  ["hero-biryani-pan", "Biryani", "Food"],
  ["seekh-kabab", "Kababs", "Food"],
  ["buffet-chafing", "Buffet service", "Event setups"],
  ["karahi", "Karahi", "Food"],
  ["qorma", "Qorma with rice", "Food"],
  ["buffet-domes", "Buffet presentation", "Event setups"],
  ["bbq-grill", "From the grill", "Food"],
  ["sweets-display", "Traditional sweets", "Food"],
  ["buffet-meats", "Grills on the buffet", "Event setups"],
  ["pulao-bowl", "Chicken pulao", "Food"],
  ["biryani-handi", "Biryani in a clay handi", "Food"],
  ["biryani-spread", "Biryani spread", "Food"],
  ["bbq-platter", "BBQ platter", "Food"],
  ["snack-platter", "Iftar snack platter", "Food"],
  ["malai-boti", "From the grill", "Food"],
  ["jalebi-stall", "Fresh jalebi", "Food"],
  ["fried-platter", "Fried favourites", "Food"],
  ["biryani-sides", "Biryani with sides", "Food"],
  ["fresh-juices", "Fresh juices", "Food"],
  ["haleem", "Haleem", "Food"],
  ["zarda", "Zarda", "Food"],
  ["kheer", "Kheer", "Food"],
  ["buffet-line", "Warm-lit buffet line", "Event setups"],
  ["table-spread", "A full table spread", "Event setups"],
];

export const GALLERY: GalleryItem[] = G.map(([image, title, category], i) => ({ id: `g-${i + 1}-${image}`, image, title, category }));
