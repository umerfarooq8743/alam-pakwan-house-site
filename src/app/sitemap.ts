import type { MetadataRoute } from "next";
import { DISHES } from "@/data/dishes";
import { PACKAGES } from "@/data/packages";
import { PLATFORM_MODULES } from "@/data/platform-modules";
import { SERVICES } from "@/data/services";
import { STATIC_ROUTES } from "@/data/routes";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
  });
  return [
    ...STATIC_ROUTES.map((p) => entry(p, p === "/" ? 1 : ["/menu", "/services", "/packages", "/contact"].includes(p) ? 0.9 : p === "/privacy" || p === "/terms" ? 0.2 : 0.6)),
    ...DISHES.map((d) => entry(`/menu/${d.slug}`, d.featured ? 0.8 : 0.6)),
    ...SERVICES.map((s) => entry(`/services/${s.slug}`, 0.8)),
    ...PACKAGES.map((p) => entry(`/packages/${p.slug}`, 0.7)),
    ...PLATFORM_MODULES.map((m) => entry(`/business-platform/${m.slug}`, 0.4, "yearly")),
  ];
}
