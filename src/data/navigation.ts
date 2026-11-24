export interface NavLink {
  href: string;
  label: string;
  description?: string;
}

export const MAIN_NAV: NavLink[] = [
  { href: "/menu", label: "Menu" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
];

export const PLATFORM_NAV: NavLink[] = [
  { href: "/business-platform", label: "Platform overview", description: "The 22 modules behind the business" },
  { href: "/platform-showcase", label: "Screen showcase", description: "High-fidelity interface demonstrations" },
  { href: "/workflow", label: "Workflows", description: "From inquiry to confirmed booking" },
  { href: "/reports-analytics", label: "Reports & analytics", description: "Interactive demo charts" },
  { href: "/architecture", label: "Architecture", description: "How the platform and this site are built" },
  { href: "/case-studies", label: "Case studies", description: "Illustrative end-to-end scenarios" },
];

export const FOOTER_NAV: { title: string; links: NavLink[] }[] = [
  {
    title: "Catering",
    links: [
      { href: "/menu", label: "Menu" },
      { href: "/services", label: "Event services" },
      { href: "/packages", label: "Packages" },
      { href: "/gallery", label: "Gallery" },
      { href: "/contact", label: "Request a quote" },
    ],
  },
  {
    title: "Business platform",
    links: PLATFORM_NAV.map(({ href, label }) => ({ href, label })),
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/faq", label: "FAQs" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Inquiry terms" },
    ],
  },
];
