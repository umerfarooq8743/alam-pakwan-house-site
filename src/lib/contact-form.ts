import { z } from "zod";
import { BUSINESS } from "@/config/business";
import { SERVICES } from "@/data/services";
import { normalizePhone } from "./whatsapp";

export const EVENT_TYPES = [...SERVICES.map((s) => s.title), "Other"] as const;

/** Today in Karachi (UTC+5, no DST) as YYYY-MM-DD. */
export function karachiToday(now: Date = new Date()): string {
  return new Date(now.getTime() + 5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** Pakistani mobile/landline, or an international number with country code. */
export function isValidPhone(input: string): boolean {
  const raw = input.trim();
  if (!/^[+\d\s\-()]+$/.test(raw)) return false;
  const n = normalizePhone(raw);
  if (n.startsWith("92")) return /^92(3\d{9}|[2-9]\d{8,9})$/.test(n);
  return raw.startsWith("+") || raw.startsWith("00") ? /^\d{10,15}$/.test(n) : false;
}

export function contactSchema(today: string = karachiToday()) {
  return z.object({
    name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
    phone: z.string().trim().min(1, "Please enter your phone number").refine(isValidPhone, "Enter a valid phone number, e.g. 0333 1234567"),
    email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address").max(120)]),
    eventType: z.string().min(1, "Choose the type of event"),
    eventDate: z
      .string()
      .min(1, "Choose your event date")
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid date")
      .refine((d) => d >= today, "The event date can’t be in the past"),
    guests: z.union([
      z.literal(""),
      z
        .string()
        .regex(/^\d+$/, "Enter a whole number")
        .refine((g) => Number(g) >= 1 && Number(g) <= 20000, "Enter a guest count between 1 and 20,000"),
    ]),
    message: z.string().trim().max(1000, "Please keep the message under 1,000 characters"),
  });
}

export type ContactInput = z.input<ReturnType<typeof contactSchema>>;
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export function validateContact(values: ContactInput, today?: string): { ok: true; data: ContactInput } | { ok: false; errors: ContactErrors } {
  const r = contactSchema(today).safeParse(values);
  if (r.success) return { ok: true, data: r.data };
  const errors: ContactErrors = {};
  for (const issue of r.error.issues) {
    const key = issue.path[0] as keyof ContactInput;
    if (!errors[key]) errors[key] = issue.message;
  }
  return { ok: false, errors };
}

function humanDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}

/** The WhatsApp message the customer will send. Empty optional fields are left out. */
export function buildInquiryMessage(v: ContactInput, context?: string): string {
  const lines = [
    `Assalam o Alaikum ${BUSINESS.name}! I'd like to inquire about catering.`,
    "",
    `*Name:* ${v.name.trim()}`,
    `*Phone:* ${v.phone.trim()}`,
    v.email?.trim() ? `*Email:* ${v.email.trim()}` : null,
    `*Event:* ${v.eventType}`,
    `*Date:* ${humanDate(v.eventDate)}`,
    v.guests ? `*Guests:* ${v.guests}` : null,
    context ? `*Interested in:* ${context}` : null,
    v.message?.trim() ? `\n*Details:* ${v.message.trim()}` : null,
    "",
    "Please share a quotation. Thank you!",
  ];
  return lines.filter((l) => l !== null).join("\n");
}
