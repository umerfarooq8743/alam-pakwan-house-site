export interface WorkflowStep {
  title: string;
  text: string;
}

export interface Workflow {
  slug: string;
  title: string;
  eyebrow: string;
  intro: string;
  steps: WorkflowStep[];
  /** An alternative end state shown off the main path (e.g. Cancelled). */
  branch?: WorkflowStep;
  layout: "line" | "pipeline" | "numbered";
}

export const WORKFLOWS: Workflow[] = [
  {
    slug: "customer",
    eyebrow: "Customer journey",
    title: "From first look to confirmed booking",
    intro: "How a customer moves from discovering Alam Pakwan House to a confirmed catering booking.",
    layout: "line",
    steps: [
      { title: "Discover", text: "Finds Alam Pakwan House through search, Instagram or a recommendation." },
      { title: "Explore the menu", text: "Browses dishes by category and searches for favourites." },
      { title: "Choose a service", text: "Picks the occasion: wedding, mehndi, birthday, dawat, office or religious gathering." },
      { title: "Send an inquiry", text: "Shares date, guests and location through the form, which opens WhatsApp." },
      { title: "Talk to the team", text: "The team calls or messages back to plan the menu and quantities." },
      { title: "Receive a quotation", text: "Gets an itemised quotation as a branded PDF." },
      { title: "Confirm the booking", text: "Confirms directly with the team once the details are agreed." },
    ],
  },
  {
    slug: "inquiry",
    eyebrow: "Inquiry pipeline",
    title: "Seven documented inquiry statuses",
    intro: "Every inquiry moves through a clear pipeline. Each change is written to its history.",
    layout: "pipeline",
    steps: [
      { title: "New", text: "Arrived from the website, phone, WhatsApp, chat or walk-in." },
      { title: "Contacted", text: "The team has spoken to the customer." },
      { title: "Quotation in progress", text: "Menu and quantities are being priced." },
      { title: "Quotation sent", text: "The customer has the quotation." },
      { title: "Confirmed", text: "The customer has agreed the details." },
      { title: "Completed", text: "The event has been catered." },
    ],
    branch: { title: "Cancelled", text: "Possible from any open status. Hidden from the calendar, kept in the history." },
  },
  {
    slug: "quotation",
    eyebrow: "Quotation workflow",
    title: "Nine steps to a shareable quotation",
    intro: "Quotations follow the platform’s documented calculation rules.",
    layout: "numbered",
    steps: [
      { title: "Select inquiry", text: "Open the quotation from the customer’s inquiry." },
      { title: "Choose menu items", text: "Pick dishes; unit and rate pre-fill from the menu." },
      { title: "Configure quantities", text: "Set the quantity for each line (kg, deg, piece…)." },
      { title: "Calculate subtotal", text: "Σ quantity × rate, rounded to whole rupees." },
      { title: "Apply discount", text: "Discount is capped at the subtotal." },
      { title: "Apply tax", text: "Tax rate applied after the discount." },
      { title: "Review total", text: "Subtotal − discount + tax = grand total." },
      { title: "Generate PDF", text: "A branded PDF built from the saved quotation." },
      { title: "Share", text: "Download it or send it on WhatsApp." },
    ],
  },
  {
    slug: "invoice",
    eyebrow: "Invoice workflow",
    title: "Billing and collection",
    intro: "Invoices and payments are recomputed on every change, so balances are always right.",
    layout: "numbered",
    steps: [
      { title: "Create invoice", text: "From the inquiry’s quotation, or from scratch." },
      { title: "Add line items", text: "Dishes, quantities and rates (copied, so the record stays stable)." },
      { title: "Calculate totals", text: "Subtotal, discount, tax and total." },
      { title: "Record payment", text: "Amount, method, date and reference; never more than the balance." },
      { title: "Recalculate balance", text: "Amount paid and balance update immediately." },
      { title: "Update status", text: "Unpaid → Partially paid → Paid (or Void)." },
    ],
  },
  {
    slug: "chat",
    eyebrow: "Chat workflow",
    title: "From a chat bubble to a tracked lead",
    intro: "Live chat turns website visitors into inquiries the team can follow up.",
    layout: "line",
    steps: [
      { title: "Visitor starts a chat", text: "From the “We Are Here!” bubble on any page." },
      { title: "Visitor sends a message", text: "Asks about a date, a dish or a quotation." },
      { title: "Staff reply", text: "From the inbox, with one-tap quick replies." },
      { title: "Log as inquiry", text: "The conversation becomes an inquiry, pre-filled." },
    ],
  },
];

export const workflowBySlug = (slug: string) => WORKFLOWS.find((w) => w.slug === slug);
