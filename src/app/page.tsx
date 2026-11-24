import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import {
  AboutTeaser,
  BrandIntro,
  EventExperiences,
  FeaturedMenu,
  FoodCategories,
  GalleryTeaser,
  PackagesSection,
  PlatformTeaser,
  ProcessSection,
  ServicesSection,
  TestimonialsSection,
  WhyChoose,
} from "@/components/home/sections";
import { CtaBand } from "@/components/catering/CtaBand";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeading } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQS } from "@/data/faqs";
import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Alam Pakwan House: Premium Pakistani Catering in Karachi" },
  alternates: { canonical: "/" },
};

const HOME_FAQS = FAQS.filter((f) => f.topic !== "Business platform").slice(0, 6);

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <AboutTeaser />
      <FeaturedMenu />
      <FoodCategories />
      <ServicesSection />
      <PackagesSection />
      <WhyChoose />
      <ProcessSection />
      <EventExperiences />
      <GalleryTeaser />
      <TestimonialsSection />
      <PlatformTeaser />
      <section className="border-t border-border py-20 sm:py-28" aria-labelledby="faq-title">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading id="faq-title" eyebrow="Questions" title="Good to know before you book" />
            <Link href="/faq" className="btn btn-outline mt-8">
              All FAQs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <FaqAccordion faqs={HOME_FAQS} />
        </div>
      </section>
      <CtaBand />
      <JsonLd data={faqJsonLd(HOME_FAQS)} />
    </>
  );
}
