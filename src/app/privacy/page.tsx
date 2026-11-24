import { PageHero } from "@/components/ui/Section";
import { BUSINESS, mailHref, telHref } from "@/config/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy", description: `How ${BUSINESS.name} handles your contact details.`, path: "/privacy" });

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy policy" intro="A plain-language explanation of what we collect and why." crumbs={[{ name: "Privacy policy", path: "/privacy" }]} />
      <section className="pb-24">
        <div className="container-page prose-brand max-w-3xl">
          <h2>What this website collects</h2>
          <p>
            This website does not store your details. When you use the inquiry form, your details are placed into a WhatsApp message on your own device. Nothing is
            sent until you choose to send that message in WhatsApp.
          </p>
          <h2>What we collect when you contact us</h2>
          <p>
            When you send us an inquiry by WhatsApp, phone or email, we receive the details you give us, such as your name, phone number, email, event date, guest
            count, location and any requirements you share.
          </p>
          <h2>How we use it</h2>
          <p>
            We use these details only to respond to your inquiry, discuss your event, prepare a quotation and arrange catering you have agreed to. We do not sell your
            information or share it with third parties for marketing.
          </p>
          <h2>Third-party services</h2>
          <p>
            Links to WhatsApp, Google Maps, Instagram, Facebook and YouTube are governed by those services’ own privacy policies. The website is hosted on Vercel.
          </p>
          <h2>Cookies and storage</h2>
          <p>
            The website does not use advertising or tracking cookies. If you switch between light and dark mode, your browser remembers that choice locally on your
            device.
          </p>
          <h2>Your choices</h2>
          <p>
            To access, correct or delete your information, contact us at <a href={mailHref("Privacy request")} className="underline">{BUSINESS.email}</a> or{" "}
            <a href={telHref()} className="underline">{BUSINESS.phone}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
