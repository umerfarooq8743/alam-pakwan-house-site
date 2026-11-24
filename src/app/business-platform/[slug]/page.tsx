import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, KeyRound, Lightbulb, Target } from "lucide-react";
import type { Metadata } from "next";
import { Mockup } from "@/components/mockups/registry";
import { ModuleIcon } from "@/components/platform/ModuleIcon";
import { DemoNotice } from "@/components/ui/DemoBadge";
import { Breadcrumbs } from "@/components/ui/Section";
import { PLATFORM_MODULES, moduleBySlug } from "@/data/platform-modules";
import { workflowBySlug } from "@/data/workflows";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return PLATFORM_MODULES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/business-platform/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = moduleBySlug(slug);
  if (!m) return {};
  return pageMetadata({ title: `${m.title}: Business Platform Module`, description: m.summary, path: `/business-platform/${m.slug}` });
}

export default async function ModulePage({ params }: PageProps<"/business-platform/[slug]">) {
  const { slug } = await params;
  const m = moduleBySlug(slug);
  if (!m) notFound();
  const idx = PLATFORM_MODULES.indexOf(m);
  const prev = PLATFORM_MODULES[idx - 1];
  const next = PLATFORM_MODULES[idx + 1];
  const wf = m.workflow ? workflowBySlug(m.workflow) : undefined;
  // Alternate the composition so consecutive modules don't look identical.
  const flip = idx % 2 === 1;

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-40 -top-20 h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div className="container-page relative pb-12 pt-8 sm:pt-12">
          <Breadcrumbs items={[{ name: "Business platform", path: "/business-platform" }, { name: m.title, path: `/business-platform/${m.slug}` }]} />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-800 text-gold-300 dark:bg-emerald-700">
              <ModuleIcon icon={m.icon} className="h-6 w-6" />
            </span>
            <p className="eyebrow">
              Module {String(m.number).padStart(2, "0")} · {m.group}
            </p>
          </div>
          <h1 className="mt-5 max-w-3xl text-display-xl">{m.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted">{m.summary}</p>
        </div>
      </section>

      <section className="pb-16" aria-label={`${m.title} interface demonstration`}>
        <div className="container-page">
          <Mockup name={m.mockup} />
          <DemoNotice className="mt-4" />
        </div>
      </section>

      <section className="border-t border-border bg-bg-elevated py-16 sm:py-24">
        <div className={cn("container-page grid gap-10 lg:grid-cols-[1fr_1.2fr]", flip && "lg:grid-cols-[1.2fr_1fr]")}>
          <div className={cn("space-y-6", flip && "lg:order-2")}>
            <div className="rounded-card border border-border bg-surface p-7">
              <h2 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.18em] text-saffron-600 dark:text-[#e9a35c]">
                <Target className="h-4 w-4" aria-hidden="true" /> The business problem
              </h2>
              <p className="mt-3 font-display text-xl leading-snug text-heading">{m.problem}</p>
            </div>
            <div className="rounded-card border border-gold-500/40 bg-emerald-900 p-7 text-ivory-50">
              <h2 className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                <Lightbulb className="h-4 w-4" aria-hidden="true" /> Business benefit
              </h2>
              <p className="mt-3 font-display text-xl leading-snug">{m.benefit}</p>
            </div>
            {m.permission && (
              <p className="flex items-center gap-2 text-sm text-fg-muted">
                <KeyRound className="h-4 w-4 text-accent-text" aria-hidden="true" /> Controlled by the <code className="rounded bg-surface-muted px-1.5 py-0.5 text-xs">{m.permission}</code> permission.
              </p>
            )}
          </div>
          <div className={cn(flip && "lg:order-1")}>
            <h2 className="text-display-sm">How it works</h2>
            <ol className="mt-6 space-y-4">
              {m.howItWorks.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent font-display text-sm text-accent-text">{i + 1}</span>
                  <p className="pt-1 leading-relaxed">{s}</p>
                </li>
              ))}
            </ol>
            <h2 className="mt-12 text-display-sm">Key capabilities</h2>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {m.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-2.5 rounded-xl border border-border bg-surface px-4 py-3 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" /> {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {wf && (
        <section className="py-16 sm:py-20" aria-labelledby="wf-title">
          <div className="container-page">
            <p className="eyebrow">Related workflow</p>
            <h2 id="wf-title" className="mt-3 text-display-sm">
              {wf.title}
            </h2>
            <ol className="mt-8 flex flex-wrap items-center gap-2">
              {wf.steps.map((s, i) => (
                <li key={s.title} className="flex items-center gap-2">
                  <span className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm font-semibold">{s.title}</span>
                  {i < wf.steps.length - 1 && <ArrowRight className="h-4 w-4 text-fg-subtle" aria-hidden="true" />}
                </li>
              ))}
            </ol>
            <Link href={`/workflow#${wf.slug}`} className="mt-6 inline-flex items-center gap-1.5 font-semibold text-accent-text hover:underline">
              Open the workflow diagram <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      <nav aria-label="Module navigation" className="border-t border-border">
        <div className="container-page grid gap-4 py-10 sm:grid-cols-2">
          {prev ? (
            <Link href={`/business-platform/${prev.slug}`} className="group rounded-card border border-border p-5 hover:border-accent">
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-fg-subtle">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous
              </span>
              <span className="mt-1 block font-display text-xl text-heading">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/business-platform/${next.slug}`} className="group rounded-card border border-border p-5 text-right hover:border-accent">
              <span className="flex items-center justify-end gap-1.5 text-xs font-bold uppercase tracking-widest text-fg-subtle">
                Next <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1 block font-display text-xl text-heading">{next.title}</span>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
