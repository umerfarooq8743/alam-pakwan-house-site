import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "default",
  as: H = "h2",
  id,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "default" | "dark";
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-2xl", className)}>
      {eyebrow && (
        <p className={cn("eyebrow flex items-center gap-3", align === "center" && "justify-center", tone === "dark" && "!text-gold-400")}>
          <span className="h-px w-8 bg-current opacity-60" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <H id={id} className={cn("mt-4 text-display-lg", tone === "dark" && "!text-ivory-50")}>
        {title}
      </H>
      {intro && <p className={cn("mt-5 text-lg leading-relaxed", tone === "dark" ? "text-ivory-200/80" : "text-fg-muted")}>{intro}</p>}
    </div>
  );
}

export interface Crumb {
  name: string;
  path: string;
}

export function Breadcrumbs({ items, tone = "default" }: { items: Crumb[]; tone?: "default" | "dark" }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className={cn("flex flex-wrap items-center gap-1 text-sm", tone === "dark" ? "text-ivory-200/70" : "text-fg-subtle")}>
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
              {i === all.length - 1 ? (
                <span aria-current="page" className={tone === "dark" ? "text-ivory-50" : "text-fg"}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="hover:underline">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(all)} />
    </>
  );
}

/** Editorial page header used by inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
  tone = "default",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  tone?: "default" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <section className={cn("relative overflow-hidden", dark ? "jaali bg-emerald-950 text-ivory-50" : "bg-bg")}>
      {!dark && <div className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />}
      {dark && <div className="pointer-events-none absolute -left-20 top-10 h-80 w-[40rem] rounded-full bg-emerald-600/30 blur-3xl" aria-hidden="true" />}
      <div className="container-page relative pb-14 pt-10 sm:pb-20 sm:pt-14">
        <Breadcrumbs items={crumbs} tone={tone} />
        <p className={cn("eyebrow mt-8 flex items-center gap-3", dark && "!text-gold-400")}>
          <span className="h-px w-8 bg-current opacity-60" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className={cn("mt-4 max-w-4xl text-display-xl", dark && "!text-ivory-50")}>{title}</h1>
        {intro && <p className={cn("mt-6 max-w-2xl text-lg leading-relaxed", dark ? "text-ivory-200/80" : "text-fg-muted")}>{intro}</p>}
        {children}
      </div>
    </section>
  );
}
