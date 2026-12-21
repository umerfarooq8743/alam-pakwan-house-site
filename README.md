# Alam Pakwan House: catering website & business platform showcase

A premium, standalone website for **Alam Pakwan House**, a Pakistani catering kitchen in Malir, Karachi. It has two jobs:

1. **For catering customers:** discover the menu, event services and packages, then send an inquiry on WhatsApp.
2. **For stakeholders:** see the business management platform the kitchen runs on (22 modules), through interactive React screens filled with clearly labelled **demonstration data**.

> **This whole site is a showcase.** It exists to give visitors a clear idea of the catering website and the business platform behind it: every page, menu and platform screen is open to explore, and no sign-up or login is ever asked for. A notice bar on every page says so, and “Get a site like this” goes to the author's contact. The wording lives in `src/data/showcase-notice.ts`.

There is **no backend, database, API key or secret**. All content lives in typed files in `src/data/`, and inquiries go to WhatsApp via the official `wa.me` link. It deploys to Vercel as-is.

> This site is **not connected** to the original business application in `E:\alam-pakwan-house`. Business details, menu, services, packages, FAQs, brand tokens, logo and photos were copied from that project. Nothing was invented (see [Content rules](#content-rules)).

---

## Contents
1. [Tech stack](#tech-stack)
2. [Folder structure](#folder-structure)
3. [Getting started](#getting-started)
4. [Deploying to Vercel](#deploying-to-vercel)
5. [Editing content](#editing-content)
6. [Testing](#testing)
7. [Design and architecture decisions](#design-and-architecture-decisions)
8. [Content rules](#content-rules)
9. [Content the owner still needs to provide](#content-the-owner-still-needs-to-provide)

---

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict) |
| Styling | Tailwind CSS 4, brand tokens in `src/app/globals.css` (copied from the original `tokens.json`) |
| Components | Radix primitives (Dialog, Accordion), styled in the shadcn/ui pattern (`cn()` = clsx + tailwind-merge) |
| Motion | CSS transitions + IntersectionObserver for site-wide reveals; Framer Motion only where it adds real value (gallery, workflows, platform mockups) |
| Icons | Lucide React (+ inline brand glyphs for WhatsApp/Instagram/Facebook/YouTube) |
| Charts | Recharts, lazy-loaded only on chart pages |
| Validation | Zod (contact form) |
| Fonts | Fraunces Variable + Manrope Variable, self-hosted with `next/font/local` |
| Tests | Vitest + React Testing Library (unit and component), Playwright (end-to-end) |
| Hosting | Vercel (static pages + image optimisation) |

## Folder structure

```
public/
  brand/            original logo files, favicon, OG image
  images/           licensed representative photos (Unsplash), WebP
src/
  app/              routes (App Router). Every page is statically generated.
    menu/[slug]/  services/[slug]/  packages/[slug]/  business-platform/[slug]/
    sitemap.ts  robots.ts  manifest.ts  not-found.tsx  globals.css  layout.tsx
  config/business.ts   ← business name, phone, WhatsApp, email, address, hours, socials
  data/                ← all content (typed)
    dishes.ts  menu-categories.ts  services.ts  packages.ts  gallery.ts
    faqs.ts  testimonials.ts  navigation.ts  routes.ts  images.ts  types.ts
    platform-modules.ts  workflows.ts  permissions.ts
    demo-*.ts          ← demonstration data for the platform screens
  lib/
    whatsapp.ts        ← wa.me URL builder, phone normalisation, message templates
    contact-form.ts    ← Zod schema, validation, WhatsApp message formatting
    quotation.ts       ← quotation/invoice money rules (ported from the original)
    seo.ts             ← metadata helper + JSON-LD builders
    menu-search.ts  slug.ts  theme.ts  utils.ts
  components/
    layout/  brand/  home/  catering/  contact/  ui/  seo/  icons/
    mockups/           ← high-fidelity React recreations of the admin screens
    platform/          ← showcase viewer, workflow diagrams, module icons
    charts/            ← Recharts analytics (lazy-loaded)
  fonts/               self-hosted woff2 files
tests/
  unit/  components/  e2e/
```

### Pages

| Route | Purpose |
|---|---|
| `/` | Homepage: hero, brand intro, about, signature dishes, categories, services, packages, why choose us, process, event experiences, gallery, platform teaser, FAQs, CTA |
| `/menu`, `/menu/[slug]` | Search + category filters (URL-synced); 60 dish pages |
| `/services`, `/services/[slug]` | 6 event services |
| `/packages`, `/packages/[slug]` | 3 quotation-only packages + comparison table |
| `/gallery` | Masonry gallery, category filter, keyboard lightbox |
| `/about` | Story, values, hospitality approach, customer challenges, customer journey |
| `/contact` | Inquiry form → WhatsApp; phone, email, address, hours, socials |
| `/faq`, `/privacy`, `/terms` | FAQs by topic; policies |
| `/business-platform`, `/business-platform/[slug]` | Platform overview, benefits, comparison; 22 module pages |
| `/platform-showcase` | 16 interactive screens; desktop/tablet/mobile, zoom, fullscreen |
| `/workflow` | Customer, inquiry, quotation, invoice and chat workflows |
| `/reports-analytics` | 6 interactive charts with table views |
| `/architecture` | Architecture diagram: existing platform vs this website |
| `/case-studies` | Illustrative (not real) end-to-end scenarios |

## Getting started

Requires **Node.js 20.9+**.

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build locally:

```bash
npm run build
npm start            # http://localhost:3000
```

All quality gates in one go: `npm run check` (lint → typecheck → unit/component tests → build).

## Deploying to Vercel

1. Push this folder to a Git repository (GitHub, GitLab or Bitbucket).
2. In Vercel: **Add New → Project → Import** the repository. The framework is detected as **Next.js**. Keep the defaults (build `next build`, output `.next`).
3. **Environment variable (recommended):** `NEXT_PUBLIC_SITE_URL=https://your-domain.com`. It is used for canonical URLs, Open Graph, the sitemap and structured data. Without it the site uses `https://alam-pakwan-house.vercel.app`.
4. Deploy. Add your custom domain under **Settings → Domains**.
5. After the first deploy, submit `https://your-domain.com/sitemap.xml` in Google Search Console and update the website link on the Google Business Profile, Instagram and Facebook.

No database, secrets, API keys or server functions are needed.

## Editing content

Every visible fact comes from one file. Edit, save and redeploy.

### Business details & WhatsApp number: `src/config/business.ts`
- `phone`: display format (`0333 2202279`).
- `whatsapp`: **international format, digits only** (`923332202279`). Every WhatsApp button, the floating button and the inquiry form use it. If it is missing or invalid, the form shows a clear configuration error instead of a broken link.
- `email`, `address`, `geo`, `mapUrl`, `hours`, `social`, `serviceArea`.
- `foundedYear: null`: unknown, so hidden. Set a year only when confirmed.

### Menu: `src/data/dishes.ts` and `src/data/menu-categories.ts`
```ts
dish("Chicken Biryani", "cat-biryani", "Description…", "biryani-plate", ["per_kg", "per_deg"], { featured: true, confirmed: true })
```
- Units: `per_person, per_kg, per_deg, per_half_deg, per_tray, per_dozen, per_piece, per_plate, per_litre, per_glass, per_cup, per_jug, per_box, per_platter`.
- **Prices:** every price is `null` (shown as "on quotation"). To publish a real price, set it on the option in the data, e.g. `{ unit: "per_kg", price: 2400 }`. Cards then show "From PKR 2,400 per kg" and structured data adds an `Offer`.
- `featured` shows the dish on the homepage. The slug is generated from the name.

### Services: `src/data/services.ts` · Packages: `src/data/packages.ts`
Packages reference dishes and services by `id`. A unit test fails if a reference is broken. `addOnDishIds` is empty because the source defines no add-ons; add dish IDs once confirmed.

### Photos: `src/data/images.ts` + `public/images/`
1. Put the new photo in `public/images/` (WebP or JPEG, around 1600px wide).
2. Add or replace its entry in `IMAGES` with the real `width`, `height` and descriptive `alt`.
3. Reference the key from a dish, service, package or gallery item.

Current photos are licensed **representative** Unsplash images (credits in `src/data/images.ts`) and are labelled as such on the site. Replace them with the kitchen's own photos when available.

### Gallery: `src/data/gallery.ts` · FAQs: `src/data/faqs.ts`
FAQs feed both the accordion and the `FAQPage` structured data.

### Testimonials: `src/data/testimonials.ts`
Empty on purpose: the original project has no genuine reviews. Add one only with the customer's permission and `verified: true`. The section appears automatically.

### SEO
- Per-page titles and descriptions: the `metadata` / `generateMetadata` export in each `src/app/**/page.tsx`, built with `pageMetadata()` in `src/lib/seo.ts`.
- Site-wide defaults and keywords: `src/app/layout.tsx`.
- Structured data builders (Organization, FoodEstablishment, WebSite, BreadcrumbList, Menu/MenuItem, Service, FAQPage): `src/lib/seo.ts`. No ratings or reviews are ever emitted.
- Social share image: `src/app/opengraph-image.jpg` (from the original brand kit).

### Demonstration data: `src/data/demo-*.ts`
Fictional inquiries, invoices, payments, chats, team and chart figures for the platform screens. Every screen and chart shows a "Demonstration data" badge. Demo rates in the quotation builder are illustrative and are **not** the business's prices. Totals use the real platform rules from `src/lib/quotation.ts` (subtotal rounded, discount capped at subtotal, tax after discount).

### Brand colours & fonts
`src/app/globals.css`: the `@theme` block has the brand palette (from the original `tokens.json`); `:root` and `.dark` define the semantic tokens (background, surface, text, primary, accent, status, charts). Components use semantic tokens, not raw hex. The chart palette was checked with a colour-vision validator for light and dark surfaces.

## Testing

```bash
npm test                 # unit + component tests (Vitest, jsdom)
npm run build            # required before e2e
npm run test:e2e         # Playwright, desktop + mobile, against `next start`
npx playwright install chromium   # first run only
```

| Suite | Covers |
|---|---|
| `tests/unit/whatsapp.test.ts` | Phone normalisation, number validation, URL format, message encoding, missing configuration |
| `tests/unit/contact-form.test.ts` | Required fields, phone/email/guest/date rules, Karachi date, message formatting |
| `tests/unit/quotation.test.ts` | Quotation totals, invoice status/balance, PKR formatting, demo data consistency |
| `tests/unit/data-integrity.test.ts` | Unique IDs/slugs, references, image files exist, no invented prices or testimonials |
| `tests/unit/search-seo-misc.test.ts` | Slugs, menu search/filters, pricing display, metadata, JSON-LD, sitemap, robots, theme |
| `tests/components/components.test.tsx` | Header, mobile menu, theme toggle, cards, menu explorer, gallery lightbox, FAQ, contact form → WhatsApp, every mockup, quotation maths, payments, permissions, pagination |
| `tests/e2e/site.spec.ts` | All routes (200, unique titles, canonical, one h1), internal links, navigation, mobile menu, search, filters, dish/service/package pages, gallery, showcase, workflows, charts, contact → WhatsApp URL, tel/mailto links, floating button, theme persistence, 404, sitemap, robots, structured data, no horizontal overflow |

## Design and architecture decisions

- **Static first.** Every route is prerendered (`generateStaticParams`, `dynamicParams = false`), so pages are HTML at the edge and unknown slugs return a real 404.
- **Server components by default.** Client components are limited to interactive pieces (header, menu explorer, gallery, contact form, mockups, charts).
- **Lean JavaScript on every page.** Scroll reveals use CSS + one IntersectionObserver, not an animation library. The hero animates with CSS transforms only, so the LCP text and image paint immediately. Framer Motion loads only on the gallery, workflow and platform pages. Recharts is dynamically imported.
- **No theme flash.** A tiny inline script in `<head>` applies the saved theme before first paint. Light is the default and the choice is stored in `localStorage` under `aph-theme`.
- **Honest conversion.** The form validates, builds the message, opens WhatsApp and says "press Send in WhatsApp", never "we received your inquiry". If the pop-up is blocked, a manual link is shown.
- **Brand continuity.** The original "Degh Arch" logo is rendered from its generated SVG paths, and colours follow the theme. The arch shape is reused as an image frame.
- **Clear separation from the real platform.** The architecture page, header dropdown, FAQ, terms and every mockup state that this site uses demonstration data and is not connected to the live system.

## Content rules

- **Business facts** come from the original project's `defaultSettings.ts`, `seed.ts` and `menuCatalog.ts`.
- **Not invented:** prices, ratings, reviews, testimonials, founding year, certifications, partnerships, statistics or completed events.
- **Dish status:** 8 dishes the business already advertises are `confirmed`. The other 52 were published in the original menu but flagged "needs review" by the owner, so they are `review` in the data.
- **Case studies** are labelled as illustrative scenarios.
- **The comparison** is between an unstructured manual workflow and documented platform capabilities. No competitors are named.

## Content the owner still needs to provide

- Confirm the address line and opening hours (`Daily, 12 PM – 11 PM`).
- Confirm the 52 dishes marked `review`, and the package contents and add-ons.
- The founding year (optional).
- Real photographs of the food, kitchen and events to replace the representative images.
- Genuine testimonials, with permission.
- Real prices, only if the owner wants them public (the default is on quotation).
- The production domain (`NEXT_PUBLIC_SITE_URL`).

## Author

Designed and engineered by **Umer Farooq**, full-stack software engineer.

- Portfolio: <https://dev-umerfarooq.vercel.app>
- GitHub: [@umerfarooq8743](https://github.com/umerfarooq8743)
- LinkedIn: [umerfarooq-dev](https://www.linkedin.com/in/umerfarooq-dev)

The credit comes from one source, `src/config/author.ts`, and is rendered into the footer, the business platform page, page metadata (`author`, `creator`), JSON-LD (`Person`) and `/humans.txt`. Change it there and every mention follows.
