import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { AuthorCredit } from "@/components/layout/AuthorCredit";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from "@/components/icons/WhatsAppIcon";
import { BUSINESS, mailHref, telHref } from "@/config/business";
import { FOOTER_NAV } from "@/data/navigation";
import { waHref, waMessages } from "@/lib/whatsapp";

export function Footer() {
  const social = [
    { href: BUSINESS.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: BUSINESS.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: BUSINESS.social.youtube, label: "YouTube", Icon: YouTubeIcon },
  ];
  return (
    <footer className="jaali relative overflow-hidden bg-emerald-950 text-ivory-100">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" aria-hidden="true" />
      <div className="container-page relative pb-10 pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark tone="dark" className="h-14 w-14" />
              <div>
                <p className="font-display text-2xl text-ivory-50">{BUSINESS.name}</p>
                <p className="text-sm text-gold-300">{BUSINESS.tagline}</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory-200/75">{BUSINESS.description}</p>
            <ul className="mt-6 space-y-3 text-sm text-ivory-200/85">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a href={BUSINESS.mapUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
                  {BUSINESS.address.full}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a href={telHref()} className="link-underline">
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a href={mailHref("Catering inquiry")} className="link-underline break-all">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{BUSINESS.hours.label}</span>
              </li>
            </ul>
          </div>
          <div className="grid gap-10 sm:grid-cols-3">
            {FOOTER_NAV.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="eyebrow !text-gold-400">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-ivory-200/80 transition-colors hover:text-ivory-50">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-ivory-50/10 bg-ivory-50/[0.03] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-xl text-ivory-50">Planning an event?</p>
            <p className="text-sm text-ivory-200/70">Share your date and guest count; we’ll plan the menu with you.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={waHref(waMessages.quote())} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
            <Link href="/contact" className="btn btn-gold btn-sm">
              Request a quote
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 border-t border-ivory-50/10 pt-8 text-xs text-ivory-200/60 md:flex-row md:items-center">
          <div className="space-y-3">
            <div className="space-y-1">
              <p>© {BUSINESS.name}. All rights reserved.</p>
              <p>Food photographs are licensed representative images (Unsplash) and are not photos of our own events.</p>
            </div>
            <AuthorCredit />
          </div>
          <ul className="flex gap-2">
            {social.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${BUSINESS.name} on ${label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory-50/15 text-ivory-100 transition-colors hover:border-gold-400 hover:text-gold-300"
                >
                  <Icon className="h-[1.1rem] w-[1.1rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
