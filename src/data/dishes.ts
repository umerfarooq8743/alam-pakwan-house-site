import { slugify } from "@/lib/slug";
import type { ImageKey } from "./images";
import type { Dish, PriceOption } from "./types";

/**
 * Menu, from the original project (server/src/scripts/seed.ts + menuCatalog.ts).
 *
 * No prices exist in the source: every price is `null` ("on quotation").
 * To publish a price, set `price` on the relevant option (whole PKR).
 *
 * status "confirmed" = one of the 8 dishes the business already advertises.
 * status "review"    = published in the original menu but flagged for owner review.
 */
type Unit = PriceOption["unit"];

function dish(
  name: string,
  categoryId: string,
  description: string,
  image: ImageKey,
  units: Unit[],
  opts: { featured?: boolean; confirmed?: boolean } = {},
): Dish {
  const slug = slugify(name);
  return {
    id: `dish-${slug}`,
    slug,
    name,
    categoryId,
    description,
    image,
    priceOptions: units.map((unit) => ({ unit, price: null })),
    featured: !!opts.featured,
    status: opts.confirmed ? "confirmed" : "review",
  };
}

const C = { confirmed: true } as const;
const F = { featured: true, confirmed: true } as const;

export const DISHES: Dish[] = [
  // Biryani & Rice
  dish("Chicken Biryani", "cat-biryani", "Long-grain rice layered with spiced chicken and cooked in the deg: fragrant, colourful and one of our signature dishes.", "biryani-plate", ["per_kg", "per_deg", "per_half_deg"], F),
  dish("Mutton Biryani", "cat-biryani", "Biryani prepared with tender mutton and whole spices.", "biryani-platter", ["per_kg", "per_deg"]),
  dish("Sindhi Biryani", "cat-biryani", "Spicy, tangy Sindhi-style biryani with potatoes, plums and fresh herbs.", "biryani-sindhi", ["per_kg", "per_deg"]),
  dish("Matka Biryani", "cat-biryani", "Biryani sealed and served in clay matkas, a memorable way to serve guests.", "biryani-matka", ["per_piece", "per_kg"]),
  dish("Chicken Pulao", "cat-biryani", "Gently spiced yakhni pulao with tender chicken, cooked in its own stock for a lighter, aromatic rice dish.", "pulao-bowl", ["per_kg", "per_deg"], F),
  dish("Mutton Pulao", "cat-biryani", "Aromatic yakhni pulao with mutton, a favourite for walima and family dawats.", "pulao-plate", ["per_kg", "per_deg"]),
  // Handi & Karahi
  dish("Chicken Karahi", "cat-karahi", "Chicken cooked in the karahi with tomatoes, green chillies, ginger and fresh coriander.", "karahi", ["per_kg"], F),
  dish("Mutton Karahi", "cat-karahi", "Mutton cooked karahi-style with tomatoes, green chillies and black pepper.", "mutton-karahi", ["per_kg"]),
  dish("Chicken Makhni Handi", "cat-karahi", "Chicken in a rich, buttery tomato gravy finished with cream.", "chicken-makhni", ["per_kg"]),
  dish("Chicken Handi", "cat-karahi", "Chicken cooked in a handi with tomatoes, yoghurt and spices, finished with fresh ginger and coriander.", "chicken-handi", ["per_kg"]),
  dish("Mutton Handi", "cat-karahi", "Tender mutton slow-cooked in a handi in a rich, spiced gravy.", "mutton-handi", ["per_kg"]),
  // Traditional Curries
  dish("Beef Qorma", "cat-curries", "Beef slow-cooked in a rich qorma gravy of fried onions, yoghurt and whole spices: a classic for wedding menus.", "qorma", ["per_kg", "per_deg"], F),
  dish("Chicken Qorma", "cat-curries", "Chicken in a rich qorma gravy with fried onions and yoghurt.", "chicken-curry", ["per_kg", "per_deg"]),
  dish("Nihari", "cat-curries", "Slow-cooked nihari with its classic garnishes of ginger, green chilli and lemon.", "nihari", ["per_kg", "per_deg"]),
  dish("Haleem", "cat-curries", "Haleem cooked slowly with wheat, lentils and meat, topped with fried onions.", "haleem", ["per_kg", "per_deg"]),
  dish("Daal", "cat-curries", "Home-style daal, mash or chana, tempered with garlic and cumin.", "dal-bowls", ["per_kg"]),
  dish("Achar Gosht", "cat-curries", "Meat cooked with pickling spices: tangy, spicy and full of flavour.", "achar-gosht", ["per_kg", "per_deg"]),
  dish("Aloo Gosht", "cat-curries", "Home-style meat and potato salan, a desi favourite.", "aloo-gosht", ["per_kg", "per_deg"]),
  // BBQ & Kababs
  dish("Kababs", "cat-bbq", "Our kababs, prepared fresh for your event. Ask us about the kabab options available for your menu.", "seekh-kabab", ["per_piece", "per_dozen"], F),
  dish("Seekh Kabab", "cat-bbq", "Minced meat seekh kababs from the grill.", "bbq-grill", ["per_piece", "per_dozen"]),
  dish("Chicken Tikka", "cat-bbq", "Marinated chicken tikka, chargrilled.", "chicken-tikka-leg", ["per_piece"]),
  dish("Malai Boti", "cat-bbq", "Creamy, mildly spiced chicken boti from the grill.", "malai-boti", ["per_kg", "per_platter"]),
  dish("Bihari Boti", "cat-bbq", "Tender beef boti in a smoky Bihari marinade.", "bihari-boti", ["per_kg", "per_platter"]),
  dish("Hariyali Tikka", "cat-bbq", "Chicken tikka in a green marinade of mint and coriander.", "hariyali-tikka", ["per_piece", "per_kg"]),
  dish("Mixed BBQ Platter", "cat-bbq", "A platter of assorted kababs, tikka and boti, great as a centrepiece.", "bbq-platter", ["per_platter"]),
  dish("Tandoori Chicken", "cat-bbq", "Whole chicken marinated in yoghurt and tandoori spices, roasted until smoky.", "tandoori-chicken", ["per_piece"]),
  // Fried Items & Snacks
  dish("Samosa", "cat-fried", "Golden, crisp samosas with a spiced filling, served with chutney.", "samosa", ["per_piece", "per_dozen"]),
  dish("Chicken Samosa", "cat-fried", "Crisp samosas filled with spiced chicken.", "samosa-tray", ["per_piece", "per_dozen"]),
  dish("Vegetable Pakora", "cat-fried", "Crispy gram-flour pakoras with onion, potato and spinach.", "pakora-veg", ["per_kg"]),
  dish("Chicken Pakora", "cat-fried", "Spiced chicken pieces fried in a crisp gram-flour batter.", "pakora-chicken", ["per_kg"]),
  dish("Chicken Broast", "cat-fried", "Crispy, juicy fried chicken pieces.", "chicken-broast", ["per_piece"]),
  dish("Fried Fish", "cat-fried", "Golden fried fish in a spiced coating, served with chutney.", "fried-fish", ["per_kg"]),
  dish("Masala Fish Fry", "cat-fried", "Fish fried with a bold masala crust and fresh herbs.", "masala-fish", ["per_kg"]),
  dish("Iftar Snack Platter", "cat-fried", "Samosas, pakoras and other fried favourites on one platter, ideal for iftar and hi-tea.", "snack-platter", ["per_platter"]),
  // Breads
  dish("Naan", "cat-breads", "Fresh naan, baked to go with karahi, qorma and BBQ.", "naan", ["per_piece", "per_dozen"]),
  dish("Paratha", "cat-breads", "Flaky, layered paratha cooked on the tawa.", "paratha", ["per_piece", "per_dozen"]),
  dish("Aloo Paratha", "cat-breads", "Paratha stuffed with spiced potato, great for nashta and brunch events.", "aloo-paratha", ["per_piece", "per_dozen"]),
  // Desserts
  dish("Halwa", "cat-desserts", "Traditional halwa, rich with ghee: a sweet ending for any dawat. Ask us about the varieties available.", "gajar-halwa", ["per_kg"], F),
  dish("Kheer", "cat-desserts", "Creamy rice kheer, slow-cooked in milk and finished with cardamom.", "kheer", ["per_kg", "per_person"], C),
  dish("Zarda", "cat-desserts", "Sweet saffron rice with dry fruit.", "zarda", ["per_kg", "per_deg"]),
  dish("Gulab Jamun", "cat-desserts", "Soft gulab jamun in sugar syrup.", "gulab-jamun", ["per_piece", "per_kg"]),
  dish("Jalebi", "cat-desserts", "Crisp, syrupy jalebi.", "jalebi", ["per_kg"]),
  dish("Ras Malai", "cat-desserts", "Soft cheese dumplings in sweetened, cardamom-scented milk.", "ras-malai", ["per_piece", "per_dozen"]),
  // Sides & Salads
  dish("Raita & Salad", "cat-sides", "Cool raita and fresh salad: the essential companions to biryani and pulao.", "raita", ["per_person", "per_kg"], C),
  dish("Fresh Salad", "cat-sides", "Freshly cut tomato, cucumber and onion salad.", "salad", ["per_kg"]),
  // Chaat & Starters
  dish("Chana Chaat", "cat-chaat", "Chickpeas tossed with onion, tomato, chaat masala and tamarind chutney.", "chana-chaat", ["per_kg", "per_person"]),
  dish("Papri Chaat", "cat-chaat", "Crisp papri topped with chickpeas, yoghurt, chutneys and sev.", "papri-chaat", ["per_plate", "per_person"]),
  dish("Dahi Chaat", "cat-chaat", "Dahi baray and chaat in creamy yoghurt with green and imli chutney.", "dahi-chaat", ["per_kg", "per_plate"]),
  dish("Fruit Chaat", "cat-chaat", "Seasonal fresh fruit with a sprinkle of chaat masala.", "fruit-chaat", ["per_kg", "per_person"]),
  // Beverages
  dish("Doodh Patti Chai", "cat-beverages", "Strong, milky chai brewed the desi way.", "chai", ["per_cup"]),
  dish("Kashmiri Chai", "cat-beverages", "Pink Kashmiri chai topped with nuts.", "kashmiri-chai", ["per_cup"]),
  dish("Coffee", "cat-beverages", "Hot coffee for hi-tea and evening events.", "coffee", ["per_cup"]),
  dish("Mint Margarita", "cat-beverages", "Chilled mint and lime cooler.", "mint-margarita", ["per_glass", "per_jug"]),
  dish("Mint Lemonade", "cat-beverages", "Refreshing lemonade with fresh mint.", "mint-lemonade", ["per_glass", "per_jug"]),
  dish("Fresh Lime", "cat-beverages", "Fresh lime soda, sweet or salted.", "lemonade", ["per_glass", "per_jug"]),
  dish("Fresh Orange Juice", "cat-beverages", "Freshly squeezed orange juice.", "orange-juice", ["per_glass", "per_litre"]),
  dish("Mango Shake", "cat-beverages", "Thick, creamy mango shake.", "mango-shake", ["per_glass", "per_litre"]),
  dish("Fresh Juices", "cat-beverages", "Seasonal fresh juices. Ask us what is available for your date.", "fresh-juices", ["per_glass", "per_litre"]),
  dish("Lassi", "cat-beverages", "Chilled lassi, sweet or salted, served the desi way.", "lassi", ["per_glass", "per_jug"]),
  dish("Doodh Sharbat", "cat-beverages", "Chilled milk with rose sharbat, a summer favourite.", "doodh-sharbat", ["per_glass", "per_jug"]),
];

export const dishBySlug = (slug: string) => DISHES.find((d) => d.slug === slug);
export const dishById = (id: string) => DISHES.find((d) => d.id === id);
export const featuredDishes = () => DISHES.filter((d) => d.featured);
export const dishesInCategory = (categoryId: string) => DISHES.filter((d) => d.categoryId === categoryId);

/** Same category first, then featured dishes, excluding the dish itself. */
export function relatedDishes(d: Dish, limit = 4): Dish[] {
  const same = DISHES.filter((x) => x.categoryId === d.categoryId && x.id !== d.id);
  const extra = DISHES.filter((x) => x.featured && x.id !== d.id && x.categoryId !== d.categoryId);
  return [...same, ...extra].slice(0, limit);
}
