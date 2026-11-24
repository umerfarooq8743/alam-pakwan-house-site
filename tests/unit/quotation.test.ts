import { describe, expect, it } from "vitest";
import { formatCompactPKR, formatPKR, invoiceBalance, invoiceStatus, lineTotal, quotationTotals } from "@/lib/quotation";
import { COMPUTED_INVOICES } from "@/data/demo-invoices";
import { DEMO_PAYMENTS } from "@/data/demo-payments";

describe("quotationTotals (ported from the original shared/schemas.ts)", () => {
  it("sums lines, applies discount then tax", () => {
    const t = quotationTotals({ lineItems: [{ quantity: 2, unitPrice: 1000 }, { quantity: 3, unitPrice: 500 }], discount: 500, taxRate: 10 });
    expect(t).toEqual({ subtotal: 3500, discount: 500, tax: 300, total: 3300 });
  });
  it("caps the discount at the subtotal and never goes negative", () => {
    expect(quotationTotals({ lineItems: [{ quantity: 1, unitPrice: 100 }], discount: 999 })).toEqual({ subtotal: 100, discount: 100, tax: 0, total: 0 });
    expect(quotationTotals({ lineItems: [{ quantity: 1, unitPrice: 100 }], discount: -50 }).discount).toBe(0);
  });
  it("rounds to whole rupees", () => {
    const t = quotationTotals({ lineItems: [{ quantity: 1.5, unitPrice: 333 }], taxRate: 17 });
    expect(t.subtotal).toBe(500);
    expect(t.tax).toBe(85);
    expect(lineTotal({ quantity: 1.5, unitPrice: 333 })).toBe(500);
  });
});

describe("invoiceStatus and balance", () => {
  it.each([
    [{ total: 1000, amountPaid: 0 }, "unpaid"],
    [{ total: 1000, amountPaid: 400 }, "partially_paid"],
    [{ total: 1000, amountPaid: 1000 }, "paid"],
    [{ total: 1000, amountPaid: 1000, voided: true }, "void"],
    [{ total: 0, amountPaid: 0 }, "unpaid"],
  ] as const)("%o → %s", (inv, s) => expect(invoiceStatus(inv)).toBe(s));
  it("balance is zero for void invoices and never negative", () => {
    expect(invoiceBalance({ total: 1000, amountPaid: 200, voided: true })).toBe(0);
    expect(invoiceBalance({ total: 1000, amountPaid: 1200 })).toBe(0);
    expect(invoiceBalance({ total: 1000, amountPaid: 200 })).toBe(800);
  });
});

describe("price formatting", () => {
  it("formats PKR", () => {
    expect(formatPKR(96500)).toBe("PKR 96,500");
    expect(formatPKR(0)).toBe("PKR 0");
    expect(formatPKR(-1500)).toBe("−PKR 1,500");
  });
  it("compact axis labels", () => {
    expect(formatCompactPKR(450000)).toBe("450K");
    expect(formatCompactPKR(1200000)).toBe("1.2M");
    expect(formatCompactPKR(999)).toBe("999");
  });
});

describe("demo invoices are internally consistent", () => {
  it("statuses and balances follow the rules", () => {
    for (const i of COMPUTED_INVOICES) {
      expect(i.balance).toBe(i.voided ? 0 : Math.max(0, i.total - i.amountPaid));
      expect(i.amountPaid).toBeLessThanOrEqual(i.total);
    }
    expect(COMPUTED_INVOICES.map((i) => i.status)).toEqual(expect.arrayContaining(["unpaid", "partially_paid", "paid", "void"]));
  });
  it("payment history balances never go below zero", () => {
    expect(DEMO_PAYMENTS.every((p) => p.balanceAfter >= 0)).toBe(true);
  });
});
