import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Check, MapPin, Phone, Users } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/catering/CtaBand";
import { DishCard, PackageCard } from "@/components/catering/cards";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Photo } from "@/components/ui/Photo";
import { Breadcrumbs } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { telHref } from "@/config/business";
import { dishById, featuredDishes } from "@/data/dishes";
import { packagesForService } from "@/data/packages";
import { SERVICES, serviceBySlug } from "@/data/services";
import type { Dish } from "@/data/types";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { waHref, waMessages } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle ?? `${s.title} in Karachi`, description: s.shortDescription, path: `/services/${s.slug}`, image: s.image });
}

const PLAN = [
  { Icon: CalendarDays, title: "Date & timing", text: "When the meal is served, and how long service runs." },
  { Icon: Users, title: "Guest count", text: "So we can advise quantities for every dish." },
  { Icon: MapPin, title: "Venue & location", text: "Anywhere in Karachi; arrangements confirmed per booking." },
];

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const pkgs = packagesForService(s.id);
  const suggested: Dish[] = pkgs.length ? [...new Set(pkgs.flatMap((p) => p.dishIds))].map(dishById).filter((d): d is Dish => !!d).slice(0, 4) : featuredDishes().slice(0, 4);
  const others = SERVICES.filter((x) => x.id !== s.id);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-emerald-950 text-ivory-50">
        <Photo image={s.image} alt="" sizes="100vw" className="absolute inset-0 -z-10" imgClassName="opacity-45" preload quality={70} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-950 via-emerald-950/80 to-emerald-950/20" aria-hidden="true" />
        <div className="container-page pb-20 pt-10 sm:pb-28 sm:pt-14">
          <Breadcrumbs tone="dark" items={[{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]} />
          <p className="eyebrow mt-10 !text-gold-400">Event catering · Karachi</p>
          <h1 className="mt-4 max-w-3xl text-display-xl !text-ivory-50">{s.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory-200/85">{s.shortDescription}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={waHref(waMessages.service(s.title))} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg" data-testid="service-whatsapp">
              <WhatsAppIcon className="h-5 w-5" /> Discuss on WhatsApp
            </a>
            <Link href={`/contact?service=${s.slug}`} className="btn btn-gold btn-lg">
              Request a quotation
            </Link>
          </div>
          <p className="mt-6 text-[11px] text-ivory-200/60">Background: representative image</p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-display-md">How we cater your {s.title.split(/[ ,&]/)[0].toLowerCase()} event</h2>
            <div className="prose-brand mt-6">
              {s.description.map((p) => (
                <p key={p.slice(0, 24)} className="text-lg">
                  {p}
                </p>
              ))}
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {s.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
                  <span className="font-semibold">{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit rounded-card border border-border bg-bg-elevated p-7 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl">What to share with us</h2>
            <ul className="mt-6 space-y-5">
              {PLAN.map(({ Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-text">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="text-sm text-fg-muted">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <a href={telHref()} className="btn btn-outline mt-7 w-full">
              <Phone className="h-4 w-4" aria-hidden="true" /> Prefer to call?
            </a>
          </aside>
        </div>
      </section>

      {pkgs.length > 0 && (
        <section className="border-t border-border bg-bg-elevated py-16 sm:py-24" aria-labelledby="pkg-title">
          <div className="container-page">
            <h2 id="pkg-title" className="text-display-md">
              Packages for this occasion
            </h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pkgs.map((p) => (
                <li key={p.id}>
                  <PackageCard pkg={p} featuredLayout={p.featured} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="py-16 sm:py-24" aria-labelledby="dishes-title">
        <div className="container-page">
          <h2 id="dishes-title" className="text-display-md">
            Dishes often chosen
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {suggested.map((d) => (
              <li key={d.id}>
                <DishCard dish={d} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border py-14" aria-labelledby="other-title">
        <div className="container-page">
          <h2 id="other-title" className="font-display text-2xl">
            Other occasions we cater
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.id}>
                <Link href={`/services/${o.slug}`} className="inline-flex rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-accent hover:text-accent-text">
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand message={waMessages.service(s.title)} />
      <JsonLd data={serviceJsonLd(s)} />
    </>
  );
}
