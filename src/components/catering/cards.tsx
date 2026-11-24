import Link from "next/link";
import { ArrowUpRight, Check, Users } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { categoryById } from "@/data/menu-categories";
import { dishById } from "@/data/dishes";
import { serviceById } from "@/data/services";
import type { CateringPackage, Dish, Service } from "@/data/types";
import { cn, priceSummary } from "@/lib/utils";
import { waHref, waMessages } from "@/lib/whatsapp";

export function DishCard({ dish, priority, className }: { dish: Dish; priority?: boolean; className?: string }) {
  const cat = categoryById(dish.categoryId);
  const price = priceSummary(dish.priceOptions);
  return (
    <article className={cn("group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card transition-[transform,box-shadow] duration-500 ease-[var(--ease-brand)] hover:-translate-y-1 hover:shadow-lift", className)} data-testid="dish-card">
      <div className="relative">
        <Photo
          image={dish.image}
          alt={`${dish.name} (representative photo)`}
          sizes="(min-width:1280px) 22vw, (min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw"
          className="aspect-[4/3]"
          imgClassName="transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-[1.06]"
          preload={priority}
        />
        {cat && (
          <span className="absolute left-3 top-3 rounded-full bg-bg-elevated/90 px-2.5 py-1 text-[11px] font-semibold text-fg backdrop-blur">{cat.name}</span>
        )}
        {dish.featured && <span className="absolute right-3 top-3 rounded-full bg-gold-500 px-2.5 py-1 text-[11px] font-bold text-emerald-950">Signature</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl leading-snug">
          <Link href={`/menu/${dish.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {dish.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-fg-muted">{dish.description}</p>
        <div className="mt-auto pt-4">
          <p className="text-xs font-semibold text-accent-text">{price.label}</p>
          <p className="mt-0.5 text-xs text-fg-subtle">{price.units.join(" · ")}</p>
          <div className="relative z-10 mt-4 flex items-center justify-between gap-2 border-t border-border pt-4">
            <Link href={`/menu/${dish.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-heading hover:text-accent-text">
              Details <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={waHref(waMessages.dish(dish.name, price.units))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp/10 px-3 py-1.5 text-xs font-bold text-whatsapp-dark hover:bg-whatsapp hover:text-white dark:text-[#5fd08f] dark:hover:text-white"
              aria-label={`Ask about ${dish.name} on WhatsApp`}
            >
              <WhatsAppIcon className="h-3.5 w-3.5" /> Ask
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="group relative h-full overflow-hidden rounded-card bg-emerald-950 text-ivory-50 shadow-card" data-testid="service-card">
      <Photo
        image={service.image}
        sizes="(min-width:1024px) 32vw, (min-width:640px) 48vw, 92vw"
        className="aspect-[4/5] sm:aspect-[3/4]"
        imgClassName="opacity-80 transition-transform duration-[1200ms] ease-[var(--ease-brand)] group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/55 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <span className="font-display text-sm text-gold-300">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="mt-2 font-display text-2xl !text-ivory-50">
          <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {service.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ivory-200/85">{service.shortDescription}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-300 transition-transform duration-300 group-hover:translate-x-1">
          Explore <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

export function PackageCard({ pkg, featuredLayout }: { pkg: CateringPackage; featuredLayout?: boolean }) {
  const dishes = pkg.dishIds.map(dishById).filter((d): d is Dish => !!d);
  const services = pkg.serviceIds.map(serviceById).filter((s): s is Service => !!s);
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-card border shadow-card transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift",
        featuredLayout ? "border-gold-500/50 bg-emerald-900 text-ivory-50" : "border-border bg-surface",
      )}
      data-testid="package-card"
    >
      <Photo image={pkg.image} sizes="(min-width:1024px) 32vw, (min-width:768px) 48vw, 92vw" className="aspect-[16/10]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
      {featuredLayout && <span className="absolute left-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-emerald-950">Featured package</span>}
      <div className="flex flex-1 flex-col p-6">
        <h3 className={cn("font-display text-2xl", featuredLayout && "!text-ivory-50")}>
          <Link href={`/packages/${pkg.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {pkg.name}
          </Link>
        </h3>
        <p className={cn("mt-2 text-sm leading-relaxed", featuredLayout ? "text-ivory-200/80" : "text-fg-muted")}>{pkg.description}</p>
        <ul className="mt-5 space-y-2">
          {dishes.map((d) => (
            <li key={d.id} className="flex items-center gap-2.5 text-sm">
              <Check className={cn("h-4 w-4 shrink-0", featuredLayout ? "text-gold-400" : "text-accent-text")} aria-hidden="true" />
              {d.name}
            </li>
          ))}
        </ul>
        <div className={cn("mt-auto border-t pt-5", featuredLayout ? "border-ivory-50/15" : "border-border")}>
          <p className={cn("flex items-center gap-2 text-xs", featuredLayout ? "text-ivory-200/70" : "text-fg-subtle")}>
            <Users className="h-3.5 w-3.5" aria-hidden="true" /> {services.map((s) => s.title).join(" · ")}
          </p>
          <div className="mt-4 flex items-end justify-between gap-3">
            <div>
              <p className={cn("text-[11px] uppercase tracking-widest", featuredLayout ? "text-ivory-200/60" : "text-fg-subtle")}>Pricing</p>
              <p className={cn("font-display text-lg", featuredLayout ? "text-gold-300" : "text-heading")}>On quotation</p>
            </div>
            <a
              href={waHref(waMessages.package(pkg.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm relative z-10"
              aria-label={`Ask about the ${pkg.name} package on WhatsApp`}
            >
              <WhatsAppIcon className="h-4 w-4" /> Inquire
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
