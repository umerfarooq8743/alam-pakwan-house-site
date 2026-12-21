import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SHOWCASE_CONTACT_HREF, showcaseNotice } from "@/data/showcase-notice";
import { FAQS } from "@/data/faqs";
import { getAuthorProfile } from "@/config/author";
import { AuthorProfileKind } from "@/data/types";
import { waMessages } from "@/lib/whatsapp";

const src = join(process.cwd(), "src");
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(tsx?)$/.test(name) ? [path] : [];
  });

describe("showcase notice", () => {
  it("says this is a showcase, that no login is needed, and invites exploring", () => {
    for (const text of [showcaseNotice.short, showcaseNotice.body]) {
      expect(text).toMatch(/showcase/i);
      expect(text).toMatch(/log in|login/i);
      expect(text).toMatch(/explore/i);
    }
  });

  it("sends “Get a site like this” to the author's contact, not the kitchen's WhatsApp", () => {
    expect(SHOWCASE_CONTACT_HREF).toBe(`${getAuthorProfile(AuthorProfileKind.Portfolio).href}/#contact`);
    expect(showcaseNotice.cta.href).toBe(SHOWCASE_CONTACT_HREF);
    expect(showcaseNotice.cta.href).not.toContain("wa.me");
  });

  it("answers in the FAQ whether a login is needed", () => {
    const faq = FAQS.find((f) => f.id === "faq-showcase");
    expect(faq?.question).toMatch(/log in/i);
    expect(faq?.answer).toMatch(/^No login is needed\./);
  });

  it("no longer sends software inquiries to the kitchen", () => {
    expect(Object.keys(waMessages)).not.toContain("platform");
  });

  it("keeps demo, trial, sign-up and login prompts out of the site", () => {
    const banned = /request(ing)? a demo|book a (demo|walkthrough)|free trial|start (your|a) trial|sign up (now|today)|sign up for (a|an|free)|log in to (the|your|see)|contact sales/i;
    expect(files(src).filter((f) => banned.test(readFileSync(f, "utf8")))).toEqual([]);
  });
});
