import { BUSINESS } from "@/config/business";

/**
 * WhatsApp click-to-chat helpers.
 * Official format: https://wa.me/<international number, digits only>?text=<url-encoded message>
 */

/** Strip spaces, dashes, brackets and a leading "+" or "00"; convert local 03xx numbers to 92 3xx. */
export function normalizePhone(input: string | null | undefined): string {
  if (!input) return "";
  let digits = String(input).replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = `92${digits.slice(1)}`;
  return digits;
}

/** E.164 allows up to 15 digits; wa.me needs the country code, so require at least 10. */
export function isValidWhatsAppNumber(input: string | null | undefined): boolean {
  const n = normalizePhone(input);
  return /^[1-9]\d{9,14}$/.test(n);
}

export interface WhatsAppLinkResult {
  ok: boolean;
  url: string;
  error?: string;
}

export function buildWhatsAppUrl(message?: string, phone: string | null | undefined = BUSINESS.whatsapp): WhatsAppLinkResult {
  const number = normalizePhone(phone);
  if (!isValidWhatsAppNumber(number)) {
    return { ok: false, url: "", error: "WhatsApp number is not configured. Set BUSINESS.whatsapp in src/config/business.ts." };
  }
  const text = message?.trim();
  const url = `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
  return { ok: true, url };
}

/** Convenience for links: returns the URL, or the contact page when WhatsApp is not configured. */
export function waHref(message?: string): string {
  const r = buildWhatsAppUrl(message);
  return r.ok ? r.url : "/contact";
}

/* ---------- Contextual message templates ---------- */

const SIGN_OFF = "Could you please share details and a quotation?";

export const waMessages = {
  general: () => BUSINESS.whatsappGreeting,
  dish: (dish: string, units?: string[]) =>
    `Assalam o Alaikum! I'm interested in ${dish}${units?.length ? ` (available ${units.join(" / ")})` : ""} for an event. ${SIGN_OFF}`,
  package: (pkg: string) => `Assalam o Alaikum! I'd like to know more about the ${pkg} package from Alam Pakwan House. ${SIGN_OFF}`,
  service: (service: string) => `Assalam o Alaikum! I'm planning an event and would like to ask about your ${service} service. ${SIGN_OFF}`,
  quote: () => "Assalam o Alaikum! I'd like a catering quotation for my event. Event date: ___, guests: ___, location: ___.",
  platform: () => "Assalam o Alaikum! I saw the Alam Pakwan House business platform showcase and would like to know more.",
};
