import { ReportsClient } from "@/components/charts/ReportsClient";
import { PageHero } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Reports & Analytics",
  description: "Interactive demonstration of the reports in the Alam Pakwan House business platform: inquiry trends, pipeline, finances, collections, events and follow-ups.",
  path: "/reports-analytics",
});

export default function ReportsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reports & analytics"
        title={
          <>
            The numbers that <em className="text-accent-text">run the week</em>
          </>
        }
        intro="Six interactive reports from the business platform. Hover for details, or switch any chart to a table. All figures are demonstration data: they illustrate the reports and are not the business’s real results."
        crumbs={[
          { name: "Business platform", path: "/business-platform" },
          { name: "Reports & analytics", path: "/reports-analytics" },
        ]}
      />
      <section className="pb-24">
        <div className="container-page">
          <ReportsClient />
        </div>
      </section>
    </>
  );
}
