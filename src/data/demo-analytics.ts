/**
 * DEMONSTRATION DATA for the reports & analytics charts.
 * Fictional figures that illustrate what the platform can report.
 * They are NOT Alam Pakwan House's real performance.
 */
import { COMPUTED_INVOICES } from "./demo-invoices";
import { DEMO_INQUIRIES, INQUIRY_STATUSES, INQUIRY_STATUS_LABELS, countByStatus } from "./demo-inquiries";
import { DEMO_WEEKLY_INQUIRIES } from "./demo-dashboard";

export const ANALYTICS_WEEKLY = DEMO_WEEKLY_INQUIRIES;

export const ANALYTICS_PIPELINE = (() => {
  const c = countByStatus();
  return INQUIRY_STATUSES.map((s) => ({ status: s, label: INQUIRY_STATUS_LABELS[s], count: c[s] }));
})();

export const ANALYTICS_MONTHLY_REVENUE = [
  { month: "Jun", billed: 410000, collected: 380000 },
  { month: "Jul", billed: 520000, collected: 470000 },
  { month: "Aug", billed: 465000, collected: 450000 },
  { month: "Sep", billed: 610000, collected: 540000 },
  { month: "Oct", billed: 720000, collected: 655000 },
  { month: "Nov", billed: COMPUTED_INVOICES.filter((i) => i.status !== "void" && i.issueDate >= "2026-11-01").reduce((s, i) => s + i.total, 0), collected: 0 },
].map((m) =>
  m.month === "Nov"
    ? {
        ...m,
        collected: COMPUTED_INVOICES.flatMap((i) => i.payments).filter((p) => p.date >= "2026-11-01").reduce((s, p) => s + p.amount, 0),
      }
    : m,
);

export const ANALYTICS_OUTSTANDING = COMPUTED_INVOICES.filter((i) => i.status !== "void").map((i) => ({
  invoice: i.number,
  customer: i.customer,
  paid: i.amountPaid,
  balance: i.balance,
}));

export const ANALYTICS_EVENT_TYPES = (() => {
  const groups: Record<string, string[]> = {
    Weddings: ["Walima", "Barat", "Mehndi", "Mayun", "Engagement"],
    "Family & birthdays": ["Birthday", "Family dawat", "Aqiqa"],
    Corporate: ["Office lunch", "Team celebration"],
    Religious: ["Milad", "Quran khwani"],
  };
  return Object.entries(groups).map(([name, types]) => ({ name, value: DEMO_INQUIRIES.filter((i) => types.includes(i.eventType)).length }));
})();

export const ANALYTICS_FOLLOW_UPS = [
  { week: "Oct 20", done: 9, missed: 2 },
  { week: "Oct 27", done: 12, missed: 1 },
  { week: "Nov 3", done: 11, missed: 2 },
  { week: "Nov 10", done: 7, missed: 1 },
];

export const ANALYTICS_SOURCES = (() => {
  const m = new Map<string, number>();
  for (const i of DEMO_INQUIRIES) m.set(i.source, (m.get(i.source) ?? 0) + 1);
  return [...m.entries()].map(([source, count]) => ({ source, count }));
})();
