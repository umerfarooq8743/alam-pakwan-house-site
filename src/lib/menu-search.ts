import { MENU_CATEGORIES } from "@/data/menu-categories";
import type { Dish } from "@/data/types";

/** Lower-case, strip accents and punctuation so "Ras-Malai" matches "ras malai". */
export function normalizeText(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Filter dishes by category slug and free-text query.
 * Every word of the query must match the dish name, description or category name.
 */
export function filterDishes(dishes: Dish[], { query = "", category = "all" }: { query?: string; category?: string }): Dish[] {
  const cat = category !== "all" ? MENU_CATEGORIES.find((c) => c.slug === category) : undefined;
  const words = normalizeText(query).split(" ").filter(Boolean);
  return dishes.filter((d) => {
    if (cat && d.categoryId !== cat.id) return false;
    if (!words.length) return true;
    const catName = MENU_CATEGORIES.find((c) => c.id === d.categoryId)?.name ?? "";
    const haystack = normalizeText(`${d.name} ${d.description} ${catName}`);
    return words.every((w) => haystack.includes(w));
  });
}

/** Name matches first, then featured, then original order. */
export function rankDishes(dishes: Dish[], query: string): Dish[] {
  const q = normalizeText(query);
  if (!q) return dishes;
  return [...dishes].sort((a, b) => {
    const an = normalizeText(a.name).includes(q) ? 0 : 1;
    const bn = normalizeText(b.name).includes(q) ? 0 : 1;
    if (an !== bn) return an - bn;
    return Number(b.featured) - Number(a.featured);
  });
}
