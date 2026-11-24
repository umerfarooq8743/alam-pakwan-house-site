import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Package, Phone, Scale } from "lucide-react";
import type { Metadata } from "next";
import { DishCard } from "@/components/catering/cards";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Photo } from "@/components/ui/Photo";
import { Breadcrumbs } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS, telHref } from "@/config/business";
import { DISHES, dishBySlug, relatedDishes } from "@/data/dishes";
import { categoryById } from "@/data/menu-categories";
import { packagesWithDish } from "@/data/packages";
import { PRICE_UNIT_LABELS, UNIT_SHORT } from "@/data/types";
import { menuItemJsonLd, pageMetadata } from "@/lib/seo";
import { formatPriceOption, priceSummary } from "@/lib/utils";
import { waHref, waMessages } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return DISHES.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/menu/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const dish = dishBySlug(slug);
  if (!dish) return {};
  const cat = categoryById(dish.categoryId);
  return pageMetadata({
    title: `${dish.name} for Catering in Karachi`,
    description: `${dish.description} Order ${dish.name} ${priceSummary(dish.priceOptions).units.join(" or ")} from ${BUSINESS.name}${cat ? ` (${cat.name})` : ""}.`,
    path: `/menu/${dish.slug}`,
    image: dish.image,
  });
}

export default async function DishPage({ params }: PageProps<"/menu/[slug]">) {
  const { slug } = await params;
  const dish = dishBySlug(slug);
  if (!dish) notFound();
  const cat = categoryById(dish.categoryId);
  const related = relatedDishes(dish);
  const inPackages = packagesWithDish(dish.id);
  const price = priceSummary(dish.priceOptions);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div className="container-page relative pb-16 pt-8 sm:pt-12">
          <Breadcrumbs
            items={[
              { name: "Menu", path: "/menu" },
              ...(cat ? [{ name: cat.name, path: `/menu?category=${cat.slug}` }] : []),
              { name: dish.name, path: `/menu/${dish.slug}` },
            ]}
          />
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="relative">
              <Photo image={dish.image} alt={`${dish.name} (representative photo)`} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] rounded-[2rem] shadow-lift" preload quality={85} showNote />
              {dish.featured && <span className="absolute left-5 top-5 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-emerald-950">Signature dish</span>}
            </div>
            <div>
              {cat && (
                <Link href={`/menu?category=${cat.slug}`} className="eyebrow hover:underline">
                  {cat.name}
                </Link>
              )}
              <h1 className="mt-3 text-display-lg">{dish.name}</h1>
              <p className="mt-5 text-lg leading-relaxed text-fg-muted">{dish.description}</p>

              <div className="mt-8 rounded-card border border-border bg-surface p-6">
                <h2 className="flex items-center gap-2 font-sans text-sm font-bold uppercase tracking-widest text-fg-subtle">
                  <Scale className="h-4 w-4" aria-hidden="true" /> How it’s sold
                </h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {dish.priceOptions.map((o) => (
                    <li key={o.unit} className="flex items-center justify-between rounded-xl bg-bg px-4 py-3">
                      <span className="font-semibold capitalize">{UNIT_SHORT[o.unit]}</span>
                      <span className="text-sm text-fg-muted">{o.price == null ? "On quotation" : formatPriceOption(o)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-fg-subtle">
                  {price.hasPrice ? price.label : `Priced ${dish.priceOptions.map((o) => PRICE_UNIT_LABELS[o.unit]).join(" or ")} on quotation.`} {BUSINESS.pricingNote}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={waHref(waMessages.dish(dish.name, price.units))} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg" data-testid="dish-whatsapp">
                  <WhatsAppIcon className="h-5 w-5" /> Ask about {dish.name}
                </a>
                <a href={telHref()} className="btn btn-outline btn-lg">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Call us
                </a>
              </div>
              <p className="mt-3 text-sm text-fg-subtle">
                Or <Link href={`/contact?dish=${dish.slug}`} className="font-semibold text-heading underline-offset-4 hover:underline">send your full event details</Link>.
              </p>

              {inPackages.length > 0 && (
                <div className="mt-8 border-t border-border pt-6">
                  <h2 className="flex items-center gap-2 font-sans text-sm font-bold uppercase tracking-widest text-fg-subtle">
                    <Package className="h-4 w-4" aria-hidden="true" /> Included in
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {inPackages.map((p) => (
                      <li key={p.id}>
                        <Link href={`/packages/${p.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm font-semibold hover:border-accent">
                          <Check className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" /> {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-bg-elevated py-16 sm:py-20" aria-labelledby="related-title">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-title" className="text-display-md">
                Pairs well with
              </h2>
              <Link href="/menu" className="inline-flex items-center gap-1.5 font-semibold text-heading hover:text-accent-text">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to the menu
              </Link>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((d) => (
                <li key={d.id}>
                  <DishCard dish={d} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <JsonLd data={{ "@context": "https://schema.org", ...menuItemJsonLd(dish) }} />
    </>
  );
}
