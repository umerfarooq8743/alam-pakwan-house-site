import { describe, expect, it } from "vitest";
import { buildInquiryMessage, isValidPhone, karachiToday, validateContact, type ContactInput } from "@/lib/contact-form";

const TODAY = "2026-11-12";
const valid: ContactInput = {
  name: "Ayesha",
  phone: "0300 1234567",
  email: "",
  eventType: "Wedding Catering",
  eventDate: "2026-12-06",
  guests: "350",
  message: "",
};

describe("isValidPhone", () => {
  it.each(["0300 1234567", "03001234567", "+92 300 1234567", "021 34567890", "+44 20 7946 0958"])("accepts %s", (p) => expect(isValidPhone(p)).toBe(true));
  it.each(["12345", "abc", "0300-12", "300 1234567", "<script>"])("rejects %s", (p) => expect(isValidPhone(p)).toBe(false));
});

describe("validateContact", () => {
  it("accepts a complete inquiry", () => {
    expect(validateContact(valid, TODAY).ok).toBe(true);
  });

  it("reports every missing required field", () => {
    const r = validateContact({ name: "", phone: "", email: "", eventType: "", eventDate: "", guests: "", message: "" }, TODAY);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["eventDate", "eventType", "name", "phone"]);
  });

  it("rejects a past event date but accepts today", () => {
    expect(validateContact({ ...valid, eventDate: "2026-11-11" }, TODAY).ok).toBe(false);
    expect(validateContact({ ...valid, eventDate: TODAY }, TODAY).ok).toBe(true);
  });

  it("validates optional email and guest count only when given", () => {
    expect(validateContact({ ...valid, email: "not-an-email" }, TODAY).ok).toBe(false);
    expect(validateContact({ ...valid, email: "a@b.co" }, TODAY).ok).toBe(true);
    expect(validateContact({ ...valid, guests: "0" }, TODAY).ok).toBe(false);
    expect(validateContact({ ...valid, guests: "12.5" }, TODAY).ok).toBe(false);
    expect(validateContact({ ...valid, guests: "" }, TODAY).ok).toBe(true);
  });

  it("limits message length", () => {
    expect(validateContact({ ...valid, message: "x".repeat(1001) }, TODAY).ok).toBe(false);
  });
});

describe("buildInquiryMessage", () => {
  it("formats the inquiry and skips empty optional fields", () => {
    const m = buildInquiryMessage(valid);
    expect(m).toContain("*Name:* Ayesha");
    expect(m).toContain("*Date:* 6 December 2026");
    expect(m).toContain("*Guests:* 350");
    expect(m).not.toContain("*Email:*");
    expect(m).not.toContain("*Details:*");
  });
  it("includes context and details when provided", () => {
    const m = buildInquiryMessage({ ...valid, email: "a@b.co", message: "Garden venue" }, "Shaadi Dawat package");
    expect(m).toContain("*Email:* a@b.co");
    expect(m).toContain("*Interested in:* Shaadi Dawat package");
    expect(m).toContain("*Details:* Garden venue");
  });
});

describe("karachiToday", () => {
  it("uses UTC+5", () => {
    expect(karachiToday(new Date("2026-11-12T19:30:00Z"))).toBe("2026-11-13");
    expect(karachiToday(new Date("2026-11-12T18:59:00Z"))).toBe("2026-11-12");
  });
});
