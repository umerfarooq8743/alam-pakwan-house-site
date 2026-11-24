"use client";

import { Download, FileText, Minus, Plus, Share2, Trash2, Wallet } from "lucide-react";
import { useMemo, useState } from "react";
import { LogoMark } from "@/components/brand/Logo";
import { BUSINESS } from "@/config/business";
import { COMPUTED_INVOICES, DEMO_QUOTATION, PAYMENT_METHOD_LABELS, computeInvoice, type DemoPayment, type PaymentMethod } from "@/data/demo-invoices";
import { DEMO_PAYMENTS } from "@/data/demo-payments";
import { DISHES } from "@/data/dishes";
import { UNIT_SHORT } from "@/data/types";
import { formatPKR, invoiceBalance, invoiceStatus, lineTotal, quotationTotals, type LineItem } from "@/lib/quotation";
import { cn, formatDate } from "@/lib/utils";
import { AppFrame, ShieldNote, type Device } from "./AppFrame";
import { Badge, InvoiceBadge, Kpi, MiniButton, Panel } from "./primitives";

/* --------------------------- Quotation builder --------------------------- */
const PICKABLE = DISHES.filter((d) => ["dish-chicken-biryani", "dish-beef-qorma", "dish-mutton-karahi", "dish-zarda", "dish-kheer", "dish-mint-margarita"].includes(d.id));
/** Illustrative demo rates for dishes added in the builder. NOT real prices. */
const DEMO_RATES: Record<string, number> = {
  "dish-chicken-biryani": 22000,
  "dish-beef-qorma": 26000,
  "dish-mutton-karahi": 3400,
  "dish-zarda": 15000,
  "dish-kheer": 60,
  "dish-mint-margarita": 900,
};

export function QuotationScreen({ device }: { device?: Device }) {
  const q = DEMO_QUOTATION;
  const [lines, setLines] = useState<LineItem[]>(q.lineItems);
  const [discount, setDiscount] = useState(q.discount);
  const [taxRate, setTaxRate] = useState(q.taxRate);
  const totals = useMemo(() => quotationTotals({ lineItems: lines, discount, taxRate }), [lines, discount, taxRate]);
  const setQty = (i: number, qty: number) => setLines((ls) => ls.map((l, j) => (j === i ? { ...l, quantity: Math.max(1, qty) } : l)));
  const add = (id: string) => {
    const d = DISHES.find((x) => x.id === id);
    if (!d) return;
    setLines((ls) => [...ls, { name: d.name, unit: UNIT_SHORT[d.priceOptions[0].unit], quantity: 1, unitPrice: DEMO_RATES[id] ?? 1000 }]);
  };

  return (
    <AppFrame
      device={device}
      active="quotations"
      url={`inquiries/${q.inquiryRef}/quotation`}
      title="Quotation"
      subtitle={`${q.inquiryRef} · ${q.customer} · ${q.eventType}, ${formatDate(q.eventDate)} · ${q.guests} guests`}
      actions={
        <>
          <MiniButton>
            <FileText className="h-3.5 w-3.5" aria-hidden="true" /> PDF preview
          </MiniButton>
          <MiniButton variant="primary">Save quotation</MiniButton>
        </>
      }
    >
      <div className="grid gap-2.5 lg:grid-cols-[1.5fr_1fr]">
        <Panel title="Line items" action={<Badge tone="gold">Demo rates</Badge>} bodyClassName="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] text-[11px]" data-testid="mock-quotation-table">
              <thead className="bg-app-bg text-left text-[10px] uppercase tracking-wider text-fg-subtle">
                <tr>
                  <th scope="col" className="px-3 py-2">Dish</th>
                  <th scope="col" className="px-3 py-2">Qty</th>
                  <th scope="col" className="px-3 py-2">Unit</th>
                  <th scope="col" className="px-3 py-2 text-right">Rate</th>
                  <th scope="col" className="px-3 py-2 text-right">Total</th>
                  <th scope="col" className="w-8 px-1 py-2"><span className="sr-only">Remove</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {lines.map((l, i) => (
                  <tr key={`${l.name}-${i}`}>
                    <td className="px-3 py-1.5 font-semibold">{l.name}</td>
                    <td className="px-3 py-1.5">
                      <span className="inline-flex items-center rounded-lg border border-border">
                        <button type="button" className="px-1.5 py-1 hover:bg-app-bg" onClick={() => setQty(i, l.quantity - 1)} aria-label={`Decrease ${l.name}`}>
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-6 text-center tabular-nums">{l.quantity}</span>
                        <button type="button" className="px-1.5 py-1 hover:bg-app-bg" onClick={() => setQty(i, l.quantity + 1)} aria-label={`Increase ${l.name}`}>
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </span>
                    </td>
                    <td className="px-3 py-1.5 text-fg-muted">{l.unit}</td>
                    <td className="px-3 py-1.5 text-right tabular-nums text-fg-muted">{formatPKR(l.unitPrice)}</td>
                    <td className="px-3 py-1.5 text-right font-semibold tabular-nums" data-testid="mock-line-total">
                      {formatPKR(lineTotal(l))}
                    </td>
                    <td className="px-1 py-1.5">
                      <button type="button" onClick={() => setLines((ls) => (ls.length > 1 ? ls.filter((_, j) => j !== i) : ls))} className="rounded p-1 text-fg-subtle hover:bg-error-bg hover:text-error" aria-label={`Remove ${l.name}`}>
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-border p-3">
            <label htmlFor={`add-dish-${device}`} className="text-[11px] font-semibold text-fg-subtle">
              Add from menu
            </label>
            <select id={`add-dish-${device}`} value="" onChange={(e) => add(e.target.value)} className="rounded-lg border border-border bg-surface px-2 py-1 text-[11px]">
              <option value="">Choose a dish…</option>
              {PICKABLE.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </Panel>
        <div className="space-y-2.5">
          <Panel title="Totals">
            <dl className="space-y-2 text-[11.5px]">
              <div className="flex justify-between">
                <dt className="text-fg-muted">Subtotal</dt>
                <dd className="tabular-nums" data-testid="mock-subtotal">{formatPKR(totals.subtotal)}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt>
                  <label htmlFor={`disc-${device}`} className="text-fg-muted">
                    Discount (PKR)
                  </label>
                </dt>
                <dd>
                  <input id={`disc-${device}`} type="number" min={0} step={500} value={discount} onChange={(e) => setDiscount(Number(e.target.value) || 0)} className="w-24 rounded-md border border-border bg-surface px-2 py-0.5 text-right tabular-nums" />
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt>
                  <label htmlFor={`tax-${device}`} className="text-fg-muted">
                    Sales tax (%)
                  </label>
                </dt>
                <dd>
                  <input id={`tax-${device}`} type="number" min={0} max={100} value={taxRate} onChange={(e) => setTaxRate(Math.min(100, Number(e.target.value) || 0))} className="w-24 rounded-md border border-border bg-surface px-2 py-0.5 text-right tabular-nums" />
                </dd>
              </div>
              {totals.tax > 0 && (
                <div className="flex justify-between">
                  <dt className="text-fg-muted">Tax</dt>
                  <dd className="tabular-nums">{formatPKR(totals.tax)}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-border pt-2 font-display text-[1.05rem] text-heading">
                <dt>Grand total</dt>
                <dd className="tabular-nums" data-testid="mock-grand-total">{formatPKR(totals.total)}</dd>
              </div>
            </dl>
            <ShieldNote>Discount is capped at the subtotal; tax applies after discount.</ShieldNote>
          </Panel>
          <Panel title="Terms & validity">
            <p className="text-[11px]">
              Valid until <strong>{formatDate(q.validUntil)}</strong>
            </p>
            <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[11px] text-fg-muted">
              {q.terms.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </AppFrame>
  );
}

/* ----------------------------- Quotation PDF ----------------------------- */
export function QuotationPdfScreen({ device }: { device?: Device }) {
  const q = DEMO_QUOTATION;
  const t = quotationTotals(q);
  return (
    <AppFrame
      device={device}
      active="quotations"
      url={`inquiries/${q.inquiryRef}/quotation.pdf`}
      title="Quotation PDF"
      subtitle="Built in the browser from the saved quotation"
      actions={
        <>
          <MiniButton>
            <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download
          </MiniButton>
          <MiniButton variant="whatsapp">
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" /> Share on WhatsApp
          </MiniButton>
        </>
      }
    >
      <div className="rounded-xl bg-ink-200/60 p-3 sm:p-6 dark:bg-black/30">
        <article className="mx-auto max-w-[36rem] bg-white p-5 text-[10.5px] text-ink-900 shadow-xl sm:p-8" aria-label="Sample quotation document (demonstration)">
          <header className="flex items-start justify-between gap-4 border-b-2 border-[#C2A06A] pb-4">
            <div className="flex items-center gap-2.5">
              <LogoMark tone="light" className="h-10 w-10" />
              <div>
                <p className="font-display text-base text-[#0F3B2E]">{BUSINESS.name}</p>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#87692F]">Pakistani catering · Karachi</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-display text-lg text-[#0F3B2E]">QUOTATION</p>
              <p className="text-ink-500">{q.inquiryRef}</p>
              <p className="text-ink-500">Valid until {formatDate(q.validUntil)}</p>
            </div>
          </header>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-[8.5px] font-bold uppercase tracking-widest text-ink-400">Prepared for</p>
              <p className="mt-0.5 font-semibold">{q.customer}</p>
              <p className="text-ink-500">
                {q.eventType} · {formatDate(q.eventDate)} · {q.guests} guests
              </p>
            </div>
            <div className="text-right">
              <p className="text-[8.5px] font-bold uppercase tracking-widest text-ink-400">From</p>
              <p className="mt-0.5 text-ink-600">{BUSINESS.phone}</p>
              <p className="text-ink-600">{BUSINESS.address.area}, {BUSINESS.address.city}</p>
            </div>
          </div>
          <table className="mt-4 w-full">
            <thead>
              <tr className="bg-[#0F3B2E] text-left text-[9px] uppercase tracking-wider text-[#F9F5EC]">
                <th className="px-2 py-1.5">Item</th>
                <th className="px-2 py-1.5 text-right">Qty</th>
                <th className="px-2 py-1.5 text-right">Rate</th>
                <th className="px-2 py-1.5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {q.lineItems.map((l) => (
                <tr key={l.name} className="border-b border-ink-100">
                  <td className="px-2 py-1.5">{l.name}</td>
                  <td className="px-2 py-1.5 text-right">
                    {l.quantity} {l.unit}
                  </td>
                  <td className="px-2 py-1.5 text-right">{formatPKR(l.unitPrice)}</td>
                  <td className="px-2 py-1.5 text-right font-semibold">{formatPKR(lineTotal(l))}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <dl className="ml-auto mt-3 w-52 space-y-1">
            <div className="flex justify-between">
              <dt className="text-ink-500">Subtotal</dt>
              <dd>{formatPKR(t.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-500">Discount</dt>
              <dd>−{formatPKR(t.discount)}</dd>
            </div>
            <div className="flex justify-between border-t-2 border-[#C2A06A] pt-1 font-display text-[13px] text-[#0F3B2E]">
              <dt>Total</dt>
              <dd>{formatPKR(t.total)}</dd>
            </div>
          </dl>
          <div className="mt-5 border-t border-ink-100 pt-3">
            <p className="text-[8.5px] font-bold uppercase tracking-widest text-ink-400">Terms</p>
            <ul className="mt-1 list-disc pl-4 text-ink-600">
              {q.terms.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <footer className="mt-5 flex items-end justify-between border-t border-ink-100 pt-3 text-ink-500">
            <p className="italic">Thank you for choosing {BUSINESS.name}.</p>
            <p className="rounded border border-dashed border-[#C8741F] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-[#A85E14]">Demo document</p>
          </footer>
        </article>
      </div>
    </AppFrame>
  );
}

/* -------------------------------- Invoices -------------------------------- */
export function InvoicesScreen({ device }: { device?: Device }) {
  const [selected, setSelected] = useState(COMPUTED_INVOICES[0].number);
  const inv = COMPUTED_INVOICES.find((i) => i.number === selected)!;
  const live = COMPUTED_INVOICES.filter((i) => i.status !== "void");
  return (
    <AppFrame
      device={device}
      active="invoices"
      title="Sales invoices"
      subtitle="Totals, balances and status recomputed on every change"
      actions={<MiniButton variant="primary">+ New invoice</MiniButton>}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <Kpi label="Billed" value={formatPKR(live.reduce((s, i) => s + i.total, 0))} />
        <Kpi label="Collected" value={formatPKR(live.reduce((s, i) => s + i.amountPaid, 0))} />
        <Kpi label="Outstanding" value={formatPKR(live.reduce((s, i) => s + i.balance, 0))} />
        <Kpi label="Invoices" value={String(COMPUTED_INVOICES.length)} hint={`${COMPUTED_INVOICES.filter((i) => i.status === "void").length} void`} />
      </div>
      <div className="mt-2.5 grid gap-2.5 lg:grid-cols-[1.2fr_1fr]">
        <div className="overflow-x-auto rounded-xl border border-border bg-surface">
          <table className="w-full min-w-[30rem] text-left text-[11px]">
            <thead className="bg-app-bg text-[10px] uppercase tracking-wider text-fg-subtle">
              <tr>
                {["Invoice", "Customer", "Date", "Total", "Balance", "Status"].map((h) => (
                  <th key={h} scope="col" className="px-3 py-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {COMPUTED_INVOICES.map((i) => (
                <tr key={i.number} onClick={() => setSelected(i.number)} className={cn("cursor-pointer hover:bg-app-bg", i.number === selected && "bg-app-bg")}>
                  <td className="px-3 py-2">
                    <button type="button" className="font-mono text-[10.5px] font-semibold underline-offset-2 hover:underline" onClick={() => setSelected(i.number)} aria-pressed={i.number === selected}>
                      {i.number}
                    </button>
                  </td>
                  <td className="px-3 py-2">{i.customer}</td>
                  <td className="whitespace-nowrap px-3 py-2 text-fg-muted">{formatDate(i.issueDate, { year: false })}</td>
                  <td className="whitespace-nowrap px-3 py-2 tabular-nums">{formatPKR(i.total)}</td>
                  <td className={cn("whitespace-nowrap px-3 py-2 tabular-nums", i.balance > 0 && "font-semibold")}>{formatPKR(i.balance)}</td>
                  <td className="px-3 py-2">
                    <InvoiceBadge status={i.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Panel title={`${inv.number} · ${inv.customer}`} action={<InvoiceBadge status={inv.status} />}>
          <p className="text-[10.5px] text-fg-subtle">
            Issued {formatDate(inv.issueDate)} · due {formatDate(inv.dueDate)} {inv.inquiryRef ? `· from ${inv.inquiryRef}` : "· created from scratch"}
          </p>
          <ul className="mt-2 divide-y divide-border text-[11px]">
            {inv.lineItems.map((l) => (
              <li key={l.name} className="flex justify-between gap-2 py-1.5">
                <span>
                  {l.name} <span className="text-fg-subtle">· {l.quantity} {l.unit} × {formatPKR(l.unitPrice)}</span>
                </span>
                <span className="tabular-nums">{formatPKR(lineTotal(l))}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-2 space-y-1 border-t border-border pt-2 text-[11px]">
            {[
              ["Subtotal", inv.subtotal],
              ["Discount", -inv.discountApplied],
              ["Tax", inv.tax],
              ["Total", inv.total],
              ["Paid", inv.amountPaid],
            ].map(([k, v]) => (
              <div key={k as string} className={cn("flex justify-between", k === "Total" && "font-semibold")}>
                <dt className="text-fg-muted">{k}</dt>
                <dd className="tabular-nums">{formatPKR(v as number)}</dd>
              </div>
            ))}
            <div className="flex justify-between font-display text-[13px] text-heading">
              <dt>Balance</dt>
              <dd className="tabular-nums">{formatPKR(inv.balance)}</dd>
            </div>
          </dl>
          {inv.payments.length > 0 && (
            <>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-fg-subtle">Payment history</p>
              <ul className="mt-1 space-y-1 text-[11px]">
                {inv.payments.map((p) => (
                  <li key={p.id} className="flex justify-between gap-2 rounded-md bg-app-bg px-2 py-1">
                    <span>
                      {formatDate(p.date, { year: false })} · {PAYMENT_METHOD_LABELS[p.method]}
                    </span>
                    <span className="tabular-nums text-success">+{formatPKR(p.amount)}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {inv.status === "void" && <ShieldNote>Voided by the owner: locked, excluded from totals, kept for the record.</ShieldNote>}
        </Panel>
      </div>
    </AppFrame>
  );
}

/* -------------------------------- Payments -------------------------------- */
export function PaymentsScreen({ device }: { device?: Device }) {
  const base = COMPUTED_INVOICES.find((i) => i.number === "INV-2026-0060")!;
  const [payments, setPayments] = useState<DemoPayment[]>(base.payments);
  const [amount, setAmount] = useState("40000");
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [error, setError] = useState("");
  const inv = computeInvoice({ ...base, payments });
  const record = () => {
    const n = Math.round(Number(amount));
    if (!n || n <= 0) return setError("Enter an amount above 0.");
    if (n > inv.balance) return setError(`A payment can’t exceed the balance (${formatPKR(inv.balance)}).`);
    setError("");
    setPayments((p) => [...p, { id: `new-${p.length}`, amount: n, method, date: "2026-11-12", reference: "Recorded in demo" }]);
    setAmount("");
  };
  const status = invoiceStatus({ total: inv.total, amountPaid: inv.amountPaid });

  return (
    <AppFrame device={device} active="payments" title="Payments" subtitle="Record part or full payments: balance and status update instantly">
      <div className="grid gap-2.5 lg:grid-cols-[1fr_1.2fr]">
        <Panel title={`Record payment · ${inv.number}`} action={<InvoiceBadge status={status} />}>
          <p className="text-[11px] text-fg-muted">
            {inv.customer} · total {formatPKR(inv.total)}
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-muted">
            <span className="block h-full rounded-full bg-emerald-600 transition-[width] duration-500 dark:bg-gold-400" style={{ width: `${(inv.amountPaid / inv.total) * 100}%` }} />
          </div>
          <dl className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-lg bg-app-bg p-2">
              <dt className="text-fg-subtle">Paid</dt>
              <dd className="font-display text-[13px] text-heading tabular-nums">{formatPKR(inv.amountPaid)}</dd>
            </div>
            <div className="rounded-lg bg-app-bg p-2">
              <dt className="text-fg-subtle">Remaining balance</dt>
              <dd className="font-display text-[13px] text-heading tabular-nums" data-testid="mock-balance">
                {formatPKR(invoiceBalance(inv))}
              </dd>
            </div>
          </dl>
          <form
            className="mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
            onSubmit={(e) => {
              e.preventDefault();
              record();
            }}
          >
            <label className="text-[10.5px] font-semibold text-fg-subtle">
              Amount (PKR)
              <input value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} inputMode="numeric" className="mt-0.5 w-full rounded-lg border border-border bg-surface px-2 py-1.5 text-[11.5px] text-fg" />
            </label>
            <label className="text-[10.5px] font-semibold text-fg-subtle">
              Method
              <select value={method} onChange={(e) => setMethod(e.target.value as PaymentMethod)} className="mt-0.5 w-full rounded-lg border border-border bg-surface px-2 py-1.5 text-[11.5px] text-fg">
                {Object.entries(PAYMENT_METHOD_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <MiniButton type="submit" variant="primary" className="self-end py-2" disabled={inv.balance === 0}>
              <Wallet className="h-3.5 w-3.5" aria-hidden="true" /> Record
            </MiniButton>
          </form>
          {error && (
            <p className="mt-1.5 text-[11px] text-error" role="alert">
              {error}
            </p>
          )}
          <ShieldNote>Overpayment is blocked; saves are versioned so simultaneous payments can’t double-count.</ShieldNote>
        </Panel>
        <Panel title="All payments" bodyClassName="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-[11px]">
              <thead className="bg-app-bg text-[10px] uppercase tracking-wider text-fg-subtle">
                <tr>
                  {["Date", "Invoice", "Customer", "Method", "Amount", "Balance after"].map((h) => (
                    <th key={h} scope="col" className="px-3 py-2">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  ...payments.filter((p) => p.id.startsWith("new")).map((p, idx, arr) => ({
                    ...p,
                    invoice: inv.number,
                    customer: inv.customer,
                    balanceAfter: inv.total - base.amountPaid - arr.slice(0, idx + 1).reduce((s, x) => s + x.amount, 0),
                  })),
                  ...DEMO_PAYMENTS,
                ].map((p) => (
                  <tr key={`${p.invoice}-${p.id}`}>
                    <td className="whitespace-nowrap px-3 py-2">{formatDate(p.date, { year: false })}</td>
                    <td className="px-3 py-2 font-mono text-[10.5px]">{p.invoice}</td>
                    <td className="px-3 py-2">{p.customer}</td>
                    <td className="px-3 py-2">
                      <Badge>{PAYMENT_METHOD_LABELS[p.method]}</Badge>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2 font-semibold tabular-nums text-success">{formatPKR(p.amount)}</td>
                    <td className="whitespace-nowrap px-3 py-2 tabular-nums text-fg-muted">{formatPKR(p.balanceAfter)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </AppFrame>
  );
}

