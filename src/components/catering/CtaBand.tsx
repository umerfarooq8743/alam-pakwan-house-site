import Link from "next/link";
import { Phone } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Reveal } from "@/components/ui/Reveal";
import { BUSINESS, telHref } from "@/config/business";
import { waHref, waMessages } from "@/lib/whatsapp";
import { showcaseNotice } from "@/data/showcase-notice";

export function CtaBand({
  title = "Let’s plan the menu for your celebration",
  text = "Share your date, guest count and location. We’ll plan the dishes and quantities with you and send a tailored quotation.",
  message = waMessages.quote(),
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="py-16 sm:py-24" aria-labelledby="cta-title">
      <div className="container-page">
        <Reveal variant="scale">
          <div className="jaali grain relative overflow-hidden rounded-[2rem] bg-emerald-900 px-6 py-14 text-center text-ivory-50 sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-gold-500/20 blur-3xl" aria-hidden="true" />
            <LogoMark tone="dark" className="relative mx-auto h-16 w-16" animate />
            <h2 id="cta-title" className="relative mx-auto mt-6 max-w-2xl text-display-lg !text-ivory-50">
              {title}
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ivory-200/80">{text}</p>
            <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={waHref(message)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
              </a>
              <Link href="/contact" className="btn btn-gold btn-lg">
                Request a quote
              </Link>
              <a href={telHref()} className="btn btn-outline-light btn-lg">
                <Phone className="h-4 w-4" aria-hidden="true" /> {BUSINESS.phone}
              </a>
            </div>
            <p className="relative mt-6 text-xs text-ivory-200/60">
              This website is a showcase.{" "}
              <a href={showcaseNotice.cta.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-ivory-50 underline underline-offset-4">
                {showcaseNotice.cta.label}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </p>
            <p className="relative mt-2 text-xs text-ivory-200/60">An inquiry is not a booking. Your event is confirmed only once we agree the details together.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
