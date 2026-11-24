"use client";

import { InquiryTrendChart, RevenueChart } from "@/components/charts/AnalyticsCharts";
import { DEMO_KPIS } from "@/data/demo-dashboard";
import { formatPKR } from "@/lib/quotation";
import { AppFrame, type Device } from "./AppFrame";
import { Kpi } from "./primitives";

export function AnalyticsScreen({ device }: { device?: Device }) {
  return (
    <AppFrame device={device} active="reports" title="Reports" subtitle="Money figures visible only to roles with the “business figures” permission">
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <Kpi label="Billed" value={formatPKR(DEMO_KPIS.billed)} />
        <Kpi label="Collected" value={formatPKR(DEMO_KPIS.collected)} />
        <Kpi label="Outstanding" value={formatPKR(DEMO_KPIS.outstanding)} />
        <Kpi label="Overdue" value={formatPKR(DEMO_KPIS.overdue)} />
      </div>
      <div className="mt-2.5 grid gap-2.5 xl:grid-cols-2 [&_figure]:!p-4 [&_figure]:!shadow-none">
        <InquiryTrendChart />
        {device !== "mobile" && <RevenueChart />}
      </div>
    </AppFrame>
  );
}
