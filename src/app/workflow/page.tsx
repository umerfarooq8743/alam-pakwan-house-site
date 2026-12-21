import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WorkflowDiagram } from "@/components/platform/WorkflowDiagram";
import { PageHero } from "@/components/ui/Section";
import { WORKFLOWS } from "@/data/workflows";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { showcaseNotice } from "@/data/showcase-notice";

export const metadata = pageMetadata({
  title: "Workflows & Customer Journey",
  description: "How a catering inquiry moves from first message to quotation, invoice, payment and confirmed booking at Alam Pakwan House.",
  path: "/workflow",
});

export default function WorkflowPage() {
  return (
    <>
      <PageHero
        eyebrow="Workflows"
        title={
          <>
            From first message to <em className="text-accent-text">confirmed booking</em>
          </>
        }
        intro="Five workflows, as documented in the business platform: the customer journey, the inquiry pipeline, quotations, invoices and payments, and live chat."
        crumbs={[{ name: "Workflows", path: "/workflow" }]}
      >
        <nav aria-label="Workflows on this page" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {WORKFLOWS.map((w) => (
              <li key={w.slug}>
                <a href={`#${w.slug}`} className="inline-flex rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-accent">
                  {w.eyebrow}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>
      {WORKFLOWS.map((w, i) => {
        const dark = i % 2 === 1;
        return (
          <section key={w.slug} id={w.slug} className={cn("scroll-mt-24 py-20 sm:py-24", dark ? "jaali bg-emerald-950 text-ivory-50" : i > 0 && "border-t border-border")} aria-labelledby={`${w.slug}-title`} data-testid="workflow-section">
            <div className="container-page">
              <p className={cn("eyebrow", dark && "!text-gold-400")}>{w.eyebrow}</p>
              <h2 id={`${w.slug}-title`} className={cn("mt-3 max-w-3xl text-display-md", dark && "!text-ivory-50")}>
                {w.title}
              </h2>
              <p className={cn("mt-4 max-w-2xl text-lg", dark ? "text-ivory-200/80" : "text-fg-muted")}>{w.intro}</p>
              <div className="mt-12">
                <WorkflowDiagram wf={w} tone={dark ? "dark" : "default"} />
              </div>
            </div>
          </section>
        );
      })}
      <section className="border-t border-border py-16">
        <div className="container-page flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-2xl text-heading">See these workflows on real screens.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/platform-showcase" className="btn btn-primary">
              Screen showcase <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={showcaseNotice.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Get a platform like this
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
