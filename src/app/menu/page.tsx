import { Suspense } from "react";
import { Info } from "lucide-react";
import { MenuExplorer, MenuExplorerFallback } from "@/components/catering/MenuExplorer";
import { CtaBand } from "@/components/catering/CtaBand";
import { PageHero } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS } from "@/config/business";
import { DISHES, dishesInCategory } from "@/data/dishes";
import { MENU_CATEGORIES } from "@/data/menu-categories";
import { menuJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Catering Menu: Biryani, Karahi, BBQ & Desserts",
  description: `Browse ${DISHES.length} dishes for catering in Karachi: deg biryani and pulao, karahi, qorma, kababs, fried snacks, desserts and drinks, sold by the kg, deg, dozen or per person.`,
  path: "/menu",
  image: "biryani-handi",
});

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="The menu"
        title={
          <>
            {DISHES.length} dishes, <em className="text-accent-text">cooked fresh</em> for your celebration
          </>
        }
        intro="Deg-cooked biryani and pulao, karahi and qorma, kababs from the grill, fried favourites, desserts and drinks. Search, filter by category, and ask about any dish on WhatsApp."
        crumbs={[{ name: "Menu", path: "/menu" }]}
      >
        <p className="mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-border bg-surface/70 p-4 text-sm text-fg-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
          {BUSINESS.pricingNote} Each dish lists the units it’s sold in (per kg, per deg, per dozen…).
        </p>
      </PageHero>
      <section className="pb-8" aria-label="Menu">
        <div className="container-page">
          <Suspense fallback={<MenuExplorerFallback />}>
            <MenuExplorer />
          </Suspense>
          <p className="mt-8 text-xs text-fg-subtle">Photos are representative images. Dish availability is confirmed for your date when you inquire.</p>
        </div>
      </section>
      <CtaBand title="Can’t see a dish you love?" text="We cook many favourites on request. Tell us what your family enjoys and we’ll plan it into your menu." />
      <JsonLd data={menuJsonLd(MENU_CATEGORIES.map((c) => ({ name: c.name, dishes: dishesInCategory(c.id) })))} />
    </>
  );
}
