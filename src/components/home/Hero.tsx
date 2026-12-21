import type React from "react";
import Link from "next/link";
import { ArrowRight, Eye, MapPin, UtensilsCrossed } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { BUSINESS } from "@/config/business";
import { waHref, waMessages } from "@/lib/whatsapp";
import { showcaseNotice } from "@/data/showcase-notice";

/** Server-rendered hero. Entrance animations are CSS-only and never hide the LCP text or image. */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-bg" aria-labelledby="hero-title">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Radial gradients instead of large blur filters: same glow, far cheaper to paint. */}
        <div className="absolute -left-60 -top-10 h-[46rem] w-[46rem] bg-[radial-gradient(closest-side,rgb(194_160_106/0.16),transparent)]" />
        <div className="absolute -right-40 -top-60 h-[52rem] w-[52rem] bg-[radial-gradient(closest-side,rgb(44_106_79/0.12),transparent)] dark:bg-[radial-gradient(closest-side,rgb(44_106_79/0.28),transparent)]" />
        <svg className="absolute right-0 top-0 h-full w-1/2 text-accent/[0.07]" viewBox="0 0 400 600" preserveAspectRatio="xMaxYMin slice">
          <defs>
            <pattern id="hero-jaali" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0 L40 20 L20 40 L0 20 Z" fill="none" stroke="currentColor" />
            </pattern>
          </defs>
          <rect width="400" height="600" fill="url(#hero-jaali)" />
        </svg>
      </div>

      <div className="container-page relative grid items-center gap-12 pb-16 pt-8 sm:pt-12 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pb-20 lg:pt-6">
        <div>
          <p className="eyebrow hero-fade flex items-center gap-3">
            <span className="h-px w-8 bg-current opacity-60" aria-hidden="true" />
            Premium Pakistani catering · Karachi
          </p>

          <h1 id="hero-title" className="hero-rise mt-6 text-display-xl">
            <span className="block">Exceptional food.</span>
            <span className="block pb-[0.08em] italic text-accent-text">Memorable gatherings.</span>
          </h1>

          <p className="hero-rise mt-6 max-w-xl text-lg leading-relaxed text-fg-muted sm:text-xl">
            From the first deg of biryani to the last spoon of kheer, {BUSINESS.name} cooks for your wedding, family dawat or office event with the care of a home
            kitchen, at the scale of a celebration.
          </p>

          <div className="hero-fade mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap" style={{ "--d": "250ms" } as React.CSSProperties}>
            <Link href="/menu" className="btn btn-primary btn-lg group">
              Explore the menu <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link href="/business-platform" className="btn btn-outline btn-lg">
              Explore the platform
            </Link>
            <a href={waHref(waMessages.general())} target="_blank" rel="noopener noreferrer" className="btn btn-lg text-whatsapp-dark hover:bg-whatsapp/10 dark:text-[#5fd08f]">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </a>
          </div>

          <p className="hero-fade mt-4 text-xs leading-relaxed text-fg-subtle" style={{ "--d": "320ms" } as React.CSSProperties}>
            <Eye className="mr-1.5 inline h-3.5 w-3.5 -translate-y-px" aria-hidden="true" />
            {showcaseNotice.hero}{" "}
            <a href={showcaseNotice.cta.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-heading underline-offset-4 hover:underline">
              {showcaseNotice.cta.label}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </p>

          <dl className="hero-fade mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-border pt-6 text-sm" style={{ "--d": "450ms" } as React.CSSProperties}>
            <div>
              <dt className="flex items-center gap-1.5 text-fg-subtle">
                <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" /> Known for
              </dt>
              <dd className="mt-1 font-display text-lg text-heading">Biryani · Pulao · Kababs · Halwa</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-fg-subtle">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Kitchen
              </dt>
              <dd className="mt-1 font-display text-lg text-heading">Malir, serving all Karachi</dd>
            </div>
          </dl>
        </div>

        {/* Editorial image composition */}
        <div className="relative mx-auto w-full max-w-[32rem] lg:max-w-none">
          <div className="hero-settle relative">
            <svg className="pointer-events-none absolute -inset-3 z-10 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] translate-x-3 translate-y-3" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M0,1 V0.34 C0,0.22 0.13,0.16 0.27,0.11 C0.38,0.075 0.46,0.04 0.5,0 C0.54,0.04 0.62,0.075 0.73,0.11 C0.87,0.16 1,0.22 1,0.34 V1"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div className="clip-arch relative aspect-[4/5] overflow-hidden shadow-lift">
                              <Photo image="hero-biryani-pan" alt="Steaming biryani served in a dark pan" sizes="(min-width:1024px) 42vw, 90vw" className="absolute inset-0" preload quality={85} />

              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/40 via-transparent to-transparent" aria-hidden="true" />
            </div>
          </div>

          <div className={"hero-fade absolute -left-2 bottom-10 z-20 w-44 overflow-hidden rounded-2xl border border-border bg-bg-elevated/90 p-2 shadow-lift backdrop-blur-xl sm:-left-10 sm:w-52"} style={{ "--d": "600ms" } as React.CSSProperties}>
            <Photo image="seekh-kabab" alt="Seekh kababs with salad and lemon" sizes="200px" className="aspect-[4/3] rounded-xl" />
            <p className="px-2 pb-1 pt-2 font-display text-sm text-heading">Kababs, fresh from the grill</p>
          </div>

          <div className={"hero-fade absolute -right-1 top-16 z-20 rounded-2xl border border-gold-500/30 bg-emerald-900/90 px-4 py-3 text-ivory-50 shadow-lift backdrop-blur-xl sm:-right-6"} style={{ "--d": "750ms" } as React.CSSProperties}>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">Sold by the</p>
            <p className="font-display text-lg">kg · deg · dozen</p>
          </div>
          <p className="mt-4 text-right text-[11px] text-fg-subtle">Representative images</p>
        </div>
      </div>
    </section>
  );
}
