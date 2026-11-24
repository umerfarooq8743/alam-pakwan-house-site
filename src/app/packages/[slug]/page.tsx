import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, PlusCircle } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/catering/CtaBand";
import { DishCard, PackageCard } from "@/components/catering/cards";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Photo } from "@/components/ui/Photo";
import { Breadcrumbs } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS } from "@/config/business";
import { dishById } from "@/data/dishes";
import { PACKAGES, packageBySlug } from "@/data/packages";
import { serviceById } from "@/data/services";
import type { Dish, Service } from "@/data/types";
import { packageJsonLd, pageMetadata } from "@/lib/seo";
import { waHref, waMessages } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return PACKAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = packageBySlug(slug);
  if (!p) return {};
  return pageMetadata({ title: `${p.name} Catering Package`, description: `${p.description} Priced on quotation in Karachi.`, path: `/packages/${p.slug}`, image: p.image });
}

export default async function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const p = packageBySlug(slug);
  if (!p) notFound();
  const dishes = p.dishIds.map(dishById).filter((d): d is Dish => !!d);
  const addOns = p.addOnDishIds.map(dishById).filter((d): d is Dish => !!d);
  const services = p.serviceIds.map(serviceById).filter((s): s is Service => !!s);
  const others = PACKAGES.filter((x) => x.id !== p.id);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container-page pb-16 pt-8 sm:pt-12">
          <Breadcrumbs items={[{ name: "Packages", path: "/packages" }, { name: p.name, path: `/packages/${p.slug}` }]} />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="eyebrow">Catering package</p>
              <h1 className="mt-3 text-display-xl">{p.name}</h1>
              <p className="mt-5 text-lg leading-relaxed text-fg-muted">{p.description}</p>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-surface p-5">
                  <dt className="text-xs font-bold uppercase tracking-widest text-fg-subtle">Pricing</dt>
                  <dd className="mt-1 font-display text-2xl text-heading">On quotation</dd>
                  <dd className="mt-1 text-xs text-fg-subtle">{BUSINESS.pricingNote}</dd>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-5">
                  <dt className="text-xs font-bold uppercase tracking-widest text-fg-subtle">Suited to</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {services.map((s) => (
                      <Link key={s.id} href={`/services/${s.slug}`} className="rounded-full bg-accent/12 px-2.5 py-1 text-xs font-semibold text-accent-text hover:underline">
                        {s.title}
                      </Link>
                    ))}
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={waHref(waMessages.package(p.name))} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg" data-testid="package-whatsapp">
                  <WhatsAppIcon className="h-5 w-5" /> Inquire about {p.name}
                </a>
                <Link href={`/contact?package=${p.slug}`} className="btn btn-outline btn-lg">
                  Send event details
                </Link>
              </div>
            </div>
            <Photo image={p.image} sizes="(min-width:1024px) 45vw, 100vw" className="clip-arch aspect-[4/5] shadow-lift" preload quality={85} showNote />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-bg-elevated py-16 sm:py-24" aria-labelledby="incl-title">
        <div className="container-page">
          <h2 id="incl-title" className="text-display-md">
            Included dishes
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {dishes.map((d) => (
              <li key={d.id}>
                <DishCard dish={d} />
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-card border border-border bg-surface p-7">
              <h3 className="font-display text-xl">Always included</h3>
              <ul className="mt-4 space-y-3">
                {p.inclusions.map((i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" /> {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-card border border-border bg-surface p-7">
              <h3 className="font-display text-xl">Add-ons</h3>
              {addOns.length ? (
                <ul className="mt-4 space-y-3">
                  {addOns.map((d) => (
                    <li key={d.id} className="flex items-start gap-3">
                      <PlusCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" /> {d.name}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-fg-muted">
                  Any dish from the <Link href="/menu" className="font-semibold text-heading underline-offset-4 hover:underline">full menu</Link> can be added: extra
                  breads, drinks, a second dessert or a BBQ counter. Ask us and we’ll include it in your quotation.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="py-16 sm:py-24" aria-labelledby="other-pkg-title">
          <div className="container-page">
            <h2 id="other-pkg-title" className="text-display-md">
              Other packages
            </h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {others.map((o) => (
                <li key={o.id}>
                  <PackageCard pkg={o} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand message={waMessages.package(p.name)} />
      <JsonLd data={packageJsonLd(p)} />
    </>
  );
}
