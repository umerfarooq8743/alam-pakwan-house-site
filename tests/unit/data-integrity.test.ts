import { describe, expect, it } from "vitest";
import { DISHES, relatedDishes } from "@/data/dishes";
import { FAQS } from "@/data/faqs";
import { GALLERY } from "@/data/gallery";
import { IMAGES } from "@/data/images";
import { MENU_CATEGORIES } from "@/data/menu-categories";
import { PACKAGES } from "@/data/packages";
import { PLATFORM_MODULES } from "@/data/platform-modules";
import { SERVICES } from "@/data/services";
import { TESTIMONIALS, verifiedTestimonials } from "@/data/testimonials";
import { PRICE_UNITS } from "@/data/types";
import { WORKFLOWS } from "@/data/workflows";
import { MOCKUP_KEYS } from "./mockup-keys";
import { slugify } from "@/lib/slug";
import fs from "node:fs";
import path from "node:path";

const unique = (arr: string[]) => new Set(arr).size === arr.length;

describe("static data integrity", () => {
  it("has unique ids and slugs everywhere", () => {
    expect(unique(DISHES.map((d) => d.id))).toBe(true);
    expect(unique(DISHES.map((d) => d.slug))).toBe(true);
    expect(unique(MENU_CATEGORIES.map((c) => c.slug))).toBe(true);
    expect(unique(SERVICES.map((s) => s.slug))).toBe(true);
    expect(unique(PACKAGES.map((p) => p.slug))).toBe(true);
    expect(unique(GALLERY.map((g) => g.id))).toBe(true);
    expect(unique(FAQS.map((f) => f.id))).toBe(true);
    expect(unique(PLATFORM_MODULES.map((m) => m.slug))).toBe(true);
  });

  it("slugs match the slugify rule", () => {
    for (const d of DISHES) expect(d.slug).toBe(slugify(d.name));
  });

  it("every reference resolves", () => {
    const catIds = new Set(MENU_CATEGORIES.map((c) => c.id));
    const dishIds = new Set(DISHES.map((d) => d.id));
    const svcIds = new Set(SERVICES.map((s) => s.id));
    for (const d of DISHES) expect(catIds.has(d.categoryId), d.name).toBe(true);
    for (const p of PACKAGES) {
      for (const id of [...p.dishIds, ...p.addOnDishIds]) expect(dishIds.has(id), `${p.name}: ${id}`).toBe(true);
      for (const id of p.serviceIds) expect(svcIds.has(id), `${p.name}: ${id}`).toBe(true);
    }
    for (const m of PLATFORM_MODULES) {
      expect(MOCKUP_KEYS).toContain(m.mockup);
      if (m.workflow) expect(WORKFLOWS.some((w) => w.slug === m.workflow)).toBe(true);
    }
  });

  it("every image key exists and its file is in /public", () => {
    const used = [...DISHES.map((d) => d.image), ...MENU_CATEGORIES.map((c) => c.image), ...SERVICES.map((s) => s.image), ...PACKAGES.map((p) => p.image), ...GALLERY.map((g) => g.image)];
    for (const k of used) {
      expect(IMAGES[k], k).toBeDefined();
      expect(fs.existsSync(path.join(process.cwd(), "public", IMAGES[k].src)), IMAGES[k].src).toBe(true);
    }
  });

  it("uses only known selling units and invents no prices", () => {
    for (const d of DISHES) {
      expect(d.priceOptions.length).toBeGreaterThan(0);
      for (const o of d.priceOptions) {
        expect(PRICE_UNITS).toContain(o.unit);
        expect(o.unit).not.toBe("custom_quote");
        expect(o.price).toBeNull();
      }
    }
    for (const p of PACKAGES) {
      expect(p.priceBasis).toBe("custom_quote");
      expect(p.price).toBeNull();
    }
  });

  it("keeps the 8 confirmed dishes from the source and 60 in total", () => {
    expect(DISHES).toHaveLength(60);
    expect(DISHES.filter((d) => d.status === "confirmed").map((d) => d.name).sort()).toEqual(
      ["Beef Qorma", "Chicken Biryani", "Chicken Karahi", "Chicken Pulao", "Halwa", "Kababs", "Kheer", "Raita & Salad"].sort(),
    );
  });

  it("publishes no unverified testimonials", () => {
    expect(TESTIMONIALS.every((t) => t.verified)).toBe(true);
    expect(verifiedTestimonials()).toHaveLength(TESTIMONIALS.length);
  });

  it("documents exactly 22 platform modules", () => {
    expect(PLATFORM_MODULES).toHaveLength(22);
    expect(PLATFORM_MODULES.map((m) => m.number)).toEqual(Array.from({ length: 22 }, (_, i) => i + 1));
  });

  it("relatedDishes excludes the dish and prefers its category", () => {
    const d = DISHES[0];
    const r = relatedDishes(d);
    expect(r).not.toContain(d);
    expect(r[0].categoryId).toBe(d.categoryId);
    expect(r.length).toBeLessThanOrEqual(4);
  });
});
