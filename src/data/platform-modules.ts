/**
 * The 22 modules of the original Alam Pakwan House admin platform, described
 * from its README, DOCUMENTATION.md, shared/permissions.ts and admin pages.
 * Nothing here claims usage figures or outcomes, only documented capabilities.
 */
export type ModuleGroup = "Operations" | "Sales & money" | "Website content" | "Team & control";

export type MockupKey =
  | "dashboard"
  | "inquiries"
  | "inquiry-detail"
  | "follow-ups"
  | "quotation"
  | "quotation-pdf"
  | "invoices"
  | "payments"
  | "calendar"
  | "chat"
  | "menu"
  | "categories"
  | "packages"
  | "services"
  | "gallery"
  | "testimonials"
  | "faqs"
  | "team"
  | "permissions"
  | "settings"
  | "activity"
  | "backup"
  | "analytics";

export type IconKey =
  | "layout-dashboard"
  | "inbox"
  | "file-search"
  | "bell-ring"
  | "file-text"
  | "file-down"
  | "receipt"
  | "wallet"
  | "calendar-days"
  | "messages-square"
  | "utensils"
  | "layers"
  | "package"
  | "party-popper"
  | "images"
  | "quote"
  | "circle-help"
  | "users"
  | "shield-check"
  | "settings"
  | "history"
  | "database-backup";

export interface PlatformModule {
  slug: string;
  number: number;
  title: string;
  group: ModuleGroup;
  icon: IconKey;
  summary: string;
  problem: string;
  howItWorks: string[];
  capabilities: string[];
  benefit: string;
  mockup: MockupKey;
  /** Slug of a workflow in workflows.ts */
  workflow?: string;
  permission?: string;
}

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    slug: "dashboard",
    number: 1,
    title: "Dashboard",
    group: "Operations",
    icon: "layout-dashboard",
    summary: "One screen with the day’s work: new inquiries, money to collect, upcoming events and follow-ups.",
    problem: "Without a single view, the owner has to piece together the week from phone logs, chats and paper notes.",
    howItWorks: [
      "KPI tiles with trends sit at the top, filtered by a date range.",
      "An inquiries-per-week chart and a pipeline show where every lead stands.",
      "A money panel shows billed, collected, outstanding and overdue amounts, with a to-collect list.",
      "Upcoming events and due follow-ups are listed underneath.",
    ],
    capabilities: ["KPI tiles with trends", "Weekly inquiry chart", "Inquiry pipeline", "Billed / collected / outstanding / overdue", "To-collect list", "Upcoming events and follow-ups", "Each panel shown only to roles allowed to see it"],
    benefit: "The team starts each day knowing exactly what needs attention.",
    mockup: "dashboard",
    workflow: "inquiry",
  },
  {
    slug: "inquiries",
    number: 2,
    title: "Inquiries",
    group: "Operations",
    icon: "inbox",
    summary: "Every catering request, from the website, phone, WhatsApp, chat or a walk-in, in one searchable list.",
    problem: "Requests arrive on several channels and are easy to lose or answer twice.",
    howItWorks: [
      "Website inquiries get an APH-YYYY-NNNN reference automatically.",
      "Phone, WhatsApp and walk-in orders are added through “+ New → Phone order”.",
      "Status tabs with counts split the list: New, Contacted, Quotation in progress, Quotation sent, Confirmed, Completed, Cancelled.",
      "Search, filters and CSV export (with a formula-injection guard) for those allowed to export.",
    ],
    capabilities: ["Status tabs with counts", "Search and filters", "Manual entry for phone / WhatsApp / walk-in", "Source tracking", "Assignment to a team member", "CSV export (permission-controlled)"],
    benefit: "No inquiry slips through the cracks, whichever channel it came from.",
    mockup: "inquiries",
    workflow: "inquiry",
    permission: "inquiries.view",
  },
  {
    slug: "inquiry-details",
    number: 3,
    title: "Inquiry Details",
    group: "Operations",
    icon: "file-search",
    summary: "The full customer record: contact, event, assignment, notes, follow-up and a complete history.",
    problem: "Details discussed on a call are forgotten, and nobody knows who promised what.",
    howItWorks: [
      "Customer and event details sit side by side with the current status.",
      "Assign the inquiry, set a follow-up date and add notes; each change writes a history entry.",
      "The related quotation and invoices are linked from the same page.",
      "Inquiries are never deleted through the API, so the trail is kept.",
    ],
    capabilities: ["Customer and event information", "Assigned team member", "Notes and follow-up date", "Status timeline and full history", "Linked quotation and invoices"],
    benefit: "Anyone on the team can pick up a customer conversation with full context.",
    mockup: "inquiry-detail",
    workflow: "inquiry",
    permission: "inquiries.edit",
  },
  {
    slug: "customer-follow-ups",
    number: 4,
    title: "Customer Follow-ups",
    group: "Operations",
    icon: "bell-ring",
    summary: "Follow-up dates on each inquiry, surfaced on the dashboard and in notifications.",
    problem: "Customers who were promised a call back are forgotten when the kitchen gets busy.",
    howItWorks: [
      "Set a follow-up date on any inquiry.",
      "Due and overdue follow-ups appear on the dashboard and in the top-bar notifications.",
      "Updating the inquiry records what happened in its history.",
    ],
    capabilities: ["Follow-up date per inquiry", "Due / overdue reminders", "Notifications in the top bar", "History of every contact"],
    benefit: "Every promised call back actually happens.",
    mockup: "follow-ups",
    workflow: "inquiry",
  },
  {
    slug: "quotations",
    number: 5,
    title: "Quotations",
    group: "Sales & money",
    icon: "file-text",
    summary: "Build a quotation from the menu: dish, quantity, unit and rate, with discount and tax calculated for you.",
    problem: "Hand-written quotes are slow, inconsistent and easy to miscalculate.",
    howItWorks: [
      "Open the quotation from an inquiry and pick dishes; the unit and rate pre-fill from the menu.",
      "Line total = quantity × rate. Subtotal is rounded to whole rupees.",
      "Discount is capped at the subtotal; tax is applied after the discount.",
      "Line items are copied into the inquiry, so later menu price changes never alter an old quotation.",
    ],
    capabilities: ["Menu dish picker", "Units per kg, deg, piece, dozen, person and more", "Discount, tax, terms and validity", "Server-side totals", "Copied line items for a stable record"],
    benefit: "Fast, consistent, correct quotations every time.",
    mockup: "quotation",
    workflow: "quotation",
    permission: "inquiries.edit",
  },
  {
    slug: "quotation-pdf",
    number: 6,
    title: "Quotation PDF",
    group: "Sales & money",
    icon: "file-down",
    summary: "A branded PDF of the quotation, ready to download or share on WhatsApp.",
    problem: "Screenshots and typed messages look unprofessional and get lost in chats.",
    howItWorks: [
      "The PDF is built in the browser from the saved quotation.",
      "The header, tagline, footer note, terms, payment details and signature come from Settings.",
      "Download it, or share it straight to the customer on WhatsApp.",
    ],
    capabilities: ["Logo and brand header", "Line items and totals", "Terms, validity and payment details", "Download or share on WhatsApp"],
    benefit: "Customers receive a document that looks as good as the food.",
    mockup: "quotation-pdf",
    workflow: "quotation",
  },
  {
    slug: "invoices",
    number: 7,
    title: "Invoices",
    group: "Sales & money",
    icon: "receipt",
    summary: "Sales invoices created from a quotation or from scratch, with totals and status always recomputed.",
    problem: "Tracking who owes what across paper bills is error-prone.",
    howItWorks: [
      "Create an invoice pre-filled from the inquiry’s quotation, or start from scratch.",
      "Numbers follow INV-YYYY-NNNN from an atomic counter.",
      "Subtotal, tax, total, amount paid, balance and status are recomputed on the server.",
      "Owners can void an invoice; it is locked and kept for the record.",
    ],
    capabilities: ["From quotation or scratch", "Automatic numbering", "Statuses: Unpaid, Partially paid, Paid, Void", "Branded PDF", "CSV export of invoices and payments", "Protection against simultaneous edits"],
    benefit: "Every rupee billed is accounted for, with a clean audit trail.",
    mockup: "invoices",
    workflow: "invoice",
    permission: "invoices.view",
  },
  {
    slug: "payments",
    number: 8,
    title: "Payments",
    group: "Sales & money",
    icon: "wallet",
    summary: "Record full or part payments against an invoice; balance and status update immediately.",
    problem: "Advance and balance payments are recorded in different places and outstanding amounts are unclear.",
    howItWorks: [
      "Record amount, method (cash, bank transfer, JazzCash, EasyPaisa, card, cheque, other), date and reference.",
      "A payment can never exceed the balance, and a voided invoice can’t be paid.",
      "Simultaneous payments can’t overpay: saves are versioned and retried.",
      "Removing a payment needs a separate permission and is logged.",
    ],
    capabilities: ["Part payments", "Seven payment methods", "Remaining balance", "Payment history per invoice", "Overpayment protection"],
    benefit: "Clear visibility of what has been collected and what is still due.",
    mockup: "payments",
    workflow: "invoice",
    permission: "invoices.payments",
  },
  {
    slug: "events-calendar",
    number: 9,
    title: "Events Calendar",
    group: "Operations",
    icon: "calendar-days",
    summary: "Every booked and prospective event on a monthly calendar, by event date.",
    problem: "Double-booking the kitchen or forgetting a date is costly.",
    howItWorks: [
      "Inquiries appear on their event date, coloured by status.",
      "Cancelled inquiries are hidden.",
      "Open an event to jump to its inquiry.",
    ],
    capabilities: ["Monthly view", "Status colours", "Customer and event type on each day", "Upcoming events list"],
    benefit: "The team can see capacity at a glance before accepting a booking.",
    mockup: "calendar",
    permission: "inquiries.view",
  },
  {
    slug: "live-chat",
    number: 10,
    title: "Live Chat",
    group: "Operations",
    icon: "messages-square",
    summary: "A “We Are Here!” chat bubble on the website with a staff inbox and quick replies.",
    problem: "Visitors with a quick question leave if nobody answers.",
    howItWorks: [
      "A visitor starts a chat from any page.",
      "Staff reply from the inbox, using quick replies set in Settings.",
      "Any conversation can be turned into an inquiry with one click (“Log as inquiry”).",
      "Optional: use tawk.to instead of the built-in chat.",
    ],
    capabilities: ["Conversation list", "Customer details", "Quick replies", "Open / closed status", "Log as inquiry"],
    benefit: "Website visitors become tracked leads instead of lost conversations.",
    mockup: "chat",
    workflow: "chat",
    permission: "chat.view",
  },
  {
    slug: "menu-management",
    number: 11,
    title: "Menu Management",
    group: "Website content",
    icon: "utensils",
    summary: "Dishes with photos, several selling units and optional prices, published to the website instantly.",
    problem: "Menus change often and the website falls out of date.",
    howItWorks: [
      "Each dish can be sold in several units at once (e.g. biryani per kg and per deg).",
      "Prices stay hidden unless enabled globally and on the dish.",
      "Publish, feature or mark unavailable with a toggle.",
      "Photos are re-encoded to WebP and stripped of metadata on upload.",
    ],
    capabilities: ["15 selling units", "Optional per-dish prices", "Publish / feature / availability toggles", "Image upload with optimisation", "“Needs review” flag for unconfirmed dishes"],
    benefit: "The website menu always matches what the kitchen offers.",
    mockup: "menu",
    permission: "menu.edit",
  },
  {
    slug: "categories",
    number: 12,
    title: "Categories",
    group: "Website content",
    icon: "layers",
    summary: "Organise the menu into categories like Biryani & Rice, BBQ & Kababs and Desserts.",
    problem: "A long, flat menu is hard for customers to browse.",
    howItWorks: ["Create, rename and reorder categories.", "A category that still has dishes can’t be deleted.", "Inactive categories are hidden from the website."],
    capabilities: ["Reorder", "Descriptions", "Active / inactive", "Delete protection"],
    benefit: "Customers find dishes quickly; the menu stays tidy.",
    mockup: "categories",
    permission: "menu.edit",
  },
  {
    slug: "packages",
    number: 13,
    title: "Packages",
    group: "Website content",
    icon: "package",
    summary: "Ready-made menus (like Shaadi Dawat or Office Lunch) built from published dishes.",
    problem: "Customers need a starting point, not a blank page.",
    howItWorks: [
      "Pick included dishes and the event types the package suits.",
      "Add inclusions and optional add-ons.",
      "Price per person, per event, or on quotation.",
      "A dish used by a published package can’t be deleted.",
    ],
    capabilities: ["Included dishes", "Event types", "Inclusions and add-ons", "Price basis", "Guest range", "Publish / feature"],
    benefit: "Faster decisions for customers and consistent menus for the kitchen.",
    mockup: "packages",
    permission: "content.edit",
  },
  {
    slug: "services",
    number: 14,
    title: "Services",
    group: "Website content",
    icon: "party-popper",
    summary: "One page per event type: weddings, mehndi, birthdays, dawats, corporate and religious gatherings.",
    problem: "Different occasions need different messages and menus.",
    howItWorks: ["Write a description, highlights and SEO title for each service.", "Attach a photo.", "Link packages to the services they suit."],
    capabilities: ["Rich descriptions", "Highlights", "SEO title", "Photo", "Ordering and publishing"],
    benefit: "Each type of customer lands on a page written for their occasion.",
    mockup: "services",
    permission: "content.edit",
  },
  {
    slug: "gallery-management",
    number: 15,
    title: "Gallery Management",
    group: "Website content",
    icon: "images",
    summary: "Upload, caption, categorise and order the photos shown on the website.",
    problem: "Photos sit on phones instead of building trust on the website.",
    howItWorks: ["Upload photos (re-encoded to WebP, metadata stripped).", "Group them into Food, Event setups, Behind the scenes and Packaging & delivery.", "Stock photos carry a “replace with your own” badge."],
    capabilities: ["Categories", "Captions", "Reorder", "Stock-photo flag", "Publish toggle"],
    benefit: "A gallery that grows with the business.",
    mockup: "gallery",
    permission: "content.edit",
  },
  {
    slug: "testimonials",
    number: 16,
    title: "Testimonials",
    group: "Website content",
    icon: "quote",
    summary: "Add genuine customer reviews (with permission) and choose which to publish.",
    problem: "Kind words from customers are lost in chat history.",
    howItWorks: ["Add the customer’s words, name and event.", "Publish when you have permission.", "The homepage section hides itself when there are none."],
    capabilities: ["Publish toggle", "Optional rating", "Event type", "Ordering"],
    benefit: "Social proof that is real and verifiable.",
    mockup: "testimonials",
    permission: "content.edit",
  },
  {
    slug: "faqs",
    number: 17,
    title: "FAQs",
    group: "Website content",
    icon: "circle-help",
    summary: "Answer the common questions once, on the website, instead of on every call.",
    problem: "The same questions take up the team’s time every day.",
    howItWorks: ["Write question and answer pairs.", "Reorder and publish.", "Published FAQs feed the website and its FAQ structured data."],
    capabilities: ["Reorder", "Publish toggle", "Search-friendly structured data"],
    benefit: "Fewer repetitive calls; better-informed customers.",
    mockup: "faqs",
    permission: "content.edit",
  },
  {
    slug: "team-management",
    number: 18,
    title: "Team Management",
    group: "Team & control",
    icon: "users",
    summary: "Add team members, give each one a role, reset passwords and deactivate accounts.",
    problem: "Sharing one password means no accountability and no way to remove access.",
    howItWorks: ["There is no public sign-up: the owner adds each member.", "Deactivation and role changes apply on the member’s next click.", "Every member has a “My account” page."],
    capabilities: ["Individual accounts", "Role per member", "Deactivate / reactivate", "Password reset by the owner", "Last sign-in"],
    benefit: "Each person has exactly the access they need, and no more.",
    mockup: "team",
    permission: "team.manage",
  },
  {
    slug: "roles-permissions",
    number: 19,
    title: "Roles & Permissions",
    group: "Team & control",
    icon: "shield-check",
    summary: "Five built-in roles plus custom roles, built from a catalogue of permissions and enforced on the server.",
    problem: "A sales assistant shouldn’t see revenue, and a content editor shouldn’t see customer data.",
    howItWorks: [
      "Built-in roles: Owner, Manager, Sales, Content editor, Viewer.",
      "Owners create custom roles with any mix of permissions.",
      "Nobody can grant more access than they have; there is always at least one owner.",
      "The interface hides what a role can’t do; the server enforces it.",
    ],
    capabilities: ["5 built-in roles", "Custom roles", "Permission matrix", "Escalation protection", "Server-side enforcement"],
    benefit: "Sensitive data stays with the people who need it.",
    mockup: "permissions",
    permission: "team.manage",
  },
  {
    slug: "business-settings",
    number: 20,
    title: "Business Settings",
    group: "Team & control",
    icon: "settings",
    summary: "Business details, homepage, announcement bar, PDFs, chat, SEO and price visibility, all in one place.",
    problem: "Small changes to the website shouldn’t need a developer.",
    howItWorks: [
      "Business details: name, phone, WhatsApp, email, address, hours and social links.",
      "Homepage: hero text and image, and which sections show in what order.",
      "A scheduled announcement bar with start and end dates.",
      "PDF header, footer, terms, payment details, tax and invoice prefix; chat greeting and quick replies; SEO; show or hide prices.",
    ],
    capabilities: ["Business details", "Homepage sections", "Announcement bar", "PDF configuration", "Chat configuration", "SEO", "Price visibility"],
    benefit: "The owner controls the website and documents without technical help.",
    mockup: "settings",
    permission: "settings.edit",
  },
  {
    slug: "activity-logs",
    number: 21,
    title: "Activity Logs",
    group: "Team & control",
    icon: "history",
    summary: "Who changed what and when: team, roles, settings, backups, voids, payment removals and deletions.",
    problem: "When something changes unexpectedly, nobody knows who did it.",
    howItWorks: ["Sensitive actions write an audit entry with user, module, time and before/after values.", "Entries are kept for two years.", "No secrets are ever stored in the log."],
    capabilities: ["Search and filters", "User, module, date and time", "Previous and new values", "Two-year retention"],
    benefit: "Accountability and peace of mind for the owner.",
    mockup: "activity",
    permission: "audit.view",
  },
  {
    slug: "backup",
    number: 22,
    title: "Backup",
    group: "Team & control",
    icon: "database-backup",
    summary: "Download a JSON export of the business data, for safekeeping and inspection.",
    problem: "Business records should never depend on a single place.",
    howItWorks: [
      "Owners download a full export from Settings → Data & backup.",
      "It excludes passwords, sessions and chat tokens.",
      "Every download is written to the activity log.",
      "There is deliberately no restore button; full recovery uses database tools.",
    ],
    capabilities: ["One-click JSON export", "Secrets excluded", "Logged downloads", "Owner-only permission"],
    benefit: "The business always has its own copy of its records.",
    mockup: "backup",
    permission: "backup.download",
  },
];

export const MODULE_GROUPS: ModuleGroup[] = ["Operations", "Sales & money", "Website content", "Team & control"];
export const moduleBySlug = (slug: string) => PLATFORM_MODULES.find((m) => m.slug === slug);
