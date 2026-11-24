import { expect, test, type Page } from "@playwright/test";
import { STATIC_ROUTES } from "../../src/data/routes";

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1366) < 1024;

test.describe("pages & navigation", () => {
  test("homepage loads with hero, CTAs and no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Exceptional food.");
    await expect(page.getByRole("link", { name: /explore the menu/i })).toHaveAttribute("href", "/menu");
    await expect(page.getByRole("link", { name: "Request catering" })).toHaveAttribute("href", "/contact");
    expect(errors).toEqual([]);
  });

  test("every static route responds 200 with a unique title and canonical", async ({ page, request }) => {
    test.skip(isMobile(page), "route sweep runs once");
    test.setTimeout(120_000);
    const titles = new Set<string>();
    for (const r of STATIC_ROUTES) {
      const res = await page.goto(r);
      expect(res?.status(), r).toBe(200);
      const title = await page.title();
      expect(title.length, r).toBeGreaterThan(10);
      expect(titles.has(title), `duplicate title on ${r}: ${title}`).toBe(false);
      titles.add(title);
      await expect(page.locator('link[rel="canonical"]'), r).toHaveCount(1);
      await expect(page.locator('meta[name="description"]'), r).toHaveCount(1);
      await expect(page.locator('meta[property="og:title"]'), r).toHaveCount(1);
      await expect(page.locator("h1"), r).toHaveCount(1);
    }
    // Internal links on the homepage and footer all resolve.
    await page.goto("/");
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => [...new Set(as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!.split("#")[0]))]);
    for (const h of hrefs) expect((await request.get(h)).status(), h).toBe(200);
  });

  test("header navigation works", async ({ page }) => {
    test.skip(isMobile(page), "desktop navigation");
    test.setTimeout(90_000); // six full navigations
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    for (const [label, path] of [["Menu", "/menu"], ["Services", "/services"], ["Packages", "/packages"], ["Gallery", "/gallery"], ["About", "/about"]]) {
      await nav.getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(path);
      await expect(page.locator("h1")).toBeVisible();
    }
    await page.getByRole("button", { name: /business platform/i }).click();
    await page.locator("#platform-menu").getByRole("link", { name: /screen showcase/i }).click();
    await expect(page).toHaveURL("/platform-showcase");
  });

  test("mobile navigation opens, navigates and closes", async ({ page }) => {
    test.skip(!isMobile(page), "mobile only");
    await page.goto("/");
    await page.getByTestId("mobile-menu-button").click();
    const menu = page.getByTestId("mobile-menu");
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: "Packages" }).click();
    await expect(page).toHaveURL("/packages");
    await expect(menu).toBeHidden();
  });

  test("unknown routes show the branded 404", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: /this deg is empty/i })).toBeVisible();
    expect((await page.goto("/menu/not-a-dish"))?.status()).toBe(404);
  });
});

test.describe("menu", () => {
  test("search and category filters work and sync to the URL", async ({ page }) => {
    await page.goto("/menu");
    await page.getByTestId("menu-search").fill("karahi");
    await expect(page.getByTestId("menu-count")).toContainText("matching “karahi”");
    await expect(page).toHaveURL(/q=karahi/);
    await page.getByTestId("menu-search").fill("");
    await page.getByTestId("category-beverages").click();
    await expect(page).toHaveURL(/category=beverages/);
    await expect(page.getByTestId("dish-card").first()).toContainText("Beverages");
    await page.getByTestId("menu-search").fill("qqqq");
    await expect(page.getByTestId("menu-empty")).toBeVisible();
  });

  test("dish detail pages work, with related dishes and a WhatsApp inquiry", async ({ page }) => {
    await page.goto("/menu");
    await page.getByTestId("dish-card").filter({ hasText: "Beef Qorma" }).getByRole("link", { name: /details/i }).click();
    await expect(page).toHaveURL("/menu/beef-qorma");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Beef Qorma");
    await expect(page.getByRole("heading", { name: "Pairs well with" })).toBeVisible();
    const href = await page.getByTestId("dish-whatsapp").getAttribute("href");
    expect(href).toMatch(/^https:\/\/wa\.me\/923332202279\?text=/);
    expect(new URL(href!).searchParams.get("text")).toContain("Beef Qorma");
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ");
    expect(ld).toContain('"MenuItem"');
    expect(ld).toContain('"BreadcrumbList"');
  });
});

test.describe("services, packages, gallery", () => {
  test("service pages work", async ({ page }) => {
    await page.goto("/services");
    await page.waitForLoadState("networkidle");
    const link = page.getByRole("link", { name: "Wedding Catering" }).first();
    await link.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800); // let the reveal animation settle
    await link.click();
    await expect(page).toHaveURL("/services/wedding-catering");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Wedding Catering");
    expect(await page.getByTestId("service-whatsapp").getAttribute("href")).toContain("wa.me/923332202279");
  });

  test("package pages work and pricing is on quotation", async ({ page }) => {
    await page.goto("/packages");
    await expect(page.getByRole("table")).toContainText("On quotation");
    await page.getByTestId("package-card").filter({ hasText: "Family Dawat" }).getByRole("heading").click();
    await expect(page).toHaveURL("/packages/family-dawat");
    expect(new URL((await page.getByTestId("package-whatsapp").getAttribute("href"))!).searchParams.get("text")).toContain("Family Dawat");
  });

  test("gallery filters and lightbox", async ({ page }) => {
    await page.goto("/gallery");
    const all = await page.getByTestId("gallery-item").count();
    await page.getByTestId("gallery-filter-Event setups").click();
    await expect.poll(() => page.getByTestId("gallery-item").count()).toBeLessThan(all);
    await page.getByTestId("gallery-item").first().click();
    const box = page.getByTestId("lightbox");
    await expect(box).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(box).toContainText("2 /");
    await page.keyboard.press("Escape");
    await expect(box).toBeHidden();
  });
});

test.describe("business platform", () => {
  test("showcase renders mockups, switches screens/devices and opens fullscreen", async ({ page }) => {
    await page.goto("/platform-showcase");
    await expect(page.getByTestId("app-frame").first()).toBeVisible();
    await page.getByTestId("showcase-quotation").click();
    await expect(page.getByTestId("showcase-title")).toHaveText("Quotation builder");
    await expect(page.getByTestId("mock-grand-total").first()).toContainText("PKR");
    await page.getByTestId("device-mobile").click();
    await expect(page.getByTestId("device-mobile")).toHaveAttribute("aria-pressed", "true");
    await page.getByTestId("fullscreen-open").click();
    await expect(page.getByTestId("fullscreen-dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("fullscreen-dialog")).toBeHidden();
  });

  test("overview lists 22 modules and module pages render their mockup", async ({ page }) => {
    await page.goto("/business-platform");
    await expect(page.getByTestId("module-card")).toHaveCount(22);
    await page.goto("/business-platform/roles-permissions");
    await expect(page.getByTestId("mock-permission-matrix")).toBeVisible();
    await expect(page.getByText("Demonstration data").first()).toBeVisible();
  });

  test("workflow sections and analytics charts render", async ({ page }) => {
    await page.goto("/workflow");
    await expect(page.getByTestId("workflow-section")).toHaveCount(5);
    await expect(page.getByText("Cancelled").first()).toBeVisible();
    await page.goto("/reports-analytics");
    await expect(page.getByTestId("chart-card")).toHaveCount(6);
    await expect(page.locator(".recharts-surface").first()).toBeVisible();
  });
});

test.describe("contact & conversion", () => {
  test("contact form validates, then builds the correct WhatsApp URL", async ({ page, context }) => {
    await page.goto("/contact");
    await page.getByTestId("contact-submit").click();
    await expect(page.getByRole("alert").first()).toBeVisible();
    await expect(page.getByLabel(/your name/i)).toHaveAttribute("aria-invalid", "true");

    await page.getByLabel(/your name/i).fill("Test Customer");
    await page.getByLabel(/phone/i).fill("0300 1234567");
    await page.getByLabel(/event type/i).selectOption("Corporate & Office Events");
    await page.getByLabel(/event date/i).fill("2099-03-01");
    await page.getByLabel(/guests/i).fill("60");
    const popupPromise = context.waitForEvent("page").catch(() => null);
    await page.getByTestId("contact-submit").click();
    await expect(page.getByTestId("contact-status")).toContainText(/send/i);
    const href = await page.getByTestId("contact-fallback").getAttribute("href");
    const url = new URL(href!);
    expect(url.origin + url.pathname).toBe("https://wa.me/923332202279");
    const text = url.searchParams.get("text")!;
    expect(text).toContain("*Name:* Test Customer");
    expect(text).toContain("*Event:* Corporate & Office Events");
    expect(text).toContain("*Guests:* 60");
    const popup = await popupPromise;
    if (popup) await popup.close();
  });

  test("telephone, email and WhatsApp links are correct", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByTestId("contact-phone")).toHaveAttribute("href", "tel:+923332202279");
    await expect(page.getByTestId("contact-email")).toHaveAttribute("href", /^mailto:s\.m\.tariqimam8743@gmail\.com/);
    await expect(page.getByTestId("contact-whatsapp")).toHaveAttribute("href", /^https:\/\/wa\.me\/923332202279\?text=/);
  });

  test("floating WhatsApp button appears after scrolling", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("floating-whatsapp")).toHaveCount(0);
    await page.mouse.wheel(0, 1200);
    await expect(page.getByTestId("floating-whatsapp")).toBeVisible();
    await expect(page.getByTestId("floating-whatsapp")).toHaveAttribute("href", /wa\.me\/923332202279/);
  });
});

test.describe("theme, SEO, layout", () => {
  test("theme switches and persists across reloads without a flash", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await page.getByTestId("theme-toggle").click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.reload();
    // Applied by the inline script before hydration.
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.getByTestId("theme-toggle").click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
  });

  test("sitemap, robots and structured data", async ({ request, page }) => {
    const sm = await request.get("/sitemap.xml");
    expect(sm.status()).toBe(200);
    const xml = await sm.text();
    expect(xml).toContain("/menu/chicken-biryani");
    expect(xml).toContain("/services/wedding-catering");
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toMatch(/Sitemap: .*\/sitemap\.xml/);
    await page.goto("/");
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    const all = ld.join("\n");
    expect(all).toContain('"FoodEstablishment"');
    expect(all).toContain('"FAQPage"');
    expect(all).not.toMatch(/aggregateRating/);
  });

  test("no horizontal overflow on key pages", async ({ page }) => {
    for (const r of ["/", "/menu", "/contact", "/business-platform", "/platform-showcase", "/reports-analytics", "/architecture"]) {
      await page.goto(r);
      await page.waitForLoadState("networkidle");
      const scrollX = await page.evaluate(() => {
        window.scrollTo(10_000, window.scrollY);
        return window.scrollX;
      });
      expect(scrollX, r).toBe(0);
    }
  });
});
