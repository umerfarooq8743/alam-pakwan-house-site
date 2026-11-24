import { PageHero } from "@/components/ui/Section";
import { BUSINESS, mailHref, telHref } from "@/config/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Inquiry Terms", description: `How catering inquiries and bookings work at ${BUSINESS.name}.`, path: "/terms" });

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Inquiry terms" title="How inquiries and bookings work" crumbs={[{ name: "Inquiry terms", path: "/terms" }]} />
      <section className="pb-24">
        <div className="container-page prose-brand max-w-3xl">
          <h2>An inquiry is not a booking</h2>
          <p>
            Sending the inquiry form, a WhatsApp message or calling us is a request for information. A booking is confirmed only after we have discussed your
            requirements and agreed the menu, quantities, date, price and any payment terms directly with you.
          </p>
          <h2>Menus and prices</h2>
          <p>
            Dishes and packages shown on this website are for guidance. Final pricing depends on guest count, menu, date, location and service requirements, and is
            confirmed in your quotation.
          </p>
          <h2>Photographs</h2>
          <p>Photographs on this website are representative images used to illustrate dishes and are marked as such. They are not photos of specific events.</p>
          <h2>Business platform showcase</h2>
          <p>
            The business platform pages show demonstration screens with sample data. Names, figures and records shown there are fictional and are not customer or
            financial information.
          </p>
          <h2>Dietary needs and allergies</h2>
          <p>Please tell us about any allergies or dietary requirements when you inquire, so we can advise you before you confirm a menu.</p>
          <h2>Questions</h2>
          <p>
            Contact us on <a href={telHref()} className="underline">{BUSINESS.phone}</a> or <a href={mailHref()} className="underline">{BUSINESS.email}</a> if anything is unclear.
          </p>
        </div>
      </section>
    </>
  );
}
