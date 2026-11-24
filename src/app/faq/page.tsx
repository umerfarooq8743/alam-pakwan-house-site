import { CtaBand } from "@/components/catering/CtaBand";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQS } from "@/data/faqs";
import type { FaqTopic } from "@/data/types";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Catering FAQs",
  description: "Answers about catering inquiries, quotations, packages, dish units, availability, payments and the Alam Pakwan House business platform.",
  path: "/faq",
});

const TOPICS: FaqTopic[] = ["Ordering", "Menu & packages", "Quotations & payment", "Contact", "Business platform"];

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions, answered" intro="Everything you might want to know before sending an inquiry." crumbs={[{ name: "FAQ", path: "/faq" }]} />
      <section className="pb-16">
        <div className="container-page grid gap-12 lg:grid-cols-[14rem_1fr]">
          <nav aria-label="FAQ topics" className="hidden lg:block">
            <ul className="sticky top-28 space-y-1">
              {TOPICS.map((t) => (
                <li key={t}>
                  <a href={`#${t.replace(/\W+/g, "-").toLowerCase()}`} className="block rounded-lg px-3 py-2 text-sm font-semibold text-fg-muted hover:bg-surface-muted hover:text-heading">
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-14">
            {TOPICS.map((t) => (
              <section key={t} id={t.replace(/\W+/g, "-").toLowerCase()} aria-labelledby={`${t}-h`}>
                <h2 id={`${t}-h`} className="text-display-sm">
                  {t}
                </h2>
                <FaqAccordion faqs={FAQS.filter((f) => f.topic === t)} className="mt-4" />
              </section>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Message us on WhatsApp or call; we’re happy to help you plan." />
      <JsonLd data={faqJsonLd()} />
    </>
  );
}
