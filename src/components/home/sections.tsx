import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  ClipboardList,
  FileText,
  Flame,
  HandHeart,
  Handshake,
  Inbox,
  MessageSquareText,
  PartyPopper,
  Receipt,
  Scale,
  ShieldCheck,
  Soup,
  UtensilsCrossed,
} from "lucide-react";
import { DishCard, PackageCard, ServiceCard } from "@/components/catering/cards";
import { Photo } from "@/components/ui/Photo";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Section";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { dishesInCategory, featuredDishes } from "@/data/dishes";
import { GALLERY } from "@/data/gallery";
import { MENU_CATEGORIES } from "@/data/menu-categories";
import { PACKAGES } from "@/data/packages";
import { SERVICES } from "@/data/services";
import { verifiedTestimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

/* 2. Brand introduction: a statement plus the dish ticker. */
const KNOWN_FOR = ["Chicken Biryani", "Yakhni Pulao", "Beef Qorma", "Chicken Karahi", "Seekh Kabab", "Halwa", "Kheer", "Nihari", "Haleem", "Zarda"];

export function BrandIntro() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {KNOWN_FOR.map((d) => (
        <li key={d} className="flex items-center whitespace-nowrap px-7 font-display text-2xl italic text-ivory-100 sm:text-3xl">
          {d}
          <span className="ml-14 h-2 w-2 rotate-45 bg-gold-500" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-labelledby="intro-title" className="relative">
      <div className="marquee relative overflow-hidden bg-emerald-900 py-6" aria-label="Dishes we are known for">
        <div className="marquee-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-emerald-900 to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-emerald-900 to-transparent" aria-hidden="true" />
      </div>
      <div className="container-page py-20 sm:py-28">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">Alam Pakwan House</p>
          <h2 id="intro-title" className="mt-6 text-display-md leading-snug sm:text-display-lg">
            A family kitchen in Malir, cooking for Karachi’s biggest days with{" "}
            <em className="text-accent-text">the patience of home</em> and the scale of a celebration.
          </h2>
        </Reveal>
      </div>
    </section>
  );
}

/* 3. About */
export function AboutTeaser() {
  return (
    <section className="pb-20 sm:pb-28" aria-labelledby="about-title">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal variant="left" className="relative">
          <div className="grid grid-cols-[1.4fr_1fr] gap-4">
            <Photo image="biryani-handi" alt="Biryani in a clay handi with raita" sizes="(min-width:1024px) 28vw, 55vw" className="aspect-[3/4] rounded-[1.75rem] shadow-lift" showNote />
            <div className="flex flex-col gap-4 pt-12">
              <Photo image="qorma" alt="Rich qorma served with rice" sizes="(min-width:1024px) 18vw, 35vw" className="aspect-square rounded-[1.5rem]" />
              <Photo image="gajar-halwa" alt="Halwa on a gold plate" sizes="(min-width:1024px) 18vw, 35vw" className="aspect-[4/5] rounded-[1.5rem]" />
            </div>
          </div>
          <div className="absolute -bottom-6 left-6 max-w-[17rem] rounded-card bg-emerald-800 p-5 text-ivory-50 shadow-lift">
            <p className="font-display text-lg leading-snug">“Food for a celebration should taste like it was made at home.”</p>
          </div>
        </Reveal>
        <div>
          <SectionHeading id="about-title" eyebrow="Our story" title="A family kitchen, cooking for your family’s biggest days" />
          <div className="mt-6 space-y-4 text-fg-muted">
            <p className="text-lg leading-relaxed">
              Alam Pakwan House is a Karachi catering kitchen built around one idea: food for a celebration should taste like it was made at home, by people who care
              how your guests feel.
            </p>
            <p className="leading-relaxed">
              We are known for the dishes Karachi gathers around: slow-cooked biryani, fragrant pulao, rich qorma, kababs from the grill and halwa to finish. Every
              order is prepared fresh in our kitchen on RCD Road, Malir.
            </p>
          </div>
          <Link href="/about" className="btn btn-outline mt-8 group">
            More about us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* 4. Featured menu */
export function FeaturedMenu() {
  const dishes = featuredDishes();
  return (
    <section className="border-y border-border bg-bg-elevated py-20 sm:py-28" aria-labelledby="featured-title">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading id="featured-title" eyebrow="Signature dishes" title="The dishes our guests come back for" intro="Slow-cooked, generously spiced and made fresh for every order." />
          <Link href="/menu" className="btn btn-primary shrink-0 self-start md:self-auto">
            Full menu <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <Stagger as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((d) => (
            <StaggerItem as="li" key={d.id}>
              <DishCard dish={d} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* 5. Food categories */
export function FoodCategories() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="categories-title">
      <div className="container-page">
        <SectionHeading id="categories-title" eyebrow="The menu" title="Ten kitchens of flavour, one menu" intro="From deg-cooked rice to chai for the evening: browse by category." />
        <Stagger as="ul" className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5" gap={0.05}>
          {MENU_CATEGORIES.map((c) => (
            <StaggerItem as="li" key={c.id}>
              <Link href={`/menu?category=${c.slug}`} className="group relative block overflow-hidden rounded-2xl">
                <Photo image={c.image} alt="" sizes="(min-width:1024px) 18vw, (min-width:768px) 30vw, 46vw" className="aspect-[4/5]" imgClassName="transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent" aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="block font-display text-lg leading-tight text-ivory-50">{c.name}</span>
                  <span className="mt-1 block text-xs text-ivory-200/75">{dishesInCategory(c.id).length} dishes</span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* 6. Services */
export function ServicesSection() {
  return (
    <section className="jaali bg-emerald-950 py-20 sm:py-28" aria-labelledby="services-title">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading id="services-title" tone="dark" eyebrow="Catering for every occasion" title="Whatever you’re celebrating, we’ll cook for it" />
          <Link href="/services" className="btn btn-outline-light shrink-0 self-start md:self-auto">
            All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <Stagger as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <StaggerItem as="li" key={s.id}>
              <ServiceCard service={s} index={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* 7. Packages */
export function PackagesSection() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="packages-title">
      <div className="container-page">
        <SectionHeading
          id="packages-title"
          align="center"
          eyebrow="Catering packages"
          title="A starting point, tailored to you"
          intro="Packages are suggestions to help you plan. Every menu can be adjusted for your guests, your budget and your occasion, and is priced on quotation."
        />
        <Stagger as="ul" className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((p) => (
            <StaggerItem as="li" key={p.id}>
              <PackageCard pkg={p} featuredLayout={p.featured} />
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-10 text-center">
          <Link href="/packages" className="inline-flex items-center gap-1.5 font-semibold text-heading hover:text-accent-text">
            Compare packages <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}

/* 8. Why choose */
const WHY = [
  { Icon: Soup, title: "Desi taste, honestly made", text: "Familiar spices, fresh ingredients and recipes cooked the traditional way. Nothing rushed." },
  { Icon: ClipboardList, title: "Planned around your event", text: "Menus, quantities and timings are discussed with you before anything is confirmed." },
  { Icon: HandHeart, title: "Care at every scale", text: "A family dawat or a full wedding: each dish leaves our kitchen the way we would serve it at home." },
  { Icon: Scale, title: "Flexible quantities", text: "Order by the kg, the deg, the dozen or per person, from a single deg to a complete spread." },
  { Icon: FileText, title: "Clear, itemised quotations", text: "Every dish, quantity and rate written down, with discount and tax shown, before you commit." },
  { Icon: Flame, title: "Cooked fresh for each order", text: "Every order is prepared fresh in our kitchen on RCD Road, Malir." },
];

export function WhyChoose() {
  return (
    <section className="border-y border-border bg-bg-elevated py-20 sm:py-28" aria-labelledby="why-title">
      <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="why-title" eyebrow="Why Alam Pakwan House" title="Hospitality you can taste, and plan around" />
          <Photo image="buffet-line" alt="Warm-lit buffet line" sizes="(min-width:1024px) 38vw, 92vw" className="mt-10 hidden aspect-[5/4] rounded-[1.75rem] shadow-lift lg:block" showNote />
        </div>
        <Stagger as="ul" className="grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2">
          {WHY.map(({ Icon, title, text }) => (
            <StaggerItem as="li" key={title} className="group bg-surface p-7 transition-colors hover:bg-bg">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/12 text-accent-text transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* 9. Process: from the original project's "How catering works". */
export const PROCESS = [
  { Icon: PartyPopper, title: "Choose your event", text: "Wedding, mehndi, birthday, office lunch or family dawat: tell us the occasion." },
  { Icon: UtensilsCrossed, title: "Explore the menu", text: "Browse our dishes and packages, or tell us the dishes your family loves." },
  { Icon: ClipboardList, title: "Share your requirements", text: "Send your date, guest count and location on WhatsApp, by phone or through the form." },
  { Icon: MessageSquareText, title: "Discuss & get a quotation", text: "We plan the menu and quantities with you, then share a tailored quotation." },
  { Icon: Handshake, title: "Confirm directly with us", text: "Your booking is confirmed only once we have agreed the details together." },
];

export function ProcessSection() {
  return (
    <section className="jaali relative overflow-hidden bg-emerald-900 py-20 text-ivory-50 sm:py-28" aria-labelledby="process-title">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading id="process-title" tone="dark" eyebrow="How catering works" title="From first message to the last plate" />
          <p className="max-w-sm text-sm leading-relaxed text-ivory-200/75">
            Sending a request is an inquiry, not a booking. Nothing is confirmed until we have spoken with you and agreed the menu, quantities and quotation.
          </p>
        </div>
        <Stagger as="ol" className="relative mt-14 grid gap-px overflow-hidden rounded-card bg-ivory-50/10 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS.map(({ Icon, title, text }, i) => (
            <StaggerItem as="li" key={title} className="group flex flex-col bg-emerald-900 p-6 transition-colors duration-300 hover:bg-emerald-800 lg:p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/40 text-gold-400 transition-all duration-300 group-hover:scale-110 group-hover:border-gold-400 group-hover:bg-gold-500/10">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-display text-4xl text-ivory-50/15">{i + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-xl !text-ivory-50">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory-200/75">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* 10. Event experiences */
export function EventExperiences() {
  const tiles = [
    { image: "buffet-chafing", title: "Buffet service", note: "Chafing dishes and a full spread", span: "md:col-span-2 md:row-span-2" },
    { image: "biryani-festive", title: "Barat & walima", note: "Biryani, qorma, kababs, dessert", span: "" },
    { image: "snack-platter", title: "Iftar & hi-tea", note: "Samosas, pakoras, chai", span: "" },
    { image: "buffet-meats", title: "Grills on the buffet", note: "Boti, tikka and kababs", span: "" },
    { image: "thali", title: "Family dawats", note: "Home-style, served with pride", span: "" },
  ] as const;
  return (
    <section className="py-20 sm:py-28" aria-labelledby="events-title">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading id="events-title" eyebrow="Event experiences" title="Food that sets the tone of the evening" intro="The occasions we cater, from mehndi nights to milad gatherings." />
          <Link href="/services" className="btn btn-outline shrink-0 self-start md:self-auto">
            Plan your event <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12 grid auto-rows-[13rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] md:grid-cols-4 md:gap-4">
          {tiles.map((t, i) => (
            <Reveal key={t.title} delay={i * 80} className={cn("group relative overflow-hidden rounded-2xl", i === 0 && "col-span-2 row-span-2", t.span)}>
              <Photo image={t.image} alt={t.title} sizes={i === 0 ? "(min-width:768px) 50vw, 92vw" : "(min-width:768px) 25vw, 46vw"} className="h-full" imgClassName="transition-transform duration-1000 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-transparent to-transparent" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className={cn("block font-display text-ivory-50", i === 0 ? "text-2xl sm:text-3xl" : "text-lg")}>{t.title}</span>
                <span className="block text-xs text-ivory-200/80 sm:text-sm">{t.note}</span>
              </span>
            </Reveal>
          ))}
        </div>
        <p className="mt-3 text-right text-[11px] text-fg-subtle">Representative images, not photographs of our own events.</p>
      </div>
    </section>
  );
}

/* 11. Gallery teaser */
export function GalleryTeaser() {
  const items = GALLERY.slice(0, 8);
  return (
    <section className="border-t border-border bg-bg-elevated py-20 sm:py-28" aria-labelledby="gallery-title">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading id="gallery-title" eyebrow="Gallery" title="A taste of what we serve" />
          <Link href="/gallery" className="btn btn-outline shrink-0 self-start md:self-auto">
            Open the gallery <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12 columns-2 gap-3 sm:gap-4 md:columns-4">
          {items.map((g, i) => (
            <Reveal key={g.id} delay={(i % 4) * 70} className="mb-3 break-inside-avoid sm:mb-4">
              <Link href="/gallery" className="group block overflow-hidden rounded-2xl" aria-label={`${g.title}, open gallery`}>
                <Photo image={g.image} alt={g.title} sizes="(min-width:768px) 24vw, 46vw" className={i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"} imgClassName="transition-transform duration-700 group-hover:scale-105" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 12. Testimonials: only verified entries; renders nothing when there are none. */
export function TestimonialsSection() {
  const items = verifiedTestimonials();
  if (!items.length) return null;
  return (
    <section className="py-20 sm:py-28" aria-labelledby="testimonials-title">
      <div className="container-page">
        <SectionHeading id="testimonials-title" align="center" eyebrow="Kind words" title="What our guests say" />
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <li key={t.id} className="card p-7">
              <blockquote className="font-display text-lg leading-relaxed text-heading">“{t.quote}”</blockquote>
              <p className="mt-5 text-sm font-semibold">{t.name}</p>
              {t.eventType && <p className="text-xs text-fg-subtle">{t.eventType}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Platform teaser for stakeholders (Audience B). */
export function PlatformTeaser() {
  const items = [
    { Icon: Inbox, label: "Inquiries & follow-ups" },
    { Icon: FileText, label: "Quotations & PDFs" },
    { Icon: Receipt, label: "Invoices & payments" },
    { Icon: CalendarDays, label: "Events calendar" },
    { Icon: MessageSquareText, label: "Live chat" },
    { Icon: ShieldCheck, label: "Roles & permissions" },
    { Icon: BarChart3, label: "Reports" },
  ];
  return (
    <section className="relative overflow-hidden py-20 sm:py-28" aria-labelledby="platform-title">
      <div className="container-page">
        <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] border border-border bg-surface p-6 shadow-card sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:p-14">
          <div>
            <p className="eyebrow">Behind the kitchen</p>
            <h2 id="platform-title" className="mt-4 text-display-md">
              The business platform that keeps every booking on track
            </h2>
            <p className="mt-5 leading-relaxed text-fg-muted">
              Alam Pakwan House runs on its own management system: 22 modules covering inquiries, quotations, invoices, payments, the events calendar, live chat,
              website content and team permissions.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {items.map(({ Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3 py-1.5 text-xs font-semibold text-fg-muted">
                  <Icon className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" /> {label}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/business-platform" className="btn btn-primary">
                Explore the platform <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/platform-showcase" className="btn btn-outline">
                View screens
              </Link>
            </div>
          </div>
          <Reveal variant="right" className="relative">
            <PlatformPreviewCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Lightweight static preview (the full interactive mockups live on the platform pages). */
function PlatformPreviewCard() {
  const bars = [6, 8, 7, 11, 9, 13, 12, 15];
  const max = Math.max(...bars);
  return (
    <div className="relative rounded-2xl border border-border bg-app-bg p-3 shadow-window" aria-label="Preview of the platform dashboard (demonstration data)" role="img">
      <div className="mb-3 flex items-center gap-1.5 px-1">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <DemoBadge className="ml-auto scale-90" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          ["New inquiries", "2"],
          ["Open", "7"],
          ["To collect", "PKR 339K"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-border bg-surface p-3">
            <p className="text-[10px] text-fg-subtle">{k}</p>
            <p className="mt-1 font-display text-lg text-heading">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-xl border border-border bg-surface p-3">
        <p className="text-[10px] font-semibold text-fg-subtle">Inquiries per week</p>
        <div className="mt-3 flex h-24 items-end gap-1.5">
          {bars.map((b, i) => (
            <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-emerald-700 to-emerald-400 dark:from-emerald-500 dark:to-emerald-300" style={{ height: `${(b / max) * 100}%` }} />
          ))}
        </div>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {["Walima · 6 Dec · 350 guests", "Milad · 16 Nov · 150 guests"].map((e) => (
          <div key={e} className="rounded-xl border border-border bg-surface p-3 text-[11px] text-fg-muted">
            <CalendarDays className="mb-1 h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
            {e}
          </div>
        ))}
      </div>
    </div>
  );
}
