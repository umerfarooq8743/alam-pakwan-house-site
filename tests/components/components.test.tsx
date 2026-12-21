import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Header } from "@/components/layout/Header";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { DishCard, PackageCard } from "@/components/catering/cards";
import { GalleryGrid } from "@/components/catering/GalleryGrid";
import { MenuExplorer } from "@/components/catering/MenuExplorer";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { MOCKUPS } from "@/components/mockups/registry";
import { DashboardScreen, InquiriesScreen } from "@/components/mockups/screens-ops";
import { QuotationScreen, PaymentsScreen } from "@/components/mockups/screens-money";
import { PermissionsScreen } from "@/components/mockups/screens-admin";
import { DISHES } from "@/data/dishes";
import { FAQS } from "@/data/faqs";
import { GALLERY } from "@/data/gallery";
import { PACKAGES } from "@/data/packages";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { MOCKUP_KEYS } from "../unit/mockup-keys";

const nav = (globalThis as unknown as { __nav: { pathname: string; params: URLSearchParams } }).__nav;

beforeEach(() => {
  nav.pathname = "/";
  nav.params = new URLSearchParams();
  document.documentElement.className = "";
  localStorage.clear();
});

describe("Header & navigation", () => {
  it("renders main links, platform menu, theme toggle and the showcase CTA", async () => {
    render(<Header />);
    const main = screen.getByRole("navigation", { name: "Main" });
    for (const label of ["Menu", "Services", "Packages", "Gallery", "About"]) expect(within(main).getByRole("link", { name: label })).toBeInTheDocument();
    const cta = screen.getByRole("link", { name: /get a site like this/i });
    expect(cta).toHaveAttribute("href", "https://dev-umerfarooq.vercel.app/#contact");
    expect(cta).toHaveAttribute("target", "_blank");
    const btn = screen.getByRole("button", { name: /business platform/i });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: /screen showcase/i })).toHaveAttribute("href", "/platform-showcase");
  });

  it("marks the current page", () => {
    nav.pathname = "/menu/chicken-biryani";
    render(<Header />);
    expect(within(screen.getByRole("navigation", { name: "Main" })).getByRole("link", { name: "Menu" })).toHaveAttribute("aria-current", "page");
  });
});

describe("Mobile menu", () => {
  it("opens a dialog with all links and contact actions", async () => {
    render(<MobileMenu />);
    await userEvent.click(screen.getByRole("button", { name: /open menu/i }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(within(dialog).getByRole("link", { name: /whatsapp us/i }).getAttribute("href")).toMatch(/^https:\/\/wa\.me\/923332202279/);
    expect(within(dialog).getByRole("link", { name: /call/i })).toHaveAttribute("href", "tel:+923332202279");
    await userEvent.click(within(dialog).getByRole("button", { name: /close menu/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("Theme toggle", () => {
  it("switches theme, updates <html> and persists the choice", async () => {
    render(<ThemeToggle />);
    const btn = screen.getByRole("button", { name: /switch to dark theme/i });
    await userEvent.click(btn);
    expect(document.documentElement).toHaveClass("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(await screen.findByRole("button", { name: /switch to light theme/i })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /switch to light theme/i }));
    expect(document.documentElement).not.toHaveClass("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });
});

describe("Cards", () => {
  it("DishCard shows name, category, units, no invented price, details link and WhatsApp", () => {
    const dish = DISHES.find((d) => d.slug === "chicken-biryani")!;
    render(<DishCard dish={dish} />);
    expect(screen.getByRole("heading", { name: "Chicken Biryani" })).toBeInTheDocument();
    expect(screen.getByText("Biryani & Rice")).toBeInTheDocument();
    expect(screen.getByText("Price on quotation")).toBeInTheDocument();
    expect(screen.getByText(/per kg · per deg · per half deg/)).toBeInTheDocument();
    expect(screen.queryByText(/PKR/)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /details/i })).toHaveAttribute("href", "/menu/chicken-biryani");
    const wa = screen.getByRole("link", { name: /ask about chicken biryani on whatsapp/i });
    expect(decodeURIComponent(wa.getAttribute("href")!)).toContain("Chicken Biryani");
    expect(screen.getByRole("img")).toHaveAttribute("alt", "Chicken Biryani (representative photo)");
  });

  it("PackageCard lists dishes, occasions and quotation pricing", () => {
    render(<PackageCard pkg={PACKAGES[0]} />);
    expect(screen.getByRole("heading", { name: "Shaadi Dawat" })).toBeInTheDocument();
    expect(screen.getByText("Beef Qorma")).toBeInTheDocument();
    expect(screen.getByText("On quotation")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /ask about the shaadi dawat package/i }).getAttribute("href")).toContain("wa.me/923332202279");
  });
});

describe("Menu explorer", () => {
  it("filters by search and category, and shows an empty state", async () => {
    render(<MenuExplorer />);
    expect(screen.getByTestId("menu-count")).toHaveTextContent(`${DISHES.length} dishes`);
    await userEvent.type(screen.getByTestId("menu-search"), "biryani");
    expect(await screen.findByTestId("menu-count")).toHaveTextContent(/7 dishes matching “biryani”/);
    await userEvent.clear(screen.getByTestId("menu-search"));
    await userEvent.click(screen.getByTestId("category-desserts"));
    expect(screen.getByTestId("category-desserts")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("menu-count")).toHaveTextContent("6 dishes");
    await userEvent.type(screen.getByTestId("menu-search"), "zzzz");
    expect(await screen.findByTestId("menu-empty")).toBeInTheDocument();
  });

  it("reads the initial category from the URL", () => {
    nav.params = new URLSearchParams("category=beverages");
    render(<MenuExplorer />);
    expect(screen.getByTestId("category-beverages")).toHaveAttribute("aria-pressed", "true");
  });
});

describe("Gallery", () => {
  it("filters by category and opens an accessible lightbox with keyboard navigation", async () => {
    render(<GalleryGrid items={GALLERY} />);
    expect(screen.getAllByTestId("gallery-item")).toHaveLength(GALLERY.length);
    await userEvent.click(screen.getByTestId("gallery-filter-Event setups"));
    const setups = GALLERY.filter((g) => g.category === "Event setups").length;
    await waitFor(() => expect(screen.getAllByTestId("gallery-item")).toHaveLength(setups), { timeout: 3000 });
    await userEvent.click(screen.getAllByTestId("gallery-item")[0]);
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText(`1 / ${setups}`, { exact: false })).toBeInTheDocument();
    fireEvent.keyDown(dialog, { key: "ArrowRight" });
    expect(await within(dialog).findByText(`2 / ${setups}`, { exact: false })).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", { name: /close photo/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("FAQ accordion", () => {
  it("expands one answer at a time", async () => {
    render(<FaqAccordion faqs={FAQS.slice(0, 3)} />);
    const [q1, q2] = screen.getAllByRole("button");
    expect(q1).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(q1);
    expect(q1).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(FAQS[0].answer)).toBeVisible();
    await userEvent.click(q2);
    expect(q1).toHaveAttribute("aria-expanded", "false");
    expect(q2).toHaveAttribute("aria-expanded", "true");
  });
});

describe("Contact form", () => {
  it("validates required fields with accessible errors", async () => {
    render(<ContactForm />);
    await userEvent.click(screen.getByTestId("contact-submit"));
    const alerts = await screen.findAllByRole("alert");
    expect(alerts.length).toBeGreaterThanOrEqual(4);
    expect(screen.getByLabelText(/your name/i)).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText(/your name/i)).toHaveFocus();
  });

  it("opens WhatsApp with the formatted inquiry and shows an honest status", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue({ opener: {} } as unknown as Window);
    nav.params = new URLSearchParams("package=shaadi-dawat");
    render(<ContactForm />);
    await userEvent.type(screen.getByLabelText(/your name/i), "Ayesha");
    await userEvent.type(screen.getByLabelText(/phone/i), "0300 1234567");
    await userEvent.selectOptions(screen.getByLabelText(/event type/i), "Wedding Catering");
    fireEvent.change(screen.getByLabelText(/event date/i), { target: { value: "2099-01-15" } });
    await userEvent.type(screen.getByLabelText(/guests/i), "300");
    await userEvent.click(screen.getByTestId("contact-submit"));
    expect(open).toHaveBeenCalledTimes(1);
    const url = open.mock.calls[0][0] as string;
    expect(url.startsWith("https://wa.me/923332202279?text=")).toBe(true);
    const text = new URL(url).searchParams.get("text")!;
    expect(text).toContain("*Name:* Ayesha");
    expect(text).toContain("*Guests:* 300");
    expect(text).toContain("*Interested in:* Shaadi Dawat package");
    const status = await screen.findByTestId("contact-status");
    expect(status).toHaveTextContent(/press send in whatsapp/i);
    expect(status).not.toHaveTextContent(/received/i);
    expect(screen.getByTestId("contact-fallback")).toHaveAttribute("href", url);
    open.mockRestore();
  });

  it("shows a fallback link when the popup is blocked", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<ContactForm />);
    await userEvent.type(screen.getByLabelText(/your name/i), "Bilal");
    await userEvent.type(screen.getByLabelText(/phone/i), "03211234567");
    await userEvent.selectOptions(screen.getByLabelText(/event type/i), "Other");
    fireEvent.change(screen.getByLabelText(/event date/i), { target: { value: "2099-02-01" } });
    await userEvent.click(screen.getByTestId("contact-submit"));
    expect(await screen.findByTestId("contact-status")).toHaveTextContent(/your message is ready/i);
    expect(screen.getByTestId("contact-fallback").getAttribute("href")).toMatch(/^https:\/\/wa\.me\//);
    open.mockRestore();
  });
});

describe("Platform mockups", () => {
  it("registry covers every mockup key", () => {
    expect(Object.keys(MOCKUPS).sort()).toEqual([...MOCKUP_KEYS].sort());
  });

  it("every non-chart mockup renders and is labelled as a demo", () => {
    for (const key of MOCKUP_KEYS.filter((k) => k !== "analytics")) {
      const C = MOCKUPS[key];
      const { unmount } = render(<C />);
      expect(screen.getByTestId("app-frame")).toBeInTheDocument();
      expect(screen.getAllByText(/demo/i).length).toBeGreaterThan(0);
      unmount();
    }
  });

  it("dashboard shows KPIs, pipeline and panels", () => {
    render(<DashboardScreen />);
    for (const t of ["New inquiries", "Open inquiries", "To collect", "Inquiry pipeline", "Upcoming events", "Follow-ups due", "Recent activity"]) expect(screen.getAllByText(t).length).toBeGreaterThan(0);
  });

  it("inquiry list filters by status tab and search", async () => {
    render(<InquiriesScreen />);
    await userEvent.click(screen.getByRole("tab", { name: /^Confirmed/ }));
    expect(screen.getByTestId("mock-inquiry-count")).toHaveTextContent("of 2");
    await userEvent.click(screen.getByRole("tab", { name: /^All/ }));
    await userEvent.type(screen.getByTestId("mock-inquiry-search"), "walima");
    expect(screen.getByTestId("mock-inquiry-count")).toHaveTextContent("of 1");
  });

  it("inquiry list page size switches between 10/25/50/75 and resets to page 1", async () => {
    render(<InquiriesScreen />);
    expect(screen.getByRole("group", { name: "Page size" })).toHaveTextContent("Page size");
    expect(screen.getByTestId("mock-inquiry-count")).toHaveTextContent("Showing 1–10 of 12 inquiries");
    await userEvent.click(screen.getByRole("button", { name: "Page 2" }));
    expect(screen.getByTestId("mock-inquiry-count")).toHaveTextContent("Showing 11–12 of 12");
    await userEvent.click(screen.getByTestId("page-size-25"));
    expect(screen.getByTestId("page-size-25")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByTestId("mock-inquiry-count")).toHaveTextContent("Showing 1–12 of 12");
    expect(screen.queryByRole("button", { name: "Page 2" })).not.toBeInTheDocument();
  });

  it("quotation builder recalculates totals using the platform rules", async () => {
    render(<QuotationScreen />);
    expect(screen.getByTestId("mock-subtotal")).toHaveTextContent("PKR 99,200");
    expect(screen.getByTestId("mock-grand-total")).toHaveTextContent("PKR 96,700");
    await userEvent.click(screen.getByRole("button", { name: /increase chicken biryani/i }));
    expect(screen.getByTestId("mock-subtotal")).toHaveTextContent("PKR 121,200");
    expect(screen.getByTestId("mock-grand-total")).toHaveTextContent("PKR 118,700");
  });

  it("payments block overpayment and update the balance", async () => {
    render(<PaymentsScreen />);
    const before = screen.getByTestId("mock-balance").textContent;
    await userEvent.click(screen.getByRole("button", { name: /record/i }));
    expect(screen.getByTestId("mock-balance").textContent).not.toBe(before);
    const amount = screen.getByLabelText(/amount/i);
    await userEvent.clear(amount);
    await userEvent.type(amount, "99999999");
    await userEvent.click(screen.getByRole("button", { name: /record/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/can’t exceed the balance/);
  });

  it("permission matrix includes the five built-in roles", () => {
    render(<PermissionsScreen />);
    const table = screen.getByTestId("mock-permission-matrix");
    for (const r of ["Owner", "Manager", "Sales", "Content editor", "Viewer"]) expect(within(table).getByRole("columnheader", { name: new RegExp(`^${r}`) })).toBeInTheDocument();
  });
});
