"use client";

import { AlertCircle, ExternalLink, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { BUSINESS } from "@/config/business";
import { dishBySlug } from "@/data/dishes";
import { packageBySlug } from "@/data/packages";
import { serviceBySlug } from "@/data/services";
import { buildInquiryMessage, EVENT_TYPES, karachiToday, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact-form";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const EMPTY: ContactInput = { name: "", phone: "", email: "", eventType: "", eventDate: "", guests: "", message: "" };

type Status = { kind: "idle" } | { kind: "opened"; url: string } | { kind: "blocked"; url: string } | { kind: "config"; message: string };

export function ContactForm() {
  const params = useSearchParams();
  const svc = serviceBySlug(params.get("service") ?? "");
  const pkg = packageBySlug(params.get("package") ?? "");
  const dish = dishBySlug(params.get("dish") ?? "");
  const context = pkg ? `${pkg.name} package` : dish ? dish.name : undefined;

  const [values, setValues] = useState<ContactInput>({ ...EMPTY, eventType: svc?.title ?? "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const uid = useId();
  const today = karachiToday();

  const set = (k: keyof ContactInput) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const r = validateContact(values, today);
    if (!r.ok) {
      setErrors(r.errors);
      const first = Object.keys(r.errors)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const link = buildWhatsAppUrl(buildInquiryMessage(r.data, context));
    if (!link.ok) {
      setStatus({ kind: "config", message: link.error ?? "WhatsApp is not configured." });
      return;
    }
    // Opened without the "noopener" feature so a popup block can be detected (null);
    // the opener reference is cleared straight away instead.
    const win = window.open(link.url, "_blank");
    if (win) win.opener = null;
    setStatus(win ? { kind: "opened", url: link.url } : { kind: "blocked", url: link.url });
  }

  const field = (k: keyof ContactInput) => ({
    id: `${uid}-${k}`,
    name: k,
    value: values[k] ?? "",
    onChange: set(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-error` : undefined,
  });
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" data-testid="contact-form" aria-describedby={`${uid}-intro`}>
      <p id={`${uid}-intro`} className="text-sm text-fg-muted">
        Fill in your event details. When you press the button, WhatsApp opens with a ready-to-send message to {BUSINESS.name}. Your inquiry is sent only when you press{" "}
        <strong>Send</strong> in WhatsApp.
      </p>
      {context && (
        <p className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm">
          Inquiring about: <strong>{context}</strong>
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
        <div>
          <FieldLabel uid={uid} k="name">Your name</FieldLabel>
          <input {...field("name")} className="input" autoComplete="name" required />
          <FieldError uid={uid} k="name" error={errors.name} />
        </div>
        <div>
          <FieldLabel uid={uid} k="phone">Phone / WhatsApp</FieldLabel>
          <input {...field("phone")} className="input" type="tel" inputMode="tel" autoComplete="tel" placeholder="0333 1234567" required />
          <FieldError uid={uid} k="phone" error={errors.phone} />
        </div>
      </div>
      <div>
        <FieldLabel uid={uid} k="email" optional>
          Email
        </FieldLabel>
        <input {...field("email")} className="input" type="email" autoComplete="email" />
        <FieldError uid={uid} k="email" error={errors.email} />
      </div>
      <div className="grid gap-5 sm:grid-cols-3 [&>*]:min-w-0">
        <div className="sm:col-span-1">
          <FieldLabel uid={uid} k="eventType">Event type</FieldLabel>
          <select {...field("eventType")} className="input appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23888%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_0.9rem_center] bg-no-repeat pr-9" required>
            <option value="">Choose…</option>
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <FieldError uid={uid} k="eventType" error={errors.eventType} />
        </div>
        <div>
          <FieldLabel uid={uid} k="eventDate">Event date</FieldLabel>
          <input {...field("eventDate")} className="input" type="date" min={today} required />
          <FieldError uid={uid} k="eventDate" error={errors.eventDate} />
        </div>
        <div>
          <FieldLabel uid={uid} k="guests" optional>
            Guests
          </FieldLabel>
          <input {...field("guests")} className="input" inputMode="numeric" placeholder="e.g. 150" />
          <FieldError uid={uid} k="guests" error={errors.guests} />
        </div>
      </div>
      <div>
        <FieldLabel uid={uid} k="message" optional>
          Anything else?
        </FieldLabel>
        <textarea {...field("message")} className="input min-h-28 resize-y" rows={4} placeholder="Venue, timing, dishes you’d like, dietary needs…" />
        <FieldError uid={uid} k="message" error={errors.message} />
      </div>
      <button type="submit" className="btn btn-whatsapp btn-lg w-full sm:w-auto" data-testid="contact-submit">
        <WhatsAppIcon className="h-5 w-5" /> Continue in WhatsApp <Send className="h-4 w-4" aria-hidden="true" />
      </button>
      <p className="text-xs text-fg-subtle">An inquiry is not a booking. Your event is confirmed only after we agree the menu, quantities and quotation with you.</p>

      {status.kind !== "idle" && (
          <div
            role="status"
            data-testid="contact-status"
            className={cn("animate-pop-in rounded-2xl border p-5 text-sm", status.kind === "config" ? "border-error/40 bg-error-bg text-error" : "border-whatsapp/30 bg-whatsapp/10")}
          >
            {status.kind === "config" ? (
              <p>{status.message}</p>
            ) : (
              <>
                <p className="font-semibold text-fg">{status.kind === "opened" ? "WhatsApp should now be open with your message." : "Your message is ready."}</p>
                <p className="mt-1 text-fg-muted">
                  Press <strong>Send</strong> in WhatsApp to deliver it. If WhatsApp didn’t open, use the button below, or call us on {BUSINESS.phone}.
                </p>
                <a href={status.url} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm mt-3" data-testid="contact-fallback">
                  Open WhatsApp <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </>
            )}
          </div>
        )}
    </form>
  );
}

function FieldError({ uid, k, error }: { uid: string; k: keyof ContactInput; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${uid}-${k}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-error" role="alert">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {error}
    </p>
  );
}

function FieldLabel({ uid, k, children, optional }: { uid: string; k: keyof ContactInput; children: string; optional?: boolean }) {
  return (
    <label htmlFor={`${uid}-${k}`} className="mb-1.5 block text-sm font-semibold text-fg">
      {children} {optional ? <span className="font-normal text-fg-subtle">(optional)</span> : <span className="text-error" aria-hidden="true">*</span>}
    </label>
  );
}
