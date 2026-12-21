import { Suspense } from "react";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from "@/components/icons/WhatsAppIcon";
import { PageHero } from "@/components/ui/Section";
import { BUSINESS, mailHref, telHref } from "@/config/business";
import { pageMetadata } from "@/lib/seo";
import { waHref, waMessages } from "@/lib/whatsapp";
import { showcaseNotice } from "@/data/showcase-notice";

export const metadata = pageMetadata({
  title: "Contact & Request a Catering Quote",
  description: `Request a catering quotation from ${BUSINESS.name}, Malir, Karachi. WhatsApp or call ${BUSINESS.phone}, or send your event details.`,
  path: "/contact",
});

export default function ContactPage() {
  const channels = [
    { Icon: WhatsAppIcon, label: "WhatsApp", value: BUSINESS.phone, href: waHref(waMessages.general()), external: true, testId: "contact-whatsapp" },
    { Icon: Phone, label: "Phone", value: BUSINESS.phone, href: telHref(), testId: "contact-phone" },
    { Icon: Mail, label: "Email", value: BUSINESS.email, href: mailHref("Catering inquiry"), testId: "contact-email" },
  ];
  const social = [
    { href: BUSINESS.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: BUSINESS.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: BUSINESS.social.youtube, label: "YouTube", Icon: YouTubeIcon },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us about <em className="text-accent-text">your event</em>
          </>
        }
        intro="Share your date, guest count and location, and we’ll get back to you to plan the menu, quantities and a quotation."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <section aria-label="About this website" className="pb-8">
        <div className="container-page">
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed text-fg-muted">
              <strong className="font-semibold text-heading">This website is a showcase.</strong> Want a catering website and business platform like
              this for your own business?
            </p>
            <a href={showcaseNotice.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm shrink-0">
              {showcaseNotice.cta.label}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>
      <section className="pb-20 sm:pb-28">
        <div className="container-page grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div className="min-w-0 rounded-[2rem] border border-border bg-surface p-5 shadow-card sm:p-10">
            <h2 className="font-display text-3xl">Request a quotation</h2>
            <div className="mt-6">
              <Suspense fallback={<div className="h-[36rem]" aria-hidden="true" />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>

          <aside className="min-w-0 space-y-6">
            <ul className="space-y-3">
              {channels.map(({ Icon, label, value, href, external, testId }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    data-testid={testId}
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-accent"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent-text transition-transform group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-widest text-fg-subtle">{label}</span>
                      <span className="block break-all font-semibold text-heading">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="flex items-center gap-2 font-display text-xl">
                <MapPin className="h-5 w-5 text-accent-text" aria-hidden="true" /> Our kitchen
              </h2>
              <address className="mt-3 not-italic leading-relaxed text-fg-muted">{BUSINESS.address.full}</address>
              <p className="mt-1 text-xs text-fg-subtle">Plus code {BUSINESS.address.plusCode}</p>
              <a href={BUSINESS.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm mt-4">
                <Navigation className="h-4 w-4" aria-hidden="true" /> Open in Google Maps
              </a>
              <div className="mt-6 border-t border-border pt-5">
                <h3 className="flex items-center gap-2 font-sans text-sm font-bold uppercase tracking-widest text-fg-subtle">
                  <Clock className="h-4 w-4" aria-hidden="true" /> Hours
                </h3>
                <p className="mt-2 font-semibold">{BUSINESS.hours.label}</p>
                <p className="mt-1 text-sm text-fg-muted">{BUSINESS.serviceArea}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-display text-xl">Follow our kitchen</h2>
              <ul className="mt-4 flex gap-2">
                {social.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${BUSINESS.name} on ${label}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-border hover:border-accent hover:text-accent-text">
                      <Icon className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
