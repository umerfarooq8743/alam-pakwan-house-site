import { BUSINESS } from "@/config/business";
import type { Faq } from "./types";
import { showcaseNotice } from "./showcase-notice";

/**
 * FAQs. "source" entries are the original project's published FAQs.
 * "docs" entries restate facts from its README/DOCUMENTATION (nothing new is claimed).
 */
export const FAQS: Faq[] = [
  {
    id: "faq-showcase",
    topic: "Business platform",
    origin: "docs",
    question: "Is this website a showcase? Do I need to log in?",
    answer: `No login is needed. ${showcaseNotice.body}`,
  },
  {
    id: "faq-booking",
    topic: "Ordering",
    origin: "source",
    question: "Is my booking confirmed when I send an inquiry?",
    answer:
      "No. An inquiry (the form, WhatsApp or a call) is a request for information. We will contact you to discuss the menu, quantities and quotation, and your booking is confirmed only after we agree the details together.",
  },
  {
    id: "faq-prices",
    topic: "Quotations & payment",
    origin: "source",
    question: "Why don’t you show fixed prices?",
    answer:
      "Catering prices depend on the menu, number of guests, date and location. Share your event details and we will prepare a quotation for your exact requirements.",
  },
  {
    id: "faq-package-change",
    topic: "Menu & packages",
    origin: "source",
    question: "Can I change the dishes in a package?",
    answer: "Yes. Our packages are starting points: dishes and quantities can be swapped, added or removed to suit your event and budget.",
  },
  {
    id: "faq-contact",
    topic: "Contact",
    origin: "source",
    question: "What is the quickest way to reach you?",
    answer: `Call or WhatsApp us on ${BUSINESS.phone}, or send the inquiry form on this website. It opens WhatsApp with your event details ready to send.`,
  },
  {
    id: "faq-area",
    topic: "Ordering",
    origin: "source",
    question: "Do you cater outside Malir?",
    answer: "We cater events in Karachi. Tell us your event location when you contact us and we will confirm the arrangements for your area.",
  },
  {
    id: "faq-units",
    topic: "Menu & packages",
    origin: "docs",
    question: "How are dishes sold: by kg, by deg or per person?",
    answer:
      "It depends on the dish. Biryani and pulao can be ordered per kg or by the deg, kababs per piece or dozen, drinks per glass or jug, and so on. Each dish page lists its units; the exact quantity is planned with you for your guest count.",
  },
  {
    id: "faq-availability",
    topic: "Menu & packages",
    origin: "docs",
    question: "Is every dish on the menu always available?",
    answer:
      "Every dish is prepared fresh for your order, so availability depends on your date and quantities. Some items, like seasonal juices, vary through the year. Ask about the dishes you want and we will confirm them for your date.",
  },
  {
    id: "faq-dietary",
    topic: "Ordering",
    origin: "docs",
    question: "Can you handle allergies or dietary needs?",
    answer: "Please tell us about any allergies or dietary requirements when you inquire, so we can advise you before you confirm a menu.",
  },
  {
    id: "faq-quotation",
    topic: "Quotations & payment",
    origin: "docs",
    question: "What does a quotation include?",
    answer:
      "A quotation lists each dish with its quantity, unit and rate, then the subtotal, any discount, tax where applicable and the grand total. The team can share it as a branded PDF, including on WhatsApp.",
  },
  {
    id: "faq-payment",
    topic: "Quotations & payment",
    origin: "docs",
    question: "How do invoices and payments work?",
    answer:
      "Once the menu is agreed, the team can issue a sales invoice. Payments, including part payments, are recorded against it and the balance is kept up to date. Payment terms are agreed directly with you.",
  },
  {
    id: "faq-platform",
    topic: "Business platform",
    origin: "docs",
    question: "What is the Alam Pakwan House business platform?",
    answer:
      "It is the private management system behind the business: inquiries, follow-ups, quotations, invoices, payments, the events calendar, live chat, menu and website content, and team permissions in one place. The showcase on this website uses demonstration data only.",
  },
  {
    id: "faq-platform-connected",
    topic: "Business platform",
    origin: "docs",
    question: "Is this website connected to the business platform?",
    answer:
      "No. This website is a standalone showcase. Inquiries from it go straight to WhatsApp, and every screen in the platform showcase is a demonstration built with sample data.",
  },
  {
    id: "faq-communication",
    topic: "Contact",
    origin: "docs",
    question: "Will you follow up after I send an inquiry?",
    answer:
      "Yes. The team keeps a record of each inquiry with a follow-up date, so they can call or message you back about the menu and quotation.",
  },
];
