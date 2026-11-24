/** DEMONSTRATION DATA: every payment across the demo invoices, newest first. */
import { COMPUTED_INVOICES, type DemoPayment } from "./demo-invoices";

export interface DemoPaymentRow extends DemoPayment {
  invoice: string;
  customer: string;
  invoiceTotal: number;
  balanceAfter: number;
}

export const DEMO_PAYMENTS: DemoPaymentRow[] = COMPUTED_INVOICES.flatMap((inv) => {
  let paid = 0;
  return inv.payments.map((p) => {
    paid += p.amount;
    return { ...p, invoice: inv.number, customer: inv.customer, invoiceTotal: inv.total, balanceAfter: Math.max(0, inv.total - paid) };
  });
}).sort((a, b) => b.date.localeCompare(a.date));

export const paymentTotalsByMethod = () => {
  const out = new Map<string, number>();
  for (const p of DEMO_PAYMENTS) out.set(p.method, (out.get(p.method) ?? 0) + p.amount);
  return [...out.entries()].map(([method, amount]) => ({ method, amount }));
};
