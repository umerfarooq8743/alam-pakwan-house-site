import { HandHeart, Leaf, Sparkles, Users, UtensilsCrossed, MessagesSquare } from "lucide-react";
import { CtaBand } from "@/components/catering/CtaBand";
import { ChallengesSection, JourneySection } from "@/components/catering/JourneySections";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero, SectionHeading } from "@/components/ui/Section";
import { BUSINESS } from "@/config/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Our Karachi Catering Kitchen",
  description: `${BUSINESS.name} is a family catering kitchen in Malir, Karachi, cooking biryani, pulao, qorma, kababs and halwa for weddings, dawats and events.`,
  path: "/about",
  image: "biryani-handi",
});

/** Values verbatim from the original project's About settings. */
const VALUES = [
  { Icon: Leaf, title: "Desi taste, honestly made", text: "Familiar spices, fresh ingredients and recipes cooked the traditional way. Nothing rushed." },
  { Icon: Users, title: "Planned around your event", text: "Menus, quantities and timings are discussed with you before anything is confirmed." },
  { Icon: HandHeart, title: "Care at every scale", text: "A family dawat or a full wedding: each dish leaves our kitchen the way we would serve it at home." },
];

const APPROACH = [
  { Icon: UtensilsCrossed, title: "Food presentation", text: "Dishes are prepared to be served with pride: deg biryani, pulao, karahi and kababs, finished with dessert." },
  { Icon: MessagesSquare, title: "Customer service", text: "We listen to the occasion, the number of guests and the dishes that matter to you, then plan a menu that fits." },
  { Icon: Sparkles, title: "Hospitality", text: "Food for a celebration should taste like it was made at home, by people who care how your guests feel." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            A family kitchen, cooking for <em className="text-accent-text">your family’s biggest days</em>
          </>
        }
        intro={`${BUSINESS.name} is a Karachi catering kitchen built around one idea: food for a celebration should taste like it was made at home, by people who care how your guests feel.`}
        crumbs={[{ name: "About", path: "/about" }]}
      />

      <section className="pb-20 sm:pb-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="left">
            <Photo image="biryani-handi" alt="Biryani in a clay handi with raita" sizes="(min-width:1024px) 45vw, 100vw" className="clip-arch aspect-[4/5] shadow-lift" showNote />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Our story" title="Known for the dishes Karachi gathers around" />
            <div className="prose-brand mt-6">
              <p className="text-lg">
                We are known for the dishes Karachi gathers around: slow-cooked biryani, fragrant pulao, rich qorma, kababs from the grill and halwa to finish. Every
                order is prepared fresh in our kitchen on RCD Road, Malir.
              </p>
              <p>
                We work closely with each family and organiser: we listen to the occasion, the number of guests and the dishes that matter to you, then plan quantities
                and a menu that fits. Whether it is a mehndi for two hundred or a quiet family dinner, the same care goes into every deg.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border bg-surface p-5">
                <dt className="text-xs font-bold uppercase tracking-widest text-fg-subtle">Kitchen</dt>
                <dd className="mt-1 font-display text-lg text-heading">RCD Road, Malir</dd>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-5">
                <dt className="text-xs font-bold uppercase tracking-widest text-fg-subtle">Serving</dt>
                <dd className="mt-1 font-display text-lg text-heading">Events across Karachi</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-bg-elevated py-20 sm:py-28" aria-labelledby="values-title">
        <div className="container-page">
          <SectionHeading id="values-title" align="center" eyebrow="What we believe" title="Our values" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {VALUES.map(({ Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 100} className="relative overflow-hidden rounded-card border border-border bg-surface p-8 text-center">
                <span className="absolute -right-4 -top-6 font-display text-[7rem] leading-none text-accent/10" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-800 text-gold-300 dark:bg-emerald-700">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-2xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-fg-muted">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-28" aria-labelledby="approach-title">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading id="approach-title" eyebrow="Our hospitality approach" title="How we look after your guests" />
          <ul className="space-y-4">
            {APPROACH.map(({ Icon, title, text }) => (
              <Reveal as="li" key={title} className="flex gap-5 rounded-2xl border border-border bg-surface p-6">
                <Icon className="h-6 w-6 shrink-0 text-accent-text" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-fg-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ChallengesSection />
      <JourneySection />
      <CtaBand />
    </>
  );
}
