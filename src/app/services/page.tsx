import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { CtaBand } from "@/components/catering/CtaBand";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/ui/Section";
import { SERVICES } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Event Catering Services in Karachi",
  description:
    "Wedding catering, mehndi and mayun, birthdays, family dawats, corporate events and religious gatherings in Karachi. Menus and quantities planned around your event.",
  path: "/services",
  image: "biryani-festive",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Event services"
        title={
          <>
            Catering for <em className="text-accent-text">every occasion</em> Karachi celebrates
          </>
        }
        intro="Six kinds of events, one kitchen. Each menu is planned around your guests, your timings and the dishes that matter to your family."
        crumbs={[{ name: "Services", path: "/services" }]}
      />
      <section className="pb-12" aria-label="Services">
        <div className="container-page space-y-6 sm:space-y-10">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} as="article" className="group relative grid items-stretch overflow-hidden rounded-[2rem] border border-border bg-surface shadow-card md:grid-cols-2">
              <div className={cn("relative min-h-64", i % 2 === 1 && "md:order-2")}>
                <Photo image={s.image} sizes="(min-width:768px) 50vw, 100vw" className="absolute inset-0" imgClassName="transition-transform duration-[1200ms] group-hover:scale-105" showNote />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                <span className="font-display text-sm text-accent-text">{String(i + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}</span>
                <h2 className="mt-3 text-display-md">
                  <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0 after:content-['']">
                    {s.title}
                  </Link>
                </h2>
                <p className="mt-4 leading-relaxed text-fg-muted">{s.shortDescription}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" /> {h}
                    </li>
                  ))}
                </ul>
                <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-heading transition-transform group-hover:translate-x-1">
                  Explore {s.title.toLowerCase()} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
