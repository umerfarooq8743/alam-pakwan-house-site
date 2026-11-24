import { describe, expect, it } from "vitest";
import { BUSINESS } from "@/config/business";
import { buildWhatsAppUrl, isValidWhatsAppNumber, normalizePhone, waHref, waMessages } from "@/lib/whatsapp";

describe("normalizePhone", () => {
  it.each([
    ["0333 2202279", "923332202279"],
    ["+92 333 2202279", "923332202279"],
    ["0092-333-2202279", "923332202279"],
    ["(0333) 220-2279", "923332202279"],
    ["923332202279", "923332202279"],
    ["+44 20 7946 0958", "442079460958"],
  ])("%s → %s", (input, out) => {
    expect(normalizePhone(input)).toBe(out);
  });

  it("returns empty string for missing input", () => {
    expect(normalizePhone("")).toBe("");
    expect(normalizePhone(null)).toBe("");
    expect(normalizePhone(undefined)).toBe("");
  });
});

describe("isValidWhatsAppNumber", () => {
  it("accepts international numbers with 10-15 digits", () => {
    expect(isValidWhatsAppNumber("923332202279")).toBe(true);
    expect(isValidWhatsAppNumber("0333 2202279")).toBe(true);
  });
  it("rejects too short, too long and empty numbers", () => {
    expect(isValidWhatsAppNumber("12345")).toBe(false);
    expect(isValidWhatsAppNumber("1234567890123456")).toBe(false);
    expect(isValidWhatsAppNumber("")).toBe(false);
  });
});

describe("buildWhatsAppUrl", () => {
  it("uses the official wa.me format with the configured business number", () => {
    const r = buildWhatsAppUrl("Hello");
    expect(r.ok).toBe(true);
    expect(r.url).toBe(`https://wa.me/${BUSINESS.whatsapp}?text=Hello`);
  });

  it("URL-encodes the message, including newlines, ampersands and Urdu greetings", () => {
    const msg = "Assalam o Alaikum!\nRaita & Salad? 100%";
    const r = buildWhatsAppUrl(msg);
    expect(r.url).toBe(`https://wa.me/923332202279?text=${encodeURIComponent(msg)}`);
    expect(r.url).toContain("%0A");
    expect(r.url).toContain("%26");
    expect(new URL(r.url).searchParams.get("text")).toBe(msg);
  });

  it("omits the text parameter for an empty or blank message", () => {
    expect(buildWhatsAppUrl("").url).toBe("https://wa.me/923332202279");
    expect(buildWhatsAppUrl("   ").url).toBe("https://wa.me/923332202279");
  });

  it("normalises a formatted destination number", () => {
    expect(buildWhatsAppUrl("Hi", "+92 (333) 220-2279").url).toBe("https://wa.me/923332202279?text=Hi");
  });

  it("fails clearly when the number is missing or invalid", () => {
    for (const bad of ["", null, "123"]) {
      const r = buildWhatsAppUrl("Hi", bad);
      expect(r.ok).toBe(false);
      expect(r.url).toBe("");
      expect(r.error).toMatch(/not configured/i);
    }
  });
});

describe("waHref and message templates", () => {
  it("builds contextual messages", () => {
    expect(waMessages.dish("Chicken Biryani", ["per kg", "per deg"])).toContain("Chicken Biryani (available per kg / per deg)");
    expect(waMessages.package("Shaadi Dawat")).toContain("Shaadi Dawat package");
    expect(waMessages.service("Wedding Catering")).toContain("Wedding Catering service");
    expect(waMessages.general()).toBe(BUSINESS.whatsappGreeting);
  });
  it("waHref returns a wa.me link for a valid configuration", () => {
    expect(waHref(waMessages.quote())).toMatch(/^https:\/\/wa\.me\/923332202279\?text=/);
  });
});
