import Link from "next/link";
import { ArrowRight, Calculator, CalendarClock, ClipboardList, FileQuestion, MessageCircleQuestion, NotebookPen } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Section";
import { workflowBySlug } from "@/data/workflows";

/** Common customer pain points when planning catering. General, not claims about competitors. */
const CHALLENGES = [
  { Icon: FileQuestion, title: "Choosing a suitable menu", text: "Which dishes suit a barat, a mehndi or an office lunch, and how many to serve?" },
  { Icon: MessageCircleQuestion, title: "Understanding the options", text: "Per kg, per deg, per person: catering units are confusing if you rarely order." },
  { Icon: ClipboardList, title: "Planning event requirements", text: "Guest count, timing, venue and service all affect what you need to order." },
  { Icon: Calculator, title: "Coordinating quotations", text: "Comparing quotes is hard when they aren’t itemised the same way." },
  { Icon: NotebookPen, title: "Communicating event details", text: "Details shared across calls and chats get lost or misremembered." },
  { Icon: CalendarClock, title: "Keeping the booking on track", text: "Dates, changes and payments need to be clear to both sides." },
];

export function ChallengesSection() {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="challenges-title">
      <div className="container-page">
        <SectionHeading
          id="challenges-title"
          eyebrow="The challenge"
          title="Planning food for a big day shouldn’t be stressful"
          intro="Most families and organisers only arrange catering a few times. These are the questions that usually make it harder than it needs to be."
        />
        <Stagger as="ul" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CHALLENGES.map(({ Icon, title, text }) => (
            <StaggerItem as="li" key={title} className="rounded-card border border-border bg-surface p-6">
              <Icon className="h-6 w-6 text-saffron-500" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function JourneySection() {
  const wf = workflowBySlug("customer")!;
  return (
    <section className="jaali bg-emerald-950 py-20 text-ivory-50 sm:py-28" aria-labelledby="journey-title">
      <div className="container-page">
        <SectionHeading id="journey-title" tone="dark" eyebrow="Our approach" title="A clear path from first look to confirmed booking" intro={wf.intro} />
        <ol className="relative mt-14 grid gap-6 md:grid-cols-7 md:gap-3">
          <span className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-gold-500/60 via-gold-500/30 to-transparent md:left-0 md:top-5 md:h-px md:w-full md:bg-gradient-to-r" aria-hidden="true" />
          {wf.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="relative pl-14 md:pl-0 md:pt-14">
              <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/50 bg-emerald-950 font-display text-gold-300">{i + 1}</span>
              <h3 className="font-display text-lg !text-ivory-50">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ivory-200/70">{s.text}</p>
            </Reveal>
          ))}
        </ol>
        <Link href="/workflow" className="btn btn-outline-light mt-12">
          See every workflow <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
