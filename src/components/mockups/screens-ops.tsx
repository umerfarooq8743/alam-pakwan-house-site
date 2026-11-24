"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlarmClock,
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  FileText,
  Filter,
  Inbox,
  Mail,
  MapPin,
  MessageSquarePlus,
  Phone,
  Receipt,
  Search,
  Send,
  Users,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { DEMO_CHATS, DEMO_FOLLOW_UPS, DEMO_KPIS, DEMO_QUICK_REPLIES, DEMO_TO_COLLECT, DEMO_UPCOMING_EVENTS, DEMO_WEEKLY_INQUIRIES } from "@/data/demo-dashboard";
import {
  DEMO_INQUIRIES,
  DEMO_INQUIRY_DETAIL,
  DEMO_TODAY,
  INQUIRY_STATUSES,
  INQUIRY_STATUS_LABELS,
  SOURCE_LABELS,
  countByStatus,
  filterInquiries,
  type InquiryStatus,
} from "@/data/demo-inquiries";
import { COMPUTED_INVOICES } from "@/data/demo-invoices";
import { DEMO_ACTIVITY } from "@/data/demo-dashboard";
import { formatPKR } from "@/lib/quotation";
import { cn, formatDate } from "@/lib/utils";
import { AppFrame, type Device } from "./AppFrame";
import { Avatar, Badge, InquiryBadge, INQUIRY_TONE, Kpi, MiniBars, MiniButton, PaginationBar, Panel } from "./primitives";

const PIPELINE_COLORS: Record<InquiryStatus, string> = {
  new: "var(--chart-2)",
  contacted: "var(--chart-1)",
  quotation_in_progress: "var(--chart-3)",
  quotation_sent: "var(--chart-4)",
  confirmed: "var(--color-gold-500)",
  completed: "var(--color-ink-400)",
  cancelled: "var(--color-ink-300)",
};

/* ------------------------------ Dashboard ------------------------------ */
const RANGES = ["Last 7 days", "Last 30 days", "This month", "This quarter"] as const;

export function DashboardScreen({ device }: { device?: Device }) {
  const [range, setRange] = useState<(typeof RANGES)[number]>("Last 30 days");
  const counts = countByStatus();
  const total = DEMO_INQUIRIES.length;
  const k = DEMO_KPIS;
  return (
    <AppFrame
      device={device}
      active="dashboard"
      title="Good morning, Owner"
      subtitle={`Thursday, ${formatDate(DEMO_TODAY)} · Alam Pakwan House`}
      actions={
        <label className="flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2 py-1 text-[11px]">
          <CalendarDays className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" />
          <span className="sr-only">Date range</span>
          <select value={range} onChange={(e) => setRange(e.target.value as (typeof RANGES)[number])} className="bg-transparent font-semibold outline-none">
            {RANGES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
      }
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <Kpi label="New inquiries" value={String(k.newInquiries)} trend={k.trends.newInquiries} hint="vs previous" icon={<Inbox className="h-3.5 w-3.5" />} />
        <Kpi label="Open inquiries" value={String(k.openInquiries)} trend={k.trends.openInquiries} hint="need action" icon={<Clock className="h-3.5 w-3.5" />} />
        <Kpi label="Confirmed events" value={String(k.confirmed)} trend={k.trends.confirmed} hint="upcoming" icon={<CalendarDays className="h-3.5 w-3.5" />} />
        <Kpi label="To collect" value={formatPKR(k.outstanding)} hint={`${formatPKR(k.overdue)} overdue`} icon={<Wallet className="h-3.5 w-3.5" />} />
      </div>
      <div className="mt-2.5 grid gap-2.5 lg:grid-cols-[1.4fr_1fr]">
        <Panel title="Inquiries per week" action={<Badge tone="neutral">{range}</Badge>}>
          <MiniBars data={DEMO_WEEKLY_INQUIRIES} labelKey="week" valueKey="inquiries" color="var(--chart-1)" height={device === "mobile" ? 90 : 130} />
        </Panel>
        <Panel title="Inquiry pipeline">
          <div className="flex h-2.5 overflow-hidden rounded-full" role="img" aria-label={INQUIRY_STATUSES.map((s) => `${INQUIRY_STATUS_LABELS[s]} ${counts[s]}`).join(", ")}>
            {INQUIRY_STATUSES.map((s) => (
              <span key={s} style={{ width: `${(counts[s] / total) * 100}%`, background: PIPELINE_COLORS[s] }} className="border-r-2 border-surface last:border-0" />
            ))}
          </div>
          <ul className="mt-3 space-y-1.5">
            {INQUIRY_STATUSES.map((s) => (
              <li key={s} className="flex items-center gap-2 text-[11px]">
                <span className="h-2 w-2 rounded-sm" style={{ background: PIPELINE_COLORS[s] }} aria-hidden="true" />
                <span className="text-fg-muted">{INQUIRY_STATUS_LABELS[s]}</span>
                <span className="ml-auto font-semibold tabular-nums">{counts[s]}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <div className="mt-2.5 grid gap-2.5 md:grid-cols-3">
        <Panel title="Money" className="md:col-span-1">
          <dl className="grid grid-cols-2 gap-2 text-[11px]">
            {[
              ["Billed", k.billed],
              ["Collected", k.collected],
              ["Outstanding", k.outstanding],
              ["Overdue", k.overdue],
            ].map(([l, v]) => (
              <div key={l as string} className="rounded-lg bg-app-bg p-2">
                <dt className="text-fg-subtle">{l}</dt>
                <dd className={cn("mt-0.5 font-display text-[13px] text-heading", l === "Overdue" && "text-error")}>{formatPKR(v as number)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-surface-muted">
            <span className="block h-full rounded-full bg-emerald-600 dark:bg-gold-400" style={{ width: `${(k.collected / k.billed) * 100}%` }} />
          </div>
          <p className="mt-1 text-[10px] text-fg-subtle">{Math.round((k.collected / k.billed) * 100)}% collected</p>
        </Panel>
        <Panel title="To collect" bodyClassName="p-0">
          <ul className="divide-y divide-border">
            {DEMO_TO_COLLECT.slice(0, 4).map((t) => (
              <li key={t.number} className="flex items-center gap-2 px-3.5 py-2 text-[11px]">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{t.customer}</p>
                  <p className="text-fg-subtle">
                    {t.number} · due {formatDate(t.dueDate, { year: false })}
                  </p>
                </div>
                <span className={cn("ml-auto whitespace-nowrap font-semibold tabular-nums", t.overdue && "text-error")}>{formatPKR(t.balance)}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Upcoming events" bodyClassName="p-0">
          <ul className="divide-y divide-border">
            {DEMO_UPCOMING_EVENTS.slice(0, 4).map((e) => (
              <li key={e.ref} className="flex items-center gap-2.5 px-3.5 py-2 text-[11px]">
                <span className="flex h-8 w-8 shrink-0 flex-col items-center justify-center rounded-lg bg-app-bg leading-none">
                  <span className="text-[8px] uppercase text-fg-subtle">{formatDate(e.date, { year: false }).split(" ")[1]}</span>
                  <span className="font-display text-[13px] text-heading">{e.date.slice(8)}</span>
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{e.eventType}</p>
                  <p className="truncate text-fg-subtle">
                    {e.customer} · {e.guests} guests
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      {device !== "mobile" && (
        <div className="mt-2.5 grid gap-2.5 md:grid-cols-2">
          <Panel title="Follow-ups due" bodyClassName="p-0">
            <ul className="divide-y divide-border">
              {DEMO_FOLLOW_UPS.slice(0, 4).map((f) => (
                <li key={f.ref} className="flex items-center gap-2 px-3.5 py-2 text-[11px]">
                  <AlarmClock className={cn("h-3.5 w-3.5 shrink-0", f.state === "overdue" ? "text-error" : f.state === "today" ? "text-warning" : "text-fg-subtle")} aria-hidden="true" />
                  <span className="truncate font-semibold">{f.customer}</span>
                  <span className="truncate text-fg-subtle">{f.ref}</span>
                  <Badge tone={f.state === "overdue" ? "danger" : f.state === "today" ? "warning" : "neutral"} className="ml-auto">
                    {f.state === "overdue" ? "Overdue" : f.state === "today" ? "Today" : formatDate(f.due, { year: false })}
                  </Badge>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Recent activity" bodyClassName="p-0">
            <ul className="divide-y divide-border">
              {DEMO_ACTIVITY.slice(0, 4).map((a) => (
                <li key={a.id} className="flex items-center gap-2 px-3.5 py-2 text-[11px]">
                  <Avatar name={a.user} />
                  <span className="min-w-0 truncate">
                    <span className="font-semibold">{a.user.split(" ")[0]}</span> <span className="text-fg-muted">{a.action.toLowerCase()}</span>
                  </span>
                  <span className="ml-auto whitespace-nowrap text-fg-subtle">{a.at.slice(11)}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      )}
    </AppFrame>
  );
}

/* ------------------------------ Inquiries ------------------------------ */
export function InquiriesScreen({ device }: { device?: Device }) {
  const [status, setStatus] = useState<InquiryStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const counts = countByStatus();
  const filtered = useMemo(() => filterInquiries(DEMO_INQUIRIES, query, status), [query, status]);
  const [PER, setPer] = useState(10);
  const pages = Math.max(1, Math.ceil(filtered.length / PER));
  const rows = filtered.slice(page * PER, page * PER + PER);
  const reset = () => setPage(0);

  return (
    <AppFrame
      device={device}
      active="inquiries"
      title="Inquiries"
      subtitle={`${DEMO_INQUIRIES.length} total · website, phone, WhatsApp, chat and walk-in`}
      actions={
        <>
          <MiniButton>
            <Download className="h-3.5 w-3.5" aria-hidden="true" /> CSV
          </MiniButton>
          <MiniButton variant="primary">+ Phone order</MiniButton>
        </>
      }
    >
      <div className="scrollbar-none -mx-1 overflow-x-auto px-1">
        <div className="flex w-max gap-1 border-b border-border" role="tablist" aria-label="Inquiry status">
          {(["all", ...INQUIRY_STATUSES] as const).map((s) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={status === s}
              onClick={() => (setStatus(s), reset())}
              className={cn("relative whitespace-nowrap px-2.5 pb-2 pt-1 text-[11px] font-semibold", status === s ? "text-heading" : "text-fg-subtle hover:text-fg")}
            >
              {s === "all" ? "All" : INQUIRY_STATUS_LABELS[s]} <span className="ml-0.5 rounded-full bg-surface-muted px-1.5 text-[9.5px]">{s === "all" ? DEMO_INQUIRIES.length : counts[s]}</span>
              {status === s && <motion.span layoutId={`inq-tab-${device}`} className="absolute inset-x-1 -bottom-px h-0.5 rounded bg-emerald-700 dark:bg-gold-400" />}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px]">
          <Search className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" />
          <span className="sr-only">Search inquiries</span>
          <input value={query} onChange={(e) => (setQuery(e.target.value), reset())} placeholder="Search name, reference, event, area" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-fg-subtle" data-testid="mock-inquiry-search" />
        </label>
        <MiniButton>
          <Filter className="h-3.5 w-3.5" aria-hidden="true" /> Assigned: anyone
        </MiniButton>
      </div>

      {device === "mobile" ? (
        <ul className="mt-3 space-y-2">
          {rows.map((i) => (
            <li key={i.ref} className="rounded-xl border border-border bg-surface p-3 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">{i.customer}</span>
                <InquiryBadge status={i.status} />
              </div>
              <p className="mt-1 text-fg-subtle">
                {i.ref} · {i.eventType} · {formatDate(i.eventDate, { year: false })} · {i.guests} guests
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full min-w-[46rem] text-left text-[11px]">
            <thead className="bg-app-bg text-[10px] uppercase tracking-wider text-fg-subtle">
              <tr>
                {["Reference", "Customer", "Event", "Event date", "Status", "Assigned", "Follow-up", "Quotation"].map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <AnimatePresence initial={false} mode="popLayout">
                {rows.map((i) => (
                  <motion.tr key={i.ref} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="hover:bg-app-bg">
                    <td className="px-3 py-2 font-mono text-[10.5px] text-fg-muted">{i.ref}</td>
                    <td className="px-3 py-2">
                      <p className="font-semibold">{i.customer}</p>
                      <p className="text-fg-subtle">{i.phone}</p>
                    </td>
                    <td className="px-3 py-2">
                      {i.eventType}
                      <p className="text-fg-subtle">{i.guests} guests</p>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2">{formatDate(i.eventDate)}</td>
                    <td className="px-3 py-2">
                      <InquiryBadge status={i.status} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-2 text-fg-muted">{i.assignedTo}</td>
                    <td className={cn("whitespace-nowrap px-3 py-2", i.followUp && i.followUp <= DEMO_TODAY ? "font-semibold text-warning" : "text-fg-muted")}>
                      {i.followUp ? formatDate(i.followUp, { year: false }) : "—"}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2 tabular-nums">{i.quotation ? formatPKR(i.quotation) : "—"}</td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {!rows.length && <p className="p-6 text-center text-[11px] text-fg-subtle">No inquiries match these filters.</p>}
        </div>
      )}
      <PaginationBar
        from={filtered.length ? page * PER + 1 : 0}
        to={Math.min(filtered.length, page * PER + PER)}
        total={filtered.length}
        page={page}
        pages={pages}
        onPage={setPage}
        noun="inquiries"
        nounSingular="inquiry"
        pageSize={PER}
        pageSizes={[10, 25, 50, 75]}
        onPageSize={(n) => (setPer(n), setPage(0))}
      />
    </AppFrame>
  );
}

/* ---------------------------- Inquiry detail ---------------------------- */
export function InquiryDetailScreen({ device }: { device?: Device }) {
  const d = DEMO_INQUIRY_DETAIL;
  const i = d.inquiry;
  const [status, setStatus] = useState<InquiryStatus>(i.status);
  const invoice = COMPUTED_INVOICES.find((x) => x.inquiryRef === i.ref);
  return (
    <AppFrame
      device={device}
      active="inquiries"
      url={`inquiries/${i.ref}`}
      title={`${i.customer} · ${i.eventType}`}
      subtitle={`${i.ref} · created ${formatDate(i.createdAt)} via ${SOURCE_LABELS[i.source]}`}
      actions={
        <>
          <label className="sr-only" htmlFor={`status-${device}`}>
            Status
          </label>
          <select id={`status-${device}`} value={status} onChange={(e) => setStatus(e.target.value as InquiryStatus)} className="rounded-lg border border-border bg-surface px-2 py-1.5 text-[11px] font-semibold">
            {INQUIRY_STATUSES.map((s) => (
              <option key={s} value={s}>
                {INQUIRY_STATUS_LABELS[s]}
              </option>
            ))}
          </select>
          <MiniButton variant="whatsapp">
            <WhatsAppIcon className="h-3.5 w-3.5" /> Message
          </MiniButton>
        </>
      }
    >
      <div className="grid gap-2.5 lg:grid-cols-[1.25fr_1fr]">
        <div className="space-y-2.5">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <Panel title="Customer">
              <ul className="space-y-1.5 text-[11px]">
                <li className="flex items-center gap-2">
                  <Users className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" /> {i.customer}
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" /> {i.phone}
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" /> {d.email}
                </li>
              </ul>
            </Panel>
            <Panel title="Event">
              <ul className="space-y-1.5 text-[11px]">
                <li className="flex items-center gap-2">
                  <CalendarDays className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" /> {formatDate(i.eventDate)} · {i.guests} guests
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" /> {i.location}
                </li>
                <li className="flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" /> Package: {d.package}
                </li>
              </ul>
            </Panel>
          </div>
          <Panel title="Status timeline">
            <ol className="flex items-center gap-1" aria-label="Inquiry status timeline">
              {INQUIRY_STATUSES.filter((s) => s !== "cancelled").map((s, idx, arr) => {
                const reached = arr.indexOf(status as never) >= idx && status !== "cancelled";
                return (
                  <li key={s} className="flex flex-1 flex-col items-center gap-1 text-center">
                    <span className={cn("h-1.5 w-full rounded-full", reached ? "bg-emerald-600 dark:bg-gold-400" : "bg-surface-muted")} />
                    <span className={cn("text-[9px] leading-tight", reached ? "font-semibold text-heading" : "text-fg-subtle")}>{INQUIRY_STATUS_LABELS[s]}</span>
                  </li>
                );
              })}
            </ol>
            {status === "cancelled" && <p className="mt-2 text-[11px] text-error">Cancelled: hidden from the calendar, kept in history.</p>}
          </Panel>
          <Panel title="Notes" action={<MiniButton variant="ghost">+ Add note</MiniButton>}>
            <ul className="space-y-2">
              {d.notes.map((n) => (
                <li key={n.at} className="rounded-lg bg-app-bg p-2.5 text-[11px]">
                  <p>{n.text}</p>
                  <p className="mt-1 text-[10px] text-fg-subtle">
                    {n.by} · {n.at}
                  </p>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
        <div className="space-y-2.5">
          <Panel title="Assignment & follow-up">
            <dl className="grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <dt className="text-fg-subtle">Assigned to</dt>
                <dd className="mt-0.5 flex items-center gap-1.5 font-semibold">
                  <Avatar name={i.assignedTo} /> {i.assignedTo}
                </dd>
              </div>
              <div>
                <dt className="text-fg-subtle">Follow-up</dt>
                <dd className="mt-0.5 font-semibold text-warning">{i.followUp ? formatDate(i.followUp) : "—"}</dd>
              </div>
            </dl>
          </Panel>
          <Panel title="Linked documents" bodyClassName="space-y-2">
            <div className="flex items-center gap-2 rounded-lg border border-border p-2.5 text-[11px]">
              <FileText className="h-4 w-4 text-accent-text" aria-hidden="true" />
              <div>
                <p className="font-semibold">Quotation</p>
                <p className="text-fg-subtle">{i.quotation ? formatPKR(i.quotation) : "Not started"} · 6 lines</p>
              </div>
              <ArrowRight className="ml-auto h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" />
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-dashed border-border p-2.5 text-[11px] text-fg-subtle">
              <Receipt className="h-4 w-4" aria-hidden="true" />
              {invoice ? `${invoice.number} · ${formatPKR(invoice.total)}` : "No invoice yet: create from quotation"}
            </div>
          </Panel>
          <Panel title="History" bodyClassName="max-h-56 overflow-y-auto">
            <ol className="relative space-y-2.5 border-l border-border pl-3.5">
              {d.history.map((h) => (
                <li key={h.at} className="relative text-[11px]">
                  <span className="absolute -left-[18.5px] top-1 h-2 w-2 rounded-full border-2 border-surface bg-emerald-600 dark:bg-gold-400" aria-hidden="true" />
                  <p>{h.text}</p>
                  <p className="text-[10px] text-fg-subtle">
                    {h.by} · {h.at}
                  </p>
                </li>
              ))}
            </ol>
          </Panel>
        </div>
      </div>
    </AppFrame>
  );
}

/* ------------------------------ Follow-ups ------------------------------ */
export function FollowUpsScreen({ device }: { device?: Device }) {
  const [done, setDone] = useState<string[]>([]);
  const groups = (["overdue", "today", "upcoming"] as const).map((g) => ({ g, items: DEMO_FOLLOW_UPS.filter((f) => f.state === g) }));
  const label = { overdue: "Overdue", today: "Due today", upcoming: "Upcoming" };
  return (
    <AppFrame device={device} active="inquiries" url="inquiries?follow-up=due" title="Follow-ups" subtitle="Promised call-backs, by due date">
      <div className="grid gap-2.5 md:grid-cols-3">
        {groups.map(({ g, items }) => (
          <Panel key={g} title={label[g]} action={<Badge tone={g === "overdue" ? "danger" : g === "today" ? "warning" : "neutral"}>{items.length}</Badge>}>
            <ul className="space-y-2">
              {items.map((f) => {
                const isDone = done.includes(f.ref);
                return (
                  <li key={f.ref} className={cn("rounded-lg border border-border p-2.5 text-[11px] transition-opacity", isDone && "opacity-50")}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={cn("font-semibold", isDone && "line-through")}>{f.customer}</span>
                      <InquiryBadge status={f.status} />
                    </div>
                    <p className="mt-1 text-fg-subtle">
                      {f.ref} · {formatDate(f.due, { year: false })} · {f.assignedTo}
                    </p>
                    <div className="mt-2 flex gap-1.5">
                      <MiniButton variant="whatsapp" className="py-1">
                        <WhatsAppIcon className="h-3 w-3" /> Message
                      </MiniButton>
                      <MiniButton className="py-1" onClick={() => setDone((d) => (isDone ? d.filter((x) => x !== f.ref) : [...d, f.ref]))} aria-pressed={isDone}>
                        {isDone ? "Undo" : "Mark contacted"}
                      </MiniButton>
                    </div>
                  </li>
                );
              })}
              {!items.length && <li className="text-[11px] text-fg-subtle">Nothing here.</li>}
            </ul>
          </Panel>
        ))}
      </div>
    </AppFrame>
  );
}

/* ------------------------------- Calendar ------------------------------- */
const MONTHS = [
  { y: 2026, m: 10, label: "November 2026" },
  { y: 2026, m: 11, label: "December 2026" },
];
export function CalendarScreen({ device }: { device?: Device }) {
  const [mi, setMi] = useState(0);
  const { y, m, label } = MONTHS[mi];
  const first = new Date(Date.UTC(y, m, 1)).getUTCDay(); // 0 = Sun
  const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const offset = (first + 6) % 7; // Monday first
  const cells = Array.from({ length: Math.ceil((offset + days) / 7) * 7 }, (_, i) => i - offset + 1);
  const events = DEMO_INQUIRIES.filter((i) => i.status !== "cancelled");
  const iso = (d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  return (
    <AppFrame
      device={device}
      active="calendar"
      title="Events calendar"
      subtitle="By event date · cancelled inquiries hidden"
      actions={
        <div className="flex items-center gap-1">
          <MiniButton aria-label="Previous month" onClick={() => setMi(0)} disabled={mi === 0} className="disabled:opacity-40">
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </MiniButton>
          <span className="min-w-28 text-center text-[12px] font-bold">{label}</span>
          <MiniButton aria-label="Next month" onClick={() => setMi(1)} disabled={mi === 1} className="disabled:opacity-40">
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </MiniButton>
        </div>
      }
    >
      <div className="grid gap-2.5 lg:grid-cols-[1fr_15rem]">
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          <div className="grid grid-cols-7 border-b border-border bg-app-bg text-center text-[9.5px] font-bold uppercase tracking-wider text-fg-subtle">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <span key={d} className="py-1.5">
                {device === "mobile" ? d[0] : d}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((d, i) => {
              const inMonth = d >= 1 && d <= days;
              const evs = inMonth ? events.filter((e) => e.eventDate === iso(d)) : [];
              const today = inMonth && iso(d) === DEMO_TODAY;
              return (
                <div key={i} className={cn("min-h-14 border-b border-r border-border p-1 text-[10px] sm:min-h-[4.5rem]", !inMonth && "bg-app-bg/60", (i + 1) % 7 === 0 && "border-r-0")}>
                  {inMonth && (
                    <span className={cn("inline-flex h-5 w-5 items-center justify-center rounded-full", today ? "bg-emerald-700 font-bold text-white dark:bg-gold-500 dark:text-emerald-950" : "text-fg-subtle")}>{d}</span>
                  )}
                  <div className="mt-0.5 space-y-0.5">
                    {evs.map((e) => (
                      <p key={e.ref} title={`${e.eventType}: ${e.customer}`}>
                        <Badge tone={INQUIRY_TONE[e.status]} className="w-full truncate !rounded-md !px-1 !text-[9px]">
                          {device === "mobile" ? "•" : e.eventType}
                        </Badge>
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <Panel title="Upcoming" bodyClassName="p-0">
          <ul className="divide-y divide-border">
            {DEMO_UPCOMING_EVENTS.map((e) => (
              <li key={e.ref} className="px-3.5 py-2 text-[11px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{e.eventType}</span>
                  <span className="text-fg-subtle">{formatDate(e.date, { year: false })}</span>
                </div>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <span className="truncate text-fg-subtle">
                    {e.customer} · {e.guests}
                  </span>
                  <InquiryBadge status={e.status} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </AppFrame>
  );
}

/* ------------------------------- Live chat ------------------------------- */
export function ChatScreen({ device }: { device?: Device }) {
  const [activeId, setActiveId] = useState(DEMO_CHATS[0].id);
  const [extra, setExtra] = useState<Record<string, { from: "staff"; text: string; at: string }[]>>({});
  const [draft, setDraft] = useState("");
  const [logged, setLogged] = useState<string[]>([]);
  const chat = DEMO_CHATS.find((c) => c.id === activeId)!;
  const messages = [...chat.messages, ...(extra[chat.id] ?? [])];
  const send = (text: string) => {
    if (!text.trim()) return;
    setExtra((x) => ({ ...x, [chat.id]: [...(x[chat.id] ?? []), { from: "staff", text: text.trim(), at: "now" }] }));
    setDraft("");
  };
  const isLogged = logged.includes(chat.id);

  return (
    <AppFrame device={device} active="chat" title="Live chat" subtitle="Website conversations · replies appear in the visitor’s chat bubble">
      <div className="grid min-h-[22rem] overflow-hidden rounded-xl border border-border bg-surface md:grid-cols-[14rem_1fr]">
        <ul className={cn("divide-y divide-border border-border md:border-r", device === "mobile" && "hidden")}>
          {DEMO_CHATS.map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => setActiveId(c.id)} className={cn("flex w-full items-start gap-2 px-3 py-2.5 text-left text-[11px] hover:bg-app-bg", c.id === activeId && "bg-app-bg")} aria-current={c.id === activeId}>
                <Avatar name={c.visitor.split("·")[1] ?? c.visitor} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-1">
                    <span className="truncate font-semibold">{c.visitor}</span>
                    <span className="text-[9.5px] text-fg-subtle">{c.lastAt}</span>
                  </span>
                  <span className="block truncate text-fg-subtle">{c.messages.at(-1)?.text}</span>
                </span>
                {c.unread > 0 && <span className="rounded-full bg-gold-500 px-1.5 text-[9px] font-bold text-emerald-950">{c.unread}</span>}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2 text-[11px]">
            <span className="font-semibold">{chat.visitor}</span>
            <Badge tone={chat.status === "open" ? "success" : "neutral"} dot>
              {chat.status === "open" ? "Open" : "Closed"}
            </Badge>
            <span className="truncate text-fg-subtle">on {chat.page}</span>
            <MiniButton variant={isLogged ? "outline" : "primary"} className="ml-auto" onClick={() => setLogged((l) => (isLogged ? l : [...l, chat.id]))} data-testid="mock-log-inquiry">
              <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" /> {isLogged ? "Logged as APH-2026-0149" : "Log as inquiry"}
            </MiniButton>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto bg-app-bg/50 p-3" aria-live="polite">
            {messages.map((msg, idx) => (
              <motion.div
                key={`${chat.id}-${idx}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn("max-w-[80%] rounded-2xl px-3 py-2 text-[11.5px]", msg.from === "staff" ? "ml-auto rounded-br-sm bg-emerald-800 text-ivory-50 dark:bg-emerald-700" : "rounded-bl-sm border border-border bg-surface")}
              >
                {msg.text}
                <span className={cn("mt-0.5 block text-right text-[9px]", msg.from === "staff" ? "text-ivory-200/70" : "text-fg-subtle")}>{msg.at}</span>
              </motion.div>
            ))}
          </div>
          <div className="border-t border-border p-2">
            <div className="scrollbar-none mb-2 flex gap-1.5 overflow-x-auto">
              {DEMO_QUICK_REPLIES.map((q) => (
                <button key={q} type="button" onClick={() => send(q)} className="shrink-0 rounded-full border border-border px-2.5 py-1 text-[10px] text-fg-muted hover:border-accent hover:text-heading">
                  {q.length > 38 ? `${q.slice(0, 38)}…` : q}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(draft);
              }}
              className="flex gap-2"
            >
              <label className="sr-only" htmlFor={`chat-input-${device}`}>
                Reply
              </label>
              <input id={`chat-input-${device}`} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type a reply…" className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px] outline-none focus:border-accent" />
              <MiniButton variant="primary" type="submit" aria-label="Send reply">
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </MiniButton>
            </form>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
