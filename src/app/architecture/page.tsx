import { Unplug } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero, SectionHeading } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Architecture & Technology",
  description: "How the Alam Pakwan House business platform is built (React, Express, MongoDB) and how this standalone Next.js showcase website differs from it.",
  path: "/architecture",
});

const EXISTING = [
  ["React 18 + TypeScript", "Public site and lazy-loaded admin"],
  ["React Router · TanStack Query", "Routing and server-state caching"],
  ["Tailwind CSS", "Styling from one design-token file"],
  ["Node.js + Express", "JSON API, sessions, CSRF, permission guards"],
  ["MongoDB + Mongoose", "Inquiries, invoices, menu, content, audit log"],
  ["Zod", "Shared validation and money rules (client + server)"],
  ["Cloudinary / local storage", "Image uploads, re-encoded to WebP by Sharp"],
  ["SMTP (optional)", "Email alerts for new inquiries and chats"],
  ["tawk.to (optional)", "Alternative to the built-in live chat"],
];

const SHOWCASE = [
  ["Next.js App Router", "Statically generated pages, server components by default"],
  ["React + TypeScript (strict)", "Typed data files and components"],
  ["Tailwind CSS", "The same brand tokens, with light and dark themes"],
  ["Framer Motion", "Entrances, reveals and micro-interactions (reduced-motion aware)"],
  ["Lucide React", "Icon set"],
  ["Recharts", "Demo charts, loaded only where needed"],
  ["Static data files", "Menu, services, packages, FAQs, demo records"],
  ["WhatsApp click-to-chat", "Inquiries go straight to WhatsApp; no backend"],
  ["Vercel", "Deployment and image optimisation"],
];

function Node({ x, y, w, h, title, sub, tone = "light" }: { x: number; y: number; w: number; h: number; title: string; sub?: string; tone?: "light" | "dark" | "gold" }) {
  const fill = tone === "dark" ? "var(--color-emerald-800)" : tone === "gold" ? "var(--color-gold-500)" : "var(--surface)";
  const text = tone === "light" ? "var(--heading)" : tone === "gold" ? "var(--color-emerald-950)" : "var(--color-ivory-50)";
  const subFill = tone === "light" ? "var(--fg-subtle)" : tone === "gold" ? "var(--color-emerald-900)" : "var(--color-ivory-200)";
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={fill} stroke="var(--border-strong)" />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" fontSize="14" fontWeight="700" fill={text} fontFamily="var(--font-sans)">
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fontSize="11" fill={subFill} fontFamily="var(--font-sans)">
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ d, dashed }: { d: string; dashed?: boolean }) {
  return <path d={d} fill="none" stroke="var(--accent)" strokeWidth={1.6} strokeDasharray={dashed ? "5 5" : undefined} markerEnd="url(#arrowhead)" />;
}

function ArchitectureDiagram() {
  return (
    <figure className="overflow-x-auto rounded-[2rem] border border-border bg-bg-elevated p-4 sm:p-8">
      <svg viewBox="0 0 980 520" className="h-auto w-full min-w-[46rem]" role="img" aria-labelledby="arch-title arch-desc">
        <title id="arch-title">Architecture diagram</title>
        <desc id="arch-desc">
          Left: the existing business platform, where the browser talks to one Node and Express service backed by MongoDB, with Cloudinary, SMTP and tawk.to as optional
          integrations. Right: this showcase website, a static Next.js app on Vercel whose only external link is WhatsApp. There is no connection between the two.
        </desc>
        <defs>
          <marker id="arrowhead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Existing platform */}
        <rect x="10" y="10" width="560" height="500" rx="24" fill="none" stroke="var(--border-strong)" strokeDasharray="4 6" />
        <text x="34" y="44" fontSize="12" fontWeight="800" letterSpacing="2" fill="var(--accent-text)" fontFamily="var(--font-sans)">
          EXISTING BUSINESS PLATFORM
        </text>
        <Node x={40} y={70} w={220} h={64} title="Public website" sub="React pages + chat widget" />
        <Node x={310} y={70} w={230} h={64} title="Admin panel" sub="Lazy-loaded React (22 screens)" />
        <Node x={140} y={200} w={300} h={84} title="Node.js + Express API" sub="Sessions · CSRF · permissions · Zod" tone="dark" />
        <Node x={60} y={350} w={200} h={64} title="MongoDB" sub="Mongoose models" />
        <Node x={320} y={350} w={220} h={64} title="Cloudinary / disk" sub="Images via Sharp" />
        <Node x={60} y={440} w={200} h={50} title="SMTP (optional)" />
        <Node x={320} y={440} w={220} h={50} title="tawk.to (optional)" />
        <Arrow d="M150 134 L230 198" />
        <Arrow d="M425 134 L350 198" />
        <Arrow d="M230 284 L170 348" />
        <Arrow d="M350 284 L420 348" />
        <Arrow d="M180 284 C120 330 110 400 150 438" dashed />
        <Arrow d="M150 134 C40 250 40 420 320 465" dashed />

        {/* Divider */}
        <g>
          <line x1="600" y1="40" x2="600" y2="480" stroke="var(--border-strong)" />
          <rect x="574" y="236" width="52" height="52" rx="26" fill="var(--bg-elevated)" stroke="var(--error)" />
          <path d="M588 262 h24" stroke="var(--error)" strokeWidth="2" />
          <text x="600" y="312" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--error)" fontFamily="var(--font-sans)">
            not connected
          </text>
        </g>

        {/* Showcase */}
        <rect x="630" y="10" width="340" height="500" rx="24" fill="none" stroke="var(--accent)" />
        <text x="654" y="44" fontSize="12" fontWeight="800" letterSpacing="2" fill="var(--accent-text)" fontFamily="var(--font-sans)">
          THIS SHOWCASE WEBSITE
        </text>
        <Node x={660} y={70} w={280} h={64} title="Visitor’s browser" sub="Menu · services · platform demos" />
        <Node x={660} y={200} w={280} h={84} title="Next.js on Vercel" sub="Static pages · image optimisation" tone="gold" />
        <Node x={660} y={350} w={130} h={64} title="Static data" sub="src/data/*.ts" />
        <Node x={810} y={350} w={130} h={64} title="WhatsApp" sub="wa.me link" tone="dark" />
        <Arrow d="M800 134 L800 198" />
        <Arrow d="M725 284 L725 348" />
        <Arrow d="M940 102 C990 160 990 300 880 348" />
      </svg>
      <figcaption className="mt-4 text-sm text-fg-muted">Dashed arrows are optional integrations. The showcase website has no database, API or credentials.</figcaption>
    </figure>
  );
}

export default function ArchitecturePage() {
  return (
    <>
      <PageHero
        eyebrow="Architecture & technology"
        title={
          <>
            Two systems, <em className="text-accent-text">clearly separate</em>
          </>
        }
        intro="The business platform is a full-stack application with a database. This website is a standalone, static showcase. They share a brand and a story, not a connection."
        crumbs={[
          { name: "Business platform", path: "/business-platform" },
          { name: "Architecture", path: "/architecture" },
        ]}
      />
      <section className="pb-16">
        <div className="container-page">
          <Reveal variant="scale" amount={0.1}>
            <ArchitectureDiagram />
          </Reveal>
          <p className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-surface p-5 text-sm text-fg-muted">
            <Unplug className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
            Nothing on this website reads from or writes to the business platform. Inquiries are sent by the visitor on WhatsApp, and every platform screen here uses
            demonstration data stored in the website’s own code.
          </p>
        </div>
      </section>
      <section className="border-t border-border bg-bg-elevated py-20 sm:py-24" aria-labelledby="stack-title">
        <div className="container-page">
          <SectionHeading id="stack-title" eyebrow="Technology" title="What each system is built with" />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              { title: "Existing business platform", items: EXISTING, accent: false },
              { title: "This showcase website", items: SHOWCASE, accent: true },
            ].map((col) => (
              <div key={col.title} className={col.accent ? "rounded-[2rem] border border-gold-500/40 bg-emerald-900 p-7 text-ivory-50" : "rounded-[2rem] border border-border bg-surface p-7"}>
                <h3 className={col.accent ? "font-display text-2xl !text-ivory-50" : "font-display text-2xl"}>{col.title}</h3>
                <dl className="mt-6 divide-y divide-current/10">
                  {col.items.map(([k, v]) => (
                    <div key={k} className="grid gap-1 py-3 sm:grid-cols-[13rem_1fr]">
                      <dt className="font-semibold">{k}</dt>
                      <dd className={col.accent ? "text-ivory-200/75" : "text-fg-muted"}>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 sm:py-24" aria-labelledby="security-title">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading id="security-title" eyebrow="Platform engineering" title="Documented safeguards in the platform" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              "Server-side sessions; only a hash of the token is stored",
              "CSRF token on every admin write",
              "Role-based permissions enforced on every admin route",
              "Login rate limit and per-account lockout",
              "Totals and balances always recomputed on the server",
              "Optimistic concurrency on invoices (no double payments)",
              "Uploads re-encoded, metadata stripped",
              "Activity log for sensitive actions, no secrets stored",
            ].map((s) => (
              <li key={s} className="rounded-2xl border border-border bg-surface p-4 text-sm">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
