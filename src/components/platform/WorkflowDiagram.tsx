"use client";

import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, CornerDownRight, XCircle } from "lucide-react";
import type { Workflow } from "@/data/workflows";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.7, 0.2, 1] as const;

/** Animated workflow visual. Three layouts: connected line, status pipeline, numbered grid. */
/** Framer Motion respects the visitor’s reduced-motion setting. */
export function WorkflowDiagram({ wf, tone = "default" }: { wf: Workflow; tone?: "default" | "dark" }) {
  return (
    <MotionConfig reducedMotion="user">
      <WorkflowDiagramInner wf={wf} tone={tone} />
    </MotionConfig>
  );
}

function WorkflowDiagramInner({ wf, tone = "default" }: { wf: Workflow; tone?: "default" | "dark" }) {
  const dark = tone === "dark";

  if (wf.layout === "pipeline") {
    return (
      <div>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6" aria-label={`${wf.title} steps`}>
          {wf.steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: EASE }}
              className="relative"
            >
              <div className={cn("h-full rounded-2xl border p-4", dark ? "border-ivory-50/15 bg-ivory-50/[0.04]" : "border-border bg-surface")}>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white dark:bg-gold-500 dark:text-emerald-950">{i + 1}</span>
                  <h3 className={cn("font-display text-lg", dark && "!text-ivory-50")}>{s.title}</h3>
                </div>
                <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-ivory-200/70" : "text-fg-muted")}>{s.text}</p>
              </div>
              {i < wf.steps.length - 1 && (
                <motion.span
                  className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 lg:block"
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 + 0.3 }}
                  aria-hidden="true"
                >
                  <ArrowRight className="h-4 w-4 text-accent" />
                </motion.span>
              )}
            </motion.li>
          ))}
        </ol>
        {wf.branch && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9 }}
            className={cn("mt-4 flex items-start gap-3 rounded-2xl border border-dashed p-4 lg:ml-[8%] lg:max-w-xl", dark ? "border-ivory-50/20" : "border-error/40 bg-error-bg/40")}
          >
            <CornerDownRight className="mt-0.5 h-5 w-5 shrink-0 text-error" aria-hidden="true" />
            <div>
              <p className="flex items-center gap-2 font-display text-lg text-heading">
                <XCircle className="h-4 w-4 text-error" aria-hidden="true" /> {wf.branch.title}
              </p>
              <p className="text-sm text-fg-muted">{wf.branch.text}</p>
            </div>
          </motion.div>
        )}
      </div>
    );
  }

  if (wf.layout === "numbered") {
    return (
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label={`${wf.title} steps`}>
        {wf.steps.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.1 + Math.floor(i / 3) * 0.15, ease: EASE }}
            className={cn("group relative overflow-hidden rounded-2xl border p-5", dark ? "border-ivory-50/15 bg-ivory-50/[0.04]" : "border-border bg-surface")}
          >
            <span className="absolute -right-2 -top-5 font-display text-[5.5rem] leading-none text-accent/10 transition-colors group-hover:text-accent/20" aria-hidden="true">
              {i + 1}
            </span>
            <p className="relative text-xs font-bold uppercase tracking-widest text-accent-text">Step {i + 1}</p>
            <h3 className={cn("relative mt-1.5 font-display text-xl", dark && "!text-ivory-50")}>{s.title}</h3>
            <p className={cn("relative mt-1.5 text-sm leading-relaxed", dark ? "text-ivory-200/70" : "text-fg-muted")}>{s.text}</p>
          </motion.li>
        ))}
      </ol>
    );
  }

  // "line": connected horizontal journey (vertical on mobile), with a drawing line.
  return (
    <div className="relative">
      <motion.span
        className="absolute left-5 top-0 h-full w-px origin-top bg-gradient-to-b from-accent to-accent/10 md:left-5 md:right-5 md:top-5 md:h-px md:w-auto md:origin-left md:bg-gradient-to-r"
        initial={{ scaleY: 0, scaleX: 0 }}
        whileInView={{ scaleY: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, ease: EASE }}
        aria-hidden="true"
      />
      <ol className={cn("relative grid gap-6 md:gap-3", wf.steps.length > 5 ? "md:grid-cols-7" : "md:grid-cols-4")} aria-label={`${wf.title} steps`}>
        {wf.steps.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.15 + i * 0.12, ease: EASE }}
            className="relative pl-14 md:pl-0 md:pt-14"
          >
            <span className={cn("absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent font-display", dark ? "bg-emerald-950 text-gold-300" : "bg-bg text-accent-text")}>{i + 1}</span>
            <h3 className={cn("font-display text-lg", dark && "!text-ivory-50")}>{s.title}</h3>
            <p className={cn("mt-1 text-sm leading-relaxed", dark ? "text-ivory-200/70" : "text-fg-muted")}>{s.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
