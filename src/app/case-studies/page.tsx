import Link from "next/link";
import { ArrowRight, CalendarCheck, FileText, Inbox, MessageSquare, Receipt, Wallet } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/ui/Section";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { DEMO_QUOTATION } from "@/data/demo-invoices";
import { formatPKR, quotationTotals } from "@/lib/quotation";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Illustrative Case Studies",
  description: "Illustrative workflow scenarios showing how the Alam Pakwan House business platform takes an inquiry to a quotation and a confirmed catering booking.",
  path: "/case-studies",
});

const total = quotationTotals(DEMO_QUOTATION).total;

const SCENARIOS = [
  {
    title: "From customer inquiry to quotation and confirmed catering booking",
    setting: "A family plans a birthday dinner for about 80 guests and finds the website.",
    steps: [
      { Icon: MessageSquare, title: "Chat on the website", text: "The visitor asks about dates and dishes through the chat bubble." },
      { Icon: Inbox, title: "Logged as an inquiry", text: "Staff use “Log as inquiry”; a reference is created and the inquiry is assigned to a sales team member." },
      { Icon: FileText, title: "Quotation built from the menu", text: `Biryani by the deg, karahi by the kg, kababs by the dozen. Discount applied; total ${formatPKR(total)} (demo rates).` },
      { Icon: CalendarCheck, title: "Follow-up, then confirmed", text: "A follow-up date reminds the team to call back. The customer confirms; the status moves to Confirmed and the event appears on the calendar." },
    ],
  },
  {
    title: "A walk-in wedding order with part payments",
    setting: "A family visits the kitchen to book barat catering for 400 guests.",
    steps: [
      { Icon: Inbox, title: "Walk-in recorded", text: "Staff add the order via “+ New → Phone order”, choosing Walk-in as the source." },
      { Icon: Receipt, title: "Invoice from the quotation", text: "Once the menu is agreed, an invoice is pre-filled from the quotation and numbered automatically." },
      { Icon: Wallet, title: "Advance and instalments", text: "An advance by bank transfer and a cash instalment are recorded; the balance and status update each time." },
      { Icon: CalendarCheck, title: "Collected before the event", text: "The to-collect list on the dashboard shows what remains until the invoice is marked Paid." },
    ],
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title={
          <>
            How a booking comes together, <em className="text-accent-text">step by step</em>
          </>
        }
        intro="These are illustrative scenarios built from the platform’s documented workflows. They are not real customers or outcomes, and no results are claimed."
        crumbs={[
          { name: "Business platform", path: "/business-platform" },
          { name: "Case studies", path: "/case-studies" },
        ]}
      >
        <DemoBadge className="mt-6" label="Illustrative scenario" />
      </PageHero>
      <section className="pb-24">
        <div className="container-page space-y-10">
          {SCENARIOS.map((s, si) => (
            <Reveal key={s.title} as="article" className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-card">
              <header className="border-b border-border bg-bg-elevated p-7 sm:p-10">
                <p className="eyebrow">Scenario {si + 1}</p>
                <h2 className="mt-3 max-w-3xl text-display-md">{s.title}</h2>
                <p className="mt-3 max-w-2xl text-fg-muted">{s.setting}</p>
              </header>
              <ol className="grid gap-px bg-border md:grid-cols-4">
                {s.steps.map(({ Icon, title, text }, i) => (
                  <li key={title} className="bg-surface p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent-text">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-3xl text-fg-subtle/30">{i + 1}</span>
                    </div>
                    <h3 className="mt-5 font-display text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          ))}
          <div className="flex flex-wrap gap-3">
            <Link href="/platform-showcase" className="btn btn-primary">
              Try the screens <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/workflow" className="btn btn-outline">
              All workflows
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
