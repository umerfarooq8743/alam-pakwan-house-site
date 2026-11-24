"use client";

import { useState, type ReactNode } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Table2, BarChart3 } from "lucide-react";
import { ANALYTICS_EVENT_TYPES, ANALYTICS_FOLLOW_UPS, ANALYTICS_MONTHLY_REVENUE, ANALYTICS_OUTSTANDING, ANALYTICS_PIPELINE, ANALYTICS_WEEKLY } from "@/data/demo-analytics";
import { formatCompactPKR, formatPKR } from "@/lib/quotation";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { cn } from "@/lib/utils";

/* Validated categorical palette (see globals.css --chart-1..4), fixed order. */
const C1 = "var(--chart-1)";
const C2 = "var(--chart-2)";
const C3 = "var(--chart-3)";
const C4 = "var(--chart-4)";
const AXIS = { fontSize: 11, fill: "var(--fg-subtle)" };
const GRID = "var(--chart-grid)";

function TooltipBox({ active, payload, label, money }: { active?: boolean; payload?: { name?: string; value?: number; color?: string }[]; label?: string; money?: boolean }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-bg-elevated px-3 py-2 text-xs shadow-lift">
      {label && <p className="mb-1 font-semibold text-heading">{label}</p>}
      {payload.map((p) => (
        <p key={p.name} className="flex items-center gap-2 text-fg-muted">
          <span className="h-2 w-2 rounded-sm" style={{ background: p.color }} aria-hidden="true" />
          {p.name}: <span className="font-semibold text-fg">{money ? formatPKR(Number(p.value)) : p.value}</span>
        </p>
      ))}
    </div>
  );
}

/** Chart card with a chart/table toggle: the table is the accessible alternative. */
function ChartCard({
  title,
  description,
  children,
  table,
  className,
}: {
  title: string;
  description: string;
  children: ReactNode;
  table: { head: string[]; rows: (string | number)[][] };
  className?: string;
}) {
  const [view, setView] = useState<"chart" | "table">("chart");
  return (
    <figure className={cn("flex min-w-0 flex-col rounded-card border border-border bg-surface p-5 shadow-card sm:p-6", className)} data-testid="chart-card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <figcaption className="font-display text-xl text-heading">{title}</figcaption>
          <p className="mt-1 text-sm text-fg-muted">{description}</p>
        </div>
        <div className="flex shrink-0 rounded-full border border-border p-0.5" role="group" aria-label={`${title}: view as`}>
          {(["chart", "table"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              aria-pressed={view === v}
              className={cn("flex h-8 w-8 items-center justify-center rounded-full transition-colors", view === v ? "bg-primary text-primary-fg" : "text-fg-subtle hover:text-fg")}
              aria-label={v === "chart" ? "Chart view" : "Table view"}
            >
              {v === "chart" ? <BarChart3 className="h-4 w-4" aria-hidden="true" /> : <Table2 className="h-4 w-4" aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 flex-1">
        {view === "chart" ? (
          <div className="h-64 w-full" aria-hidden="true">
            {children}
          </div>
        ) : (
          <div className="max-h-64 overflow-auto">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-surface text-xs uppercase tracking-wider text-fg-subtle">
                <tr>
                  {table.head.map((h) => (
                    <th key={h} scope="col" className="py-2 pr-4">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {table.rows.map((r) => (
                  <tr key={String(r[0])}>
                    {r.map((c, i) => (
                      <td key={i} className={cn("py-2 pr-4", i > 0 && "tabular-nums")}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {/* Always available to screen readers, whichever view is visible. */}
        {view === "chart" && (
          <div className="sr-only">
          <table>
            <caption>{title} (demonstration data)</caption>
            <thead>
              <tr>
                {table.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r) => (
                <tr key={String(r[0])}>
                  {r.map((c, i) => (
                    <td key={i}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
      </div>
    </figure>
  );
}

const legendStyle = { fontSize: 12, color: "var(--fg-muted)", paddingTop: 8 };

export function InquiryTrendChart() {
  return (
    <ChartCard
      title="Weekly inquiry trend"
      description="New inquiries and those that became confirmed bookings."
      table={{ head: ["Week", "Inquiries", "Confirmed"], rows: ANALYTICS_WEEKLY.map((w) => [w.week, w.inquiries, w.confirmed]) }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={ANALYTICS_WEEKLY} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="week" tick={AXIS} axisLine={false} tickLine={false} />
          <YAxis tick={AXIS} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip content={<TooltipBox />} cursor={{ stroke: "var(--border-strong)" }} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={legendStyle} />
          <Line type="monotone" dataKey="inquiries" name="Inquiries" stroke={C1} strokeWidth={2} dot={{ r: 4, strokeWidth: 2, fill: "var(--surface)" }} activeDot={{ r: 6 }} />
          <Line type="monotone" dataKey="confirmed" name="Confirmed" stroke={C2} strokeWidth={2} dot={{ r: 4, strokeWidth: 2, fill: "var(--surface)" }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function PipelineChart() {
  const data = ANALYTICS_PIPELINE;
  return (
    <ChartCard title="Pipeline distribution" description="Inquiries by their current status." table={{ head: ["Status", "Inquiries"], rows: data.map((d) => [d.label, d.count]) }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, left: 8, bottom: 0 }} barCategoryGap={6}>
          <CartesianGrid stroke={GRID} horizontal={false} />
          <XAxis type="number" tick={AXIS} axisLine={false} tickLine={false} allowDecimals={false} domain={[0, "dataMax"]} />
          <YAxis type="category" dataKey="label" tick={AXIS} axisLine={false} tickLine={false} width={128} />
          <Tooltip content={<TooltipBox />} cursor={{ fill: "var(--chart-grid)" }} />
          <Bar dataKey="count" name="Inquiries" fill={C1} radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function RevenueChart() {
  return (
    <ChartCard
      title="Financial overview"
      description="Amount billed vs collected per month (PKR)."
      table={{ head: ["Month", "Billed", "Collected"], rows: ANALYTICS_MONTHLY_REVENUE.map((m) => [m.month, formatPKR(m.billed), formatPKR(m.collected)]) }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={ANALYTICS_MONTHLY_REVENUE} margin={{ top: 8, right: 8, left: -8, bottom: 0 }} barGap={2}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="month" tick={AXIS} axisLine={false} tickLine={false} />
          <YAxis tick={AXIS} axisLine={false} tickLine={false} tickFormatter={formatCompactPKR} />
          <Tooltip content={<TooltipBox money />} cursor={{ fill: "var(--chart-grid)" }} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={legendStyle} />
          <Bar dataKey="billed" name="Billed" fill={C1} radius={[4, 4, 0, 0]} />
          <Bar dataKey="collected" name="Collected" fill={C2} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function OutstandingChart() {
  const data = ANALYTICS_OUTSTANDING;
  return (
    <ChartCard
      title="Outstanding collection"
      description="Paid and remaining balance per invoice (PKR)."
      table={{ head: ["Invoice", "Paid", "Balance"], rows: data.map((d) => [`${d.invoice} · ${d.customer}`, formatPKR(d.paid), formatPKR(d.balance)]) }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="invoice" tick={AXIS} axisLine={false} tickLine={false} tickFormatter={(v: string) => v.slice(-4)} />
          <YAxis tick={AXIS} axisLine={false} tickLine={false} tickFormatter={formatCompactPKR} />
          <Tooltip content={<TooltipBox money />} cursor={{ fill: "var(--chart-grid)" }} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={legendStyle} />
          <Bar dataKey="paid" name="Paid" stackId="a" fill={C1} stroke="var(--surface)" strokeWidth={2} />
          <Bar dataKey="balance" name="Balance" stackId="a" fill={C3} stroke="var(--surface)" strokeWidth={2} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function EventDistributionChart() {
  const colors = [C1, C2, C3, C4];
  const data = ANALYTICS_EVENT_TYPES;
  return (
    <ChartCard title="Event distribution" description="Inquiries by type of occasion." table={{ head: ["Event group", "Inquiries"], rows: data.map((d) => [d.name, d.value]) }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="name" tick={AXIS} axisLine={false} tickLine={false} interval={0} />
          <YAxis tick={AXIS} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip content={<TooltipBox />} cursor={{ fill: "var(--chart-grid)" }} />
          <Bar dataKey="value" name="Inquiries" radius={[4, 4, 0, 0]}>
            {data.map((d, i) => (
              <Cell key={d.name} fill={colors[i % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function FollowUpChart() {
  return (
    <ChartCard
      title="Follow-up tracking"
      description="Follow-ups completed on time vs missed, per week."
      table={{ head: ["Week", "Done", "Missed"], rows: ANALYTICS_FOLLOW_UPS.map((w) => [w.week, w.done, w.missed]) }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={ANALYTICS_FOLLOW_UPS} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="week" tick={AXIS} axisLine={false} tickLine={false} />
          <YAxis tick={AXIS} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip content={<TooltipBox />} cursor={{ fill: "var(--chart-grid)" }} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={legendStyle} />
          <Bar dataKey="done" name="Done" stackId="f" fill={C1} stroke="var(--surface)" strokeWidth={2} />
          <Bar dataKey="missed" name="Missed" stackId="f" fill={C3} stroke="var(--surface)" strokeWidth={2} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function AnalyticsGrid() {
  return (
    <div>
      <DemoBadge />
      <div className="mt-4 grid gap-5 lg:grid-cols-2">
        <InquiryTrendChart />
        <PipelineChart />
        <RevenueChart />
        <OutstandingChart />
        <EventDistributionChart />
        <FollowUpChart />
      </div>
    </div>
  );
}
