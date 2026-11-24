import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { PRICE_UNIT_LABELS, type PriceOption } from "@/data/types";
import { formatPKR } from "./quotation";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "per kg · per deg" or "PKR 2,400 per kg". Never invents a price: null → "on quotation". */
export function formatPriceOption(o: PriceOption): string {
  return o.price == null ? PRICE_UNIT_LABELS[o.unit] : `${formatPKR(o.price)} ${PRICE_UNIT_LABELS[o.unit]}`;
}

export function priceSummary(options: PriceOption[]): { label: string; units: string[]; hasPrice: boolean } {
  const priced = options.filter((o) => o.price != null);
  const units = options.map((o) => PRICE_UNIT_LABELS[o.unit]);
  if (!priced.length) return { label: "Price on quotation", units, hasPrice: false };
  const min = priced.reduce((a, b) => (a.price! <= b.price! ? a : b));
  return { label: `From ${formatPKR(min.price!)} ${PRICE_UNIT_LABELS[min.unit]}`, units, hasPrice: true };
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-11-22" → "22 Nov 2026" (timezone-independent, safe for SSR). */
export function formatDate(iso: string, opts: { year?: boolean } = { year: true }): string {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}${opts.year === false ? "" : ` ${y}`}`;
}
