"use client";

import dynamic from "next/dynamic";

/* Recharts loads only on this page, after the page shell has painted. */
const AnalyticsGrid = dynamic(() => import("./AnalyticsCharts").then((m) => m.AnalyticsGrid), {
  ssr: false,
  loading: () => (
    <div className="grid gap-5 lg:grid-cols-2" aria-label="Loading charts">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-[22rem] animate-pulse rounded-card border border-border bg-surface" />
      ))}
    </div>
  ),
});

export function ReportsClient() {
  return <AnalyticsGrid />;
}
