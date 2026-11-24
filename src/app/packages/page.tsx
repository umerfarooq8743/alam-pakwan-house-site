import { Check, Minus } from "lucide-react";
import Link from "next/link";
import { CtaBand } from "@/components/catering/CtaBand";
import { PackageCard } from "@/components/catering/cards";
import { PageHero } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { dishById } from "@/data/dishes";
import { PACKAGES } from "@/data/packages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Catering Packages in Karachi",
  description: "Shaadi Dawat, Family Dawat and Office Lunch catering packages: starting-point menus you can adjust, priced on quotation for your guest count.",
  path: "/packages",
  image: "biryani-bowl",
});

export default function PackagesPage() {
  const allDishIds = [...new Set(PACKAGES.flatMap((p) => p.dishIds))];
  return (
    <>
      <PageHero
        eyebrow="Catering packages"
        title={
          <>
            A starting point, <em className="text-accent-text">tailored to you</em>
          </>
        }
        intro="Packages bring together dishes that work well for an occasion. Swap, add or remove anything; quantities are planned with you for your guest count, and pricing is on quotation."
        crumbs={[{ name: "Packages", path: "/packages" }]}
      />
      <section className="pb-16" aria-label="Packages">
        <div className="container-page">
          <Stagger as="ul" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PACKAGES.map((p) => (
              <StaggerItem as="li" key={p.id}>
                <PackageCard pkg={p} featuredLayout={p.featured} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="border-t border-border bg-bg-elevated py-16 sm:py-24" aria-labelledby="compare-title">
        <div className="container-page">
          <h2 id="compare-title" className="text-display-md">
            Compare what’s included
          </h2>
          <p className="mt-3 max-w-2xl text-fg-muted">Every package can be adjusted. This is the starting menu for each.</p>
          <div className="mt-10 overflow-x-auto rounded-card border border-border bg-surface">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <caption className="sr-only">Dishes included in each catering package</caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="p-4 font-semibold text-fg-subtle">
                    Dish
                  </th>
                  {PACKAGES.map((p) => (
                    <th key={p.id} scope="col" className="p-4 font-display text-base text-heading">
                      <Link href={`/packages/${p.slug}`} className="hover:underline">
                        {p.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allDishIds.map((id) => {
                  const d = dishById(id);
                  if (!d) return null;
                  return (
                    <tr key={id} className="border-b border-border last:border-0">
                      <th scope="row" className="p-4 font-semibold">
                        <Link href={`/menu/${d.slug}`} className="hover:underline">
                          {d.name}
                        </Link>
                      </th>
                      {PACKAGES.map((p) => (
                        <td key={p.id} className="p-4">
                          {p.dishIds.includes(id) ? (
                            <Check className="h-5 w-5 text-success" aria-label="Included" />
                          ) : (
                            <Minus className="h-5 w-5 text-fg-subtle/50" aria-label="Not included" />
                          )}
                        </td>
                      ))}
                    </tr>
                  );
                })}
                <tr>
                  <th scope="row" className="p-4 font-semibold">
                    Pricing
                  </th>
                  {PACKAGES.map((p) => (
                    <td key={p.id} className="p-4 text-fg-muted">
                      On quotation
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand title="Build your own menu" text="Prefer to start from scratch? Pick dishes from the menu and we’ll put together a quotation for your guest count." />
    </>
  );
}
