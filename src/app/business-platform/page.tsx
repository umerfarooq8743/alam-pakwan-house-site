import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, Check, X } from "lucide-react";
import { AuthorSpotlight } from "@/components/layout/AuthorCredit";
import { Mockup } from "@/components/mockups/registry";
import { ModuleIcon } from "@/components/platform/ModuleIcon";
import { DemoNotice } from "@/components/ui/DemoBadge";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { PageHero, SectionHeading } from "@/components/ui/Section";
import { MODULE_GROUPS, PLATFORM_MODULES } from "@/data/platform-modules";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Business Management Platform",
  description:
    "The Alam Pakwan House business platform: inquiries, follow-ups, quotations, invoices, payments, events calendar, live chat, menu and content management, team permissions and reports. Shown with demonstration data.",
  path: "/business-platform",
});

/** Factual comparison: an unstructured manual workflow vs the documented platform capability. */
const COMPARISON = [
  { area: "Inquiry tracking", manual: "Spread across calls, WhatsApp chats and notebooks", platform: "One list with references, sources and status tabs" },
  { area: "Customer follow-ups", manual: "Depends on someone remembering", platform: "Follow-up dates surfaced on the dashboard and in notifications" },
  { area: "Quotations", manual: "Typed or hand-written; totals worked out by hand", platform: "Built from the menu; totals, discount and tax calculated; branded PDF" },
  { area: "Invoices", manual: "Paper bills, hard to search", platform: "Numbered invoices with recomputed totals and status" },
  { area: "Payments", manual: "Advances and balances tracked separately", platform: "Part payments recorded against the invoice; balance always current" },
  { area: "Event scheduling", manual: "Wall calendar or memory", platform: "Monthly calendar by event date, coloured by status" },
  { area: "Team permissions", manual: "Shared logins, all-or-nothing access", platform: "Individual accounts; 5 built-in roles plus custom roles" },
  { area: "Activity history", manual: "No record of who changed what", platform: "Activity log with user, time and before/after values" },
];

export default function BusinessPlatformPage() {
  return (
    <>
      <PageHero
        tone="dark"
        eyebrow="Business management platform"
        title={
          <>
            The operating system <em className="text-gold-300">behind the kitchen</em>
          </>
        }
        intro="Alam Pakwan House has its own business platform: 22 modules that take a catering inquiry from first message to quotation, invoice, payment and event day, with the website content and team access managed in the same place."
        crumbs={[{ name: "Business platform", path: "/business-platform" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/platform-showcase" className="btn btn-gold btn-lg">
            View the screens <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/workflow" className="btn btn-outline-light btn-lg">
            See the workflows
          </Link>
        </div>
        <p className="mt-6 max-w-2xl text-sm text-ivory-200/60">
          This page is a product showcase. The screens below are React recreations with demonstration data. This website is not connected to the live platform.
        </p>
      </PageHero>

      <section className="relative -mt-2 bg-emerald-950 pb-20 sm:pb-28">
        <div className="container-page">
          <Reveal variant="scale" amount={0.05}>
            <Mockup name="dashboard" />
          </Reveal>
          <DemoNotice onDark className="mt-4 !text-ivory-200/70" />
        </div>
      </section>

      <section className="py-20 sm:py-28" aria-labelledby="modules-title">
        <div className="container-page">
          <SectionHeading id="modules-title" eyebrow="22 modules" title="Everything a catering business runs on" intro="Grouped the way the team uses them day to day. Open any module to see how it works." />
          <div className="mt-14 space-y-14">
            {MODULE_GROUPS.map((g) => (
              <div key={g}>
                <h3 className="flex items-center gap-3 font-sans text-sm font-bold uppercase tracking-[0.18em] text-fg-subtle">
                  <span className="h-px w-8 bg-accent" aria-hidden="true" /> {g}
                </h3>
                <Stagger as="ul" className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" gap={0.05}>
                  {PLATFORM_MODULES.filter((m) => m.group === g).map((m) => (
                    <StaggerItem as="li" key={m.slug}>
                      <Link href={`/business-platform/${m.slug}`} className="group flex h-full flex-col rounded-card border border-border bg-surface p-6 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-accent hover:shadow-lift" data-testid="module-card">
                        <span className="flex items-center justify-between">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-800 text-gold-300 transition-transform duration-300 group-hover:scale-110 dark:bg-emerald-700">
                            <ModuleIcon icon={m.icon} />
                          </span>
                          <span className="font-display text-sm text-fg-subtle">{String(m.number).padStart(2, "0")}</span>
                        </span>
                        <span className="mt-5 font-display text-xl text-heading">{m.title}</span>
                        <span className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{m.summary}</span>
                        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent-text">
                          How it works <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </Link>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-bg-elevated py-20 sm:py-28" aria-labelledby="benefits-title">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-border bg-surface p-8">
            <p className="eyebrow">For customers</p>
            <h2 id="benefits-title" className="mt-3 text-display-sm">
              What customers get
            </h2>
            <ul className="mt-6 space-y-3">
              {["Menu discovery by category and search", "Food and service pages for each occasion", "Package information as a starting point", "Direct communication on WhatsApp, phone or chat", "Structured inquiry submission", "Itemised, quotation-based planning"].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" /> {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] border border-gold-500/40 bg-emerald-900 p-8 text-ivory-50">
            <p className="eyebrow !text-gold-400">For the business</p>
            <h2 className="mt-3 text-display-sm !text-ivory-50">What the team gets</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Centralised inquiry records", "Follow-up organisation", "Structured quotations", "Invoice tracking", "Payment visibility", "Event calendar", "Content management", "Team permissions", "Activity history"].map((b) => (
                <li key={b} className="flex items-start gap-3 text-ivory-100">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" /> {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28" aria-labelledby="compare-title">
        <div className="container-page">
          <SectionHeading
            id="compare-title"
            eyebrow="Comparison"
            title="An unstructured workflow vs the platform"
            intro="A factual comparison of how these jobs are typically done without a system, and what the platform documents as its capability. No named competitors."
          />
          <div className="mt-12 overflow-x-auto rounded-card border border-border bg-surface">
            <table className="w-full min-w-[40rem] text-left">
              <caption className="sr-only">Manual workflow compared with the business platform</caption>
              <thead className="border-b border-border text-xs uppercase tracking-wider text-fg-subtle">
                <tr>
                  <th scope="col" className="p-5">Area</th>
                  <th scope="col" className="p-5">Unstructured manual workflow</th>
                  <th scope="col" className="p-5 text-heading">
                    <span className="inline-flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-accent-text" aria-hidden="true" /> Business platform
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {COMPARISON.map((r) => (
                  <tr key={r.area}>
                    <th scope="row" className="p-5 font-display text-base font-normal text-heading">
                      {r.area}
                    </th>
                    <td className="p-5 text-fg-muted">
                      <span className="flex gap-2">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-error" aria-hidden="true" /> {r.manual}
                      </span>
                    </td>
                    <td className="p-5">
                      <span className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" /> {r.platform}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/architecture" className="btn btn-outline">
              How it’s built <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/case-studies" className="btn btn-outline">
              Illustrative case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <AuthorSpotlight />
    </>
  );
}
