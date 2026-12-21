import { ArrowUpRight, Eye } from "lucide-react";
import { showcaseNotice } from "@/data/showcase-notice";

/** Slim bar at the top of every page saying what this site is, with a way to get one like it. */
export function ShowcaseNotice() {
  return (
    <aside aria-label="About this website" className="no-print border-b border-border bg-surface/70">
      <div className="container-page flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-xs text-fg-muted">
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 font-semibold text-primary">
          <Eye className="h-3 w-3" aria-hidden="true" />
          {showcaseNotice.label}
        </span>
        <span className="hidden lg:inline">{showcaseNotice.short}</span>
        <span className="lg:hidden">{showcaseNotice.compact}</span>
        <a
          href={showcaseNotice.cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-heading underline-offset-4 hover:underline"
        >
          {showcaseNotice.cta.label}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </aside>
  );
}
