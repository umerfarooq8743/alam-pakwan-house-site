/**
 * DEMONSTRATION DATA. Fictional invoices, quotation lines and payments.
 * Rates are invented for illustration only and are NOT Alam Pakwan House prices.
 */
import { invoiceBalance, invoiceStatus, quotationTotals, type InvoiceStatus, type LineItem } from "@/lib/quotation";

export type PaymentMethod = "cash" | "bank_transfer" | "jazzcash" | "easypaisa" | "card" | "cheque" | "other";
export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  cash: "Cash",
  bank_transfer: "Bank transfer",
  jazzcash: "JazzCash",
  easypaisa: "EasyPaisa",
  card: "Card",
  cheque: "Cheque",
  other: "Other",
};

export interface DemoPayment {
  id: string;
  amount: number;
  method: PaymentMethod;
  date: string;
  reference: string;
}

export interface DemoInvoice {
  number: string;
  customer: string;
  inquiryRef: string | null;
  eventType: string;
  issueDate: string;
  dueDate: string;
  lineItems: LineItem[];
  discount: number;
  taxRate: number;
  payments: DemoPayment[];
  voided?: boolean;
}

/** The sample quotation shown in the quotation builder and PDF (demo rates). */
export const DEMO_QUOTATION = {
  inquiryRef: "APH-2026-0145",
  customer: "Usman A.",
  eventType: "Birthday",
  eventDate: "2026-11-22",
  guests: 80,
  validUntil: "2026-11-19",
  lineItems: [
    { name: "Chicken Biryani", unit: "deg", quantity: 2, unitPrice: 22000 },
    { name: "Chicken Karahi", unit: "kg", quantity: 8, unitPrice: 2400 },
    { name: "Seekh Kabab", unit: "dozen", quantity: 8, unitPrice: 1800 },
    { name: "Halwa", unit: "kg", quantity: 6, unitPrice: 1600 },
    { name: "Raita & Salad", unit: "person", quantity: 80, unitPrice: 90 },
    { name: "Naan", unit: "dozen", quantity: 10, unitPrice: 480 },
  ] satisfies LineItem[],
  discount: 2500,
  taxRate: 0,
  terms: ["Quotation valid for 7 days.", "Final quantities confirmed 3 days before the event.", "Demo terms: the owner sets real terms in Settings."],
};

export const DEMO_INVOICES: DemoInvoice[] = [
  {
    number: "INV-2026-0061",
    customer: "Mariam & family",
    inquiryRef: "APH-2026-0144",
    eventType: "Barat",
    issueDate: "2026-11-06",
    dueDate: "2026-12-05",
    lineItems: [
      { name: "Chicken Biryani", unit: "deg", quantity: 10, unitPrice: 22000 },
      { name: "Beef Qorma", unit: "deg", quantity: 6, unitPrice: 26000 },
      { name: "Kababs", unit: "dozen", quantity: 30, unitPrice: 1800 },
      { name: "Kheer", unit: "person", quantity: 400, unitPrice: 60 },
    ],
    discount: 10000,
    taxRate: 0,
    payments: [
      { id: "p1", amount: 150000, method: "bank_transfer", date: "2026-11-06", reference: "Advance" },
      { id: "p2", amount: 100000, method: "cash", date: "2026-11-10", reference: "Second instalment" },
    ],
  },
  {
    number: "INV-2026-0060",
    customer: "Hamza T.",
    inquiryRef: "APH-2026-0143",
    eventType: "Milad",
    issueDate: "2026-11-05",
    dueDate: "2026-11-16",
    lineItems: [
      { name: "Chicken Pulao", unit: "deg", quantity: 4, unitPrice: 21000 },
      { name: "Zarda", unit: "deg", quantity: 2, unitPrice: 15000 },
      { name: "Raita & Salad", unit: "person", quantity: 150, unitPrice: 80 },
    ],
    discount: 0,
    taxRate: 0,
    payments: [{ id: "p3", amount: 60000, method: "jazzcash", date: "2026-11-05", reference: "Advance" }],
  },
  {
    number: "INV-2026-0059",
    customer: "Saad N.",
    inquiryRef: "APH-2026-0139",
    eventType: "Engagement",
    issueDate: "2026-10-24",
    dueDate: "2026-11-08",
    lineItems: [
      { name: "Mutton Biryani", unit: "deg", quantity: 4, unitPrice: 34000 },
      { name: "Malai Boti", unit: "kg", quantity: 12, unitPrice: 2600 },
      { name: "Gulab Jamun", unit: "kg", quantity: 8, unitPrice: 1400 },
    ],
    discount: 4000,
    taxRate: 0,
    payments: [
      { id: "p4", amount: 100000, method: "bank_transfer", date: "2026-10-24", reference: "Advance" },
      { id: "p5", amount: 74400, method: "easypaisa", date: "2026-11-08", reference: "Balance on delivery" },
    ],
  },
  {
    number: "INV-2026-0058",
    customer: "Rabia H.",
    inquiryRef: "APH-2026-0137",
    eventType: "Mayun",
    issueDate: "2026-10-18",
    dueDate: "2026-11-01",
    lineItems: [
      { name: "Chicken Biryani", unit: "deg", quantity: 3, unitPrice: 22000 },
      { name: "Chicken Karahi", unit: "kg", quantity: 15, unitPrice: 2400 },
      { name: "Jalebi", unit: "kg", quantity: 10, unitPrice: 900 },
    ],
    discount: 0,
    taxRate: 0,
    payments: [{ id: "p6", amount: 111000, method: "cash", date: "2026-11-01", reference: "Paid in full" }],
  },
  {
    number: "INV-2026-0057",
    customer: "Office order (demo)",
    inquiryRef: null,
    eventType: "Office lunch",
    issueDate: "2026-10-30",
    dueDate: "2026-11-09",
    lineItems: [
      { name: "Chicken Biryani", unit: "kg", quantity: 20, unitPrice: 1500 },
      { name: "Mint Margarita", unit: "jug", quantity: 10, unitPrice: 900 },
    ],
    discount: 0,
    taxRate: 0,
    payments: [],
  },
  {
    number: "INV-2026-0056",
    customer: "Kamran J.",
    inquiryRef: "APH-2026-0135",
    eventType: "Quran khwani",
    issueDate: "2026-10-14",
    dueDate: "2026-11-10",
    lineItems: [{ name: "Chicken Pulao", unit: "deg", quantity: 3, unitPrice: 21000 }],
    discount: 0,
    taxRate: 0,
    payments: [],
    voided: true,
  },
];

export interface ComputedInvoice extends DemoInvoice {
  subtotal: number;
  discountApplied: number;
  tax: number;
  total: number;
  amountPaid: number;
  balance: number;
  status: InvoiceStatus;
}

export function computeInvoice(inv: DemoInvoice): ComputedInvoice {
  const t = quotationTotals({ lineItems: inv.lineItems, discount: inv.discount, taxRate: inv.taxRate });
  const amountPaid = inv.payments.reduce((s, p) => s + p.amount, 0);
  return {
    ...inv,
    subtotal: t.subtotal,
    discountApplied: t.discount,
    tax: t.tax,
    total: t.total,
    amountPaid,
    balance: invoiceBalance({ total: t.total, amountPaid, voided: inv.voided }),
    status: invoiceStatus({ voided: inv.voided, total: t.total, amountPaid }),
  };
}

export const COMPUTED_INVOICES = DEMO_INVOICES.map(computeInvoice);
