/**
 * Money rules, ported from the original project's shared/schemas.ts so the
 * showcase calculates exactly like the real platform.
 */
export interface LineItem {
  name: string;
  quantity: number;
  unitPrice: number;
  unit?: string;
}

export interface Totals {
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
}

/** Subtotal rounded to whole rupees, discount capped at subtotal, tax after discount. */
export function quotationTotals(q: { lineItems: Pick<LineItem, "quantity" | "unitPrice">[]; discount?: number; taxRate?: number }): Totals {
  const subtotal = Math.round(q.lineItems.reduce((sum, l) => sum + l.quantity * l.unitPrice, 0));
  const discount = Math.min(subtotal, Math.max(0, Math.round(q.discount ?? 0)));
  const tax = Math.round(((subtotal - discount) * (q.taxRate ?? 0)) / 100);
  return { subtotal, discount, tax, total: subtotal - discount + tax };
}

export const lineTotal = (l: Pick<LineItem, "quantity" | "unitPrice">) => Math.round(l.quantity * l.unitPrice);

export type InvoiceStatus = "unpaid" | "partially_paid" | "paid" | "void";

export const INVOICE_STATUS_LABELS: Record<InvoiceStatus, string> = {
  unpaid: "Unpaid",
  partially_paid: "Partially paid",
  paid: "Paid",
  void: "Void",
};

/** Derived from payments, never stored by hand. */
export function invoiceStatus(inv: { voided?: boolean; total: number; amountPaid: number }): InvoiceStatus {
  if (inv.voided) return "void";
  if (inv.amountPaid >= inv.total && inv.total > 0) return "paid";
  if (inv.amountPaid > 0) return "partially_paid";
  return "unpaid";
}

export function invoiceBalance(inv: { total: number; amountPaid: number; voided?: boolean }) {
  return inv.voided ? 0 : Math.max(0, inv.total - inv.amountPaid);
}

/** "PKR 125,000". Whole rupees, en-PK grouping. */
export function formatPKR(amount: number): string {
  const sign = amount < 0 ? "−" : "";
  return `${sign}PKR ${Math.abs(Math.round(amount)).toLocaleString("en-US")}`;
}

/** Compact for chart axes: 1.2M, 450K. */
export function formatCompactPKR(amount: number): string {
  const a = Math.abs(amount);
  if (a >= 1_000_000) return `${(amount / 1_000_000).toFixed(a >= 10_000_000 ? 0 : 1).replace(/\.0$/, "")}M`;
  if (a >= 1_000) return `${Math.round(amount / 1_000)}K`;
  return String(Math.round(amount));
}
