import { ShowcaseViewer, type ShowcaseScreen } from "@/components/platform/ShowcaseViewer";
import { PageHero } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Platform Screen Showcase",
  description: "High-fidelity demonstration screens of the Alam Pakwan House business platform, viewable on desktop, tablet and mobile.",
  path: "/platform-showcase",
});

const SCREENS: ShowcaseScreen[] = [
  { key: "dashboard", title: "Dashboard", caption: "KPI tiles, weekly inquiries, pipeline, money panel, to-collect list, upcoming events, follow-ups and recent activity." },
  { key: "inquiries", title: "Inquiries", caption: "Status tabs with counts, search, assignment, follow-up dates and quotation amounts. Try the tabs and search." },
  { key: "inquiry-detail", title: "Inquiry details", caption: "Customer and event details, status timeline, notes, linked documents and the full history. Change the status." },
  { key: "quotation", title: "Quotation builder", caption: "Pick dishes, change quantities, discount and tax: totals follow the platform’s calculation rules." },
  { key: "quotation-pdf", title: "Quotation PDF", caption: "The branded document customers receive, ready to download or share on WhatsApp." },
  { key: "invoices", title: "Invoices", caption: "Numbered invoices with totals, balances, payment history and statuses. Select an invoice." },
  { key: "payments", title: "Payments", caption: "Record a payment: the balance and status update, and overpayment is blocked." },
  { key: "calendar", title: "Events calendar", caption: "Every event by date, coloured by status, with an upcoming list. Switch months." },
  { key: "chat", title: "Live chat", caption: "Conversation list, message thread, quick replies and “Log as inquiry”. Send a reply." },
  { key: "menu", title: "Menu management", caption: "Dishes with photos, multiple selling units, and availability, featured and publishing toggles." },
  { key: "packages", title: "Packages", caption: "Package list and editor with included dishes, event types, inclusions and add-ons." },
  { key: "team", title: "Team", caption: "Team members with roles and status, plus built-in and custom role cards." },
  { key: "permissions", title: "Permissions", caption: "The permission matrix for every role. Tick boxes on the custom role." },
  { key: "activity", title: "Activity log", caption: "Who changed what, with previous and new values. Search and filter by module." },
  { key: "settings", title: "Settings", caption: "Business details, homepage, announcement bar, PDFs, chat, SEO and price visibility." },
  { key: "analytics", title: "Analytics", caption: "Inquiry trends and the financial overview, with tooltips and a table view." },
];

export default function PlatformShowcasePage() {
  return (
    <>
      <PageHero
        eyebrow="Screen showcase"
        title={
          <>
            Sixteen screens, <em className="text-accent-text">fully interactive</em>
          </>
        }
        intro="Every screen is a live React recreation of the business platform, filled with clearly labelled demonstration data. Switch device, zoom in, or open fullscreen."
        crumbs={[
          { name: "Business platform", path: "/business-platform" },
          { name: "Screen showcase", path: "/platform-showcase" },
        ]}
      />
      <section className="pb-24">
        <div className="container-page">
          <ShowcaseViewer screens={SCREENS} />
        </div>
      </section>
    </>
  );
}
