import type { ReactNode } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { INQUIRY_STATUS_LABELS, type InquiryStatus } from "@/data/demo-inquiries";
import { INVOICE_STATUS_LABELS, type InvoiceStatus } from "@/lib/quotation";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "info" | "warning" | "success" | "danger" | "brand" | "gold";

const TONES: Record<Tone, string> = {
  neutral: "bg-surface-muted text-fg-muted",
  info: "bg-info-bg text-info",
  warning: "bg-warning-bg text-warning",
  success: "bg-success-bg text-success",
  danger: "bg-error-bg text-error",
  brand: "bg-emerald-100 text-emerald-800 dark:bg-emerald-800/40 dark:text-emerald-200",
  gold: "bg-gold-200/60 text-gold-800 dark:bg-gold-500/15 dark:text-gold-300",
};

export function Badge({ tone = "neutral", children, dot, className }: { tone?: Tone; children: ReactNode; dot?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px] font-semibold", TONES[tone], className)}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  );
}

export const INQUIRY_TONE: Record<InquiryStatus, Tone> = {
  new: "info",
  contacted: "brand",
  quotation_in_progress: "warning",
  quotation_sent: "gold",
  confirmed: "success",
  completed: "neutral",
  cancelled: "danger",
};

export function InquiryBadge({ status }: { status: InquiryStatus }) {
  return (
    <Badge tone={INQUIRY_TONE[status]} dot>
      {INQUIRY_STATUS_LABELS[status]}
    </Badge>
  );
}

const INVOICE_TONE: Record<InvoiceStatus, Tone> = { unpaid: "danger", partially_paid: "warning", paid: "success", void: "neutral" };

export function InvoiceBadge({ status }: { status: InvoiceStatus }) {
  return (
    <Badge tone={INVOICE_TONE[status]} dot className={status === "void" ? "line-through" : undefined}>
      {INVOICE_STATUS_LABELS[status]}
    </Badge>
  );
}

export function Panel({ title, action, children, className, bodyClassName }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string; bodyClassName?: string }) {
  return (
    <section className={cn("min-w-0 rounded-xl border border-border bg-surface", className)}>
      {title && (
        <header className="flex items-center justify-between gap-2 border-b border-border px-3.5 py-2.5">
          <p className="font-sans text-[12px] font-bold text-heading">{title}</p>
          {action}
        </header>
      )}
      <div className={cn("p-3.5", bodyClassName)}>{children}</div>
    </section>
  );
}

export function Kpi({ label, value, trend, hint, icon }: { label: string; value: string; trend?: number; hint?: string; icon?: ReactNode }) {
  return (
    <div className="min-w-0 rounded-xl border border-border bg-surface p-3.5">
      <div className="flex items-center justify-between gap-2">
        <p className="truncate text-[11px] font-semibold text-fg-subtle">{label}</p>
        {icon && <span className="text-fg-subtle">{icon}</span>}
      </div>
      <p className="mt-1.5 font-display text-[1.45rem] leading-none text-heading">{value}</p>
      {(trend !== undefined || hint) && (
        <p className="mt-1.5 flex items-center gap-1 text-[10.5px] text-fg-subtle">
          {trend !== undefined &&
            (trend >= 0 ? (
              <span className="inline-flex items-center gap-0.5 font-semibold text-success">
                <TrendingUp className="h-3 w-3" aria-hidden="true" />+{trend}
              </span>
            ) : (
              <span className="inline-flex items-center gap-0.5 font-semibold text-error">
                <TrendingDown className="h-3 w-3" aria-hidden="true" />
                {trend}
              </span>
            ))}
          {hint}
        </p>
      )}
    </div>
  );
}

export function MiniButton({ children, variant = "outline", className, ...rest }: { children: ReactNode; variant?: "outline" | "primary" | "whatsapp" | "ghost" } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const v = {
    outline: "border border-border bg-surface text-fg hover:border-accent",
    primary: "bg-emerald-800 text-ivory-50 hover:bg-emerald-700 dark:bg-gold-500 dark:text-emerald-950 dark:hover:bg-gold-400",
    whatsapp: "bg-whatsapp-dark text-white hover:bg-[#14663a]",
    ghost: "text-fg-muted hover:bg-surface-muted",
  }[variant];
  return (
    <button type="button" className={cn("inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors", v, className)} {...rest}>
      {children}
    </button>
  );
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .replace(/\(.*\)/, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
  return (
    <span className={cn("inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[9.5px] font-bold text-emerald-800 dark:bg-emerald-800/50 dark:text-emerald-200", className)} aria-hidden="true">
      {initials}
    </span>
  );
}

export function Toggle({ on, label }: { on: boolean; label: string }) {
  return (
    <span role="img" aria-label={`${label}: ${on ? "on" : "off"}`} className={cn("relative inline-flex h-4 w-7 shrink-0 rounded-full transition-colors", on ? "bg-emerald-600 dark:bg-gold-500" : "bg-ink-200 dark:bg-ink-600")}>
      <span className={cn("absolute top-0.5 h-3 w-3 rounded-full bg-white shadow transition-transform", on ? "translate-x-3.5" : "translate-x-0.5")} />
    </span>
  );
}

/** Simple, accessible HTML bar chart for small dashboard panels (no chart library needed). */
export function MiniBars({ data, labelKey, valueKey, color = "var(--chart-1)", height = 120, format = String }: { data: Record<string, string | number>[]; labelKey: string; valueKey: string; color?: string; height?: number; format?: (n: number) => string }) {
  const max = Math.max(...data.map((d) => Number(d[valueKey])), 1);
  return (
    <figure>
      <div className="flex items-end gap-1.5 border-b border-border" style={{ height }} role="img" aria-label={data.map((d) => `${d[labelKey]}: ${format(Number(d[valueKey]))}`).join("; ")}>
        {data.map((d) => (
          <div key={String(d[labelKey])} className="group relative flex h-full flex-1 flex-col justify-end">
            <span className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink-900 px-1.5 py-0.5 text-[9px] text-white opacity-0 transition-opacity group-hover:opacity-100">
              {format(Number(d[valueKey]))}
            </span>
            <span className="block rounded-t-[4px] transition-[filter] group-hover:brightness-110" style={{ height: `${(Number(d[valueKey]) / max) * 100}%`, background: color }} />
          </div>
        ))}
      </div>
      <figcaption className="mt-1 flex gap-1.5 text-[9px] text-fg-subtle">
        {data.map((d) => (
          <span key={String(d[labelKey])} className="flex-1 truncate text-center">
            {String(d[labelKey])}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

/**
 * Premium list footer: result range with a progress hairline, numbered page
 * pills and labelled prev/next buttons.
 */
export function PaginationBar({
  from,
  to,
  total,
  page,
  pages,
  onPage,
  noun,
  nounSingular,
  pageSize,
  pageSizes,
  onPageSize,
}: {
  from: number;
  to: number;
  total: number;
  page: number;
  pages: number;
  onPage: (p: number) => void;
  noun: string;
  nounSingular: string;
  /** Optional page-size switcher. */
  pageSize?: number;
  pageSizes?: number[];
  onPageSize?: (n: number) => void;
}) {
  const pct = total ? (to / total) * 100 : 0;
  const btn =
    "inline-flex h-7 items-center gap-1 rounded-lg border border-border bg-surface px-2 text-[10.5px] font-semibold text-fg transition-[border-color,background-color,opacity] hover:border-accent disabled:pointer-events-none disabled:opacity-35";
  return (
    <nav aria-label="Pagination" className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface/70 px-3 py-2.5 backdrop-blur">
      <div className="min-w-0">
        <p className="text-[11px] text-fg-muted" data-testid="mock-inquiry-count">
          Showing{" "}
          <span className="font-display text-[13px] text-heading tabular-nums">
            {from}–{to}
          </span>{" "}
          of <span className="font-display text-[13px] text-heading tabular-nums">{total}</span> {total === 1 ? nounSingular : noun}
        </p>
        <span className="mt-1.5 block h-[3px] w-36 overflow-hidden rounded-full bg-surface-muted" aria-hidden="true">
          <span className="block h-full rounded-full bg-gradient-to-r from-emerald-600 to-gold-500 transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </span>
      </div>
      {pageSizes && onPageSize && (
        <div className="flex items-center gap-2" role="group" aria-label="Page size">
          <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-fg-subtle">Page size</span>
          <div className="flex rounded-lg border border-border bg-app-bg p-0.5">
            {pageSizes.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => onPageSize(n)}
                aria-pressed={n === pageSize}
                data-testid={`page-size-${n}`}
                className={cn(
                  "h-6 min-w-7 rounded-md px-1.5 text-[10.5px] font-bold tabular-nums transition-colors",
                  n === pageSize ? "bg-surface text-heading shadow-[0_1px_3px_rgb(0_0_0/0.12)] ring-1 ring-accent/40" : "text-fg-subtle hover:text-fg",
                )}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="flex items-center gap-1">
        <button type="button" className={btn} aria-label="Previous page" disabled={page === 0} onClick={() => onPage(Math.max(0, page - 1))}>
          <ChevronLeftIcon /> <span className="hidden sm:inline">Prev</span>
        </button>
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onPage(i)}
            aria-label={`Page ${i + 1}`}
            aria-current={i === page ? "page" : undefined}
            className={cn(
              "h-7 min-w-7 rounded-lg px-2 text-[10.5px] font-bold tabular-nums transition-colors",
              i === page ? "bg-emerald-800 text-ivory-50 shadow-[0_6px_14px_-8px_rgb(11_42_33/0.8)] dark:bg-gold-500 dark:text-emerald-950" : "text-fg-muted hover:bg-surface-muted",
            )}
          >
            {i + 1}
          </button>
        ))}
        <button type="button" className={btn} aria-label="Next page" disabled={page >= pages - 1} onClick={() => onPage(Math.min(pages - 1, page + 1))}>
          <span className="hidden sm:inline">Next</span> <ChevronRightIcon />
        </button>
      </div>
    </nav>
  );
}

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}
function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
