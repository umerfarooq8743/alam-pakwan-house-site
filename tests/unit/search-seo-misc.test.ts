import { describe, expect, it } from "vitest";
import { DISHES } from "@/data/dishes";
import { filterDishes, normalizeText, rankDishes } from "@/lib/menu-search";
import { slugify } from "@/lib/slug";
import { formatDate, priceSummary, formatPriceOption } from "@/lib/utils";
import { absoluteUrl, faqJsonLd, localBusinessJsonLd, menuItemJsonLd, pageMetadata } from "@/lib/seo";
import { resolveTheme } from "@/lib/theme";
import { filterInquiries, DEMO_INQUIRIES, countByStatus } from "@/data/demo-inquiries";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

describe("slugify", () => {
  it.each([
    ["Raita & Salad", "raita-salad"],
    ["Mehndi, Mayun & Dholki", "mehndi-mayun-dholki"],
    ["  Chicken   Biryani  ", "chicken-biryani"],
    ["Café Nihari!", "cafe-nihari"],
  ])("%s → %s", (i, o) => expect(slugify(i)).toBe(o));
});

describe("menu search and filters", () => {
  it("normalises punctuation and case", () => {
    expect(normalizeText("Ras-Malai!")).toBe("ras malai");
  });
  it("returns everything with no filter", () => {
    expect(filterDishes(DISHES, {})).toHaveLength(DISHES.length);
  });
  it("filters by category slug", () => {
    const r = filterDishes(DISHES, { category: "beverages" });
    expect(r.length).toBeGreaterThan(5);
    expect(r.every((d) => d.categoryId === "cat-beverages")).toBe(true);
  });
  it("matches every query word across name, description and category", () => {
    expect(filterDishes(DISHES, { query: "biryani" }).map((d) => d.name)).toEqual(expect.arrayContaining(["Chicken Biryani", "Mutton Biryani", "Sindhi Biryani"]));
    expect(filterDishes(DISHES, { query: "chicken biryani" }).map((d) => d.name)).toContain("Chicken Biryani");
    expect(filterDishes(DISHES, { query: "kebab-that-does-not-exist" })).toHaveLength(0);
    expect(filterDishes(DISHES, { query: "desserts" }).length).toBeGreaterThan(3); // category name match
  });
  it("combines category and query", () => {
    const r = filterDishes(DISHES, { query: "chicken", category: "bbq-kababs" });
    expect(r.map((d) => d.name)).toEqual(expect.arrayContaining(["Chicken Tikka"]));
    expect(r.every((d) => d.categoryId === "cat-bbq")).toBe(true);
  });
  it("ranks name matches first", () => {
    const ranked = rankDishes(filterDishes(DISHES, { query: "raita" }), "raita");
    expect(ranked[0].name).toBe("Raita & Salad");
  });
  it("ignores an unknown category slug", () => {
    expect(filterDishes(DISHES, { category: "unknown" })).toHaveLength(DISHES.length);
  });
});

describe("pricing display", () => {
  it("shows 'on quotation' when no price is set", () => {
    const s = priceSummary([{ unit: "per_kg", price: null }, { unit: "per_deg", price: null }]);
    expect(s).toEqual({ label: "Price on quotation", units: ["per kg", "per deg"], hasPrice: false });
  });
  it("shows the lowest real price when one is set", () => {
    const s = priceSummary([{ unit: "per_kg", price: 2400 }, { unit: "per_deg", price: 22000 }]);
    expect(s.label).toBe("From PKR 2,400 per kg");
    expect(formatPriceOption({ unit: "per_dozen", price: 1800 })).toBe("PKR 1,800 per dozen");
  });
  it("formats ISO dates without timezone drift", () => {
    expect(formatDate("2026-12-06")).toBe("6 Dec 2026");
    expect(formatDate("2026-01-31", { year: false })).toBe("31 Jan");
  });
});

describe("SEO helpers", () => {
  it("builds canonical, Open Graph and Twitter metadata", () => {
    const m = pageMetadata({ title: "Menu", description: "d", path: "/menu", image: "naan" });
    expect(m.alternates?.canonical).toBe("/menu");
    expect(m.openGraph).toMatchObject({ url: "/menu", title: "Menu | Alam Pakwan House" });
    expect(m.twitter).toMatchObject({ card: "summary_large_image" });
    expect(pageMetadata({ title: "x", path: "/x", noIndex: true }).robots).toEqual({ index: false, follow: true });
  });
  it("never includes ratings or reviews in business structured data", () => {
    const j = JSON.stringify(localBusinessJsonLd());
    expect(j).not.toMatch(/aggregateRating|review/i);
    expect(j).toContain("Karachi");
  });
  it("adds offers only when a real price exists", () => {
    expect(menuItemJsonLd(DISHES[0])).not.toHaveProperty("offers");
    expect(menuItemJsonLd({ ...DISHES[0], priceOptions: [{ unit: "per_kg", price: 1000 }] })).toHaveProperty("offers");
  });
  it("FAQ data lists every question", () => {
    const j = faqJsonLd() as { mainEntity: unknown[] };
    expect(j.mainEntity.length).toBeGreaterThan(5);
  });
  it("sitemap covers every dish, service, package and module with absolute URLs", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(absoluteUrl("/menu/chicken-biryani"));
    expect(urls).toContain(absoluteUrl("/services/wedding-catering"));
    expect(urls).toContain(absoluteUrl("/packages/shaadi-dawat"));
    expect(urls).toContain(absoluteUrl("/business-platform/dashboard"));
    expect(urls.every((u) => u.startsWith("http"))).toBe(true);
    expect(new Set(urls).size).toBe(urls.length);
  });
  it("robots allows crawling and points at the sitemap", () => {
    const r = robots();
    expect(r.sitemap).toBe(absoluteUrl("/sitemap.xml"));
    expect(JSON.stringify(r.rules)).toContain('"allow":"/"');
  });
});

describe("theme persistence", () => {
  it("defaults to light and only honours an explicit dark choice", () => {
    expect(resolveTheme(null)).toBe("light");
    expect(resolveTheme("system")).toBe("light");
    expect(resolveTheme("dark")).toBe("dark");
  });
});

describe("demo inquiry filtering", () => {
  it("searches and filters by status", () => {
    expect(filterInquiries(DEMO_INQUIRIES, "walima")).toHaveLength(1);
    expect(filterInquiries(DEMO_INQUIRIES, "", "confirmed").every((i) => i.status === "confirmed")).toBe(true);
    expect(filterInquiries(DEMO_INQUIRIES, "APH-2026-0145")[0].customer).toBe("Usman A.");
  });
  it("counts every status, including cancelled", () => {
    const c = countByStatus();
    expect(Object.values(c).reduce((a, b) => a + b, 0)).toBe(DEMO_INQUIRIES.length);
    expect(c.cancelled).toBeGreaterThan(0);
  });
});
