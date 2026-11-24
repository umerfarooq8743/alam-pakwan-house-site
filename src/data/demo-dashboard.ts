/**
 * DEMONSTRATION DATA for the dashboard, calendar, chat, team and activity
 * screens. Fictional. Not real business performance.
 */
import { BUILT_IN_ROLES } from "./permissions";
import { COMPUTED_INVOICES } from "./demo-invoices";
import { DEMO_INQUIRIES, DEMO_TODAY, countByStatus } from "./demo-inquiries";

export const DEMO_KPIS = (() => {
  const open = DEMO_INQUIRIES.filter((i) => ["new", "contacted", "quotation_in_progress", "quotation_sent"].includes(i.status)).length;
  const live = COMPUTED_INVOICES.filter((i) => i.status !== "void");
  const billed = live.reduce((s, i) => s + i.total, 0);
  const collected = live.reduce((s, i) => s + i.amountPaid, 0);
  const outstanding = live.reduce((s, i) => s + i.balance, 0);
  const overdue = live.filter((i) => i.balance > 0 && i.dueDate < DEMO_TODAY).reduce((s, i) => s + i.balance, 0);
  const counts = countByStatus();
  return {
    newInquiries: counts.new,
    openInquiries: open,
    confirmed: counts.confirmed,
    billed,
    collected,
    outstanding,
    overdue,
    trends: { newInquiries: +2, openInquiries: +1, confirmed: +1 },
  };
})();

export const DEMO_WEEKLY_INQUIRIES = [
  { week: "Sep 22", inquiries: 6, confirmed: 2 },
  { week: "Sep 29", inquiries: 8, confirmed: 3 },
  { week: "Oct 6", inquiries: 7, confirmed: 2 },
  { week: "Oct 13", inquiries: 11, confirmed: 4 },
  { week: "Oct 20", inquiries: 9, confirmed: 3 },
  { week: "Oct 27", inquiries: 13, confirmed: 5 },
  { week: "Nov 3", inquiries: 12, confirmed: 4 },
  { week: "Nov 10", inquiries: 15, confirmed: 5 },
];

export const DEMO_TO_COLLECT = COMPUTED_INVOICES.filter((i) => i.balance > 0)
  .map((i) => ({ number: i.number, customer: i.customer, balance: i.balance, dueDate: i.dueDate, overdue: i.dueDate < DEMO_TODAY }))
  .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

export const DEMO_UPCOMING_EVENTS = DEMO_INQUIRIES.filter((i) => i.eventDate >= DEMO_TODAY && i.status !== "cancelled")
  .sort((a, b) => a.eventDate.localeCompare(b.eventDate))
  .map((i) => ({ ref: i.ref, customer: i.customer, eventType: i.eventType, date: i.eventDate, guests: i.guests, status: i.status }));

export const DEMO_FOLLOW_UPS = DEMO_INQUIRIES.filter((i) => i.followUp)
  .sort((a, b) => (a.followUp ?? "").localeCompare(b.followUp ?? ""))
  .map((i) => ({
    ref: i.ref,
    customer: i.customer,
    due: i.followUp!,
    status: i.status,
    assignedTo: i.assignedTo,
    state: i.followUp! < DEMO_TODAY ? ("overdue" as const) : i.followUp === DEMO_TODAY ? ("today" as const) : ("upcoming" as const),
  }));

export interface DemoActivity {
  id: string;
  at: string;
  user: string;
  module: "Invoices" | "Settings" | "Team" | "Menu" | "Inquiries" | "Backup" | "Content" | "Roles";
  action: string;
  before?: string;
  after?: string;
}

export const DEMO_ACTIVITY: DemoActivity[] = [
  { id: "a1", at: "2026-11-12 10:42", user: "Owner", module: "Settings", action: "Updated announcement bar", before: "Disabled", after: "Enabled · 15–30 Nov" },
  { id: "a2", at: "2026-11-12 09:15", user: "Imran (Manager)", module: "Menu", action: "Marked dish featured: Chicken Pulao", before: "Not featured", after: "Featured" },
  { id: "a3", at: "2026-11-11 18:03", user: "Hira (Sales)", module: "Invoices", action: "Recorded payment on INV-2026-0061", before: "Paid PKR 150,000", after: "Paid PKR 250,000" },
  { id: "a4", at: "2026-11-11 12:30", user: "Owner", module: "Team", action: "Changed role for Ali", before: "Viewer", after: "Content editor" },
  { id: "a5", at: "2026-11-10 17:48", user: "Owner", module: "Invoices", action: "Voided INV-2026-0056", before: "Unpaid", after: "Void" },
  { id: "a6", at: "2026-11-10 11:20", user: "Owner", module: "Backup", action: "Downloaded data backup" },
  { id: "a7", at: "2026-11-09 15:02", user: "Owner", module: "Roles", action: "Created custom role “Kitchen lead”", after: "menu.view, inquiries.view" },
  { id: "a8", at: "2026-11-08 20:11", user: "Imran (Manager)", module: "Content", action: "Deleted FAQ “Old delivery note”" },
  { id: "a9", at: "2026-11-08 13:37", user: "Owner", module: "Settings", action: "Changed PDF footer note", before: "—", after: "Thank you for choosing Alam Pakwan House." },
];

export const DEMO_TEAM = [
  { name: "Owner", email: "owner@example.com", role: "owner", active: true, lastSeen: "Online now" },
  { name: "Imran", email: "imran@example.com", role: "manager", active: true, lastSeen: "12 min ago" },
  { name: "Sana", email: "sana@example.com", role: "sales", active: true, lastSeen: "Today, 10:05" },
  { name: "Hira", email: "hira@example.com", role: "sales", active: true, lastSeen: "Yesterday" },
  { name: "Ali", email: "ali@example.com", role: "content_editor", active: true, lastSeen: "2 days ago" },
  { name: "Kitchen tablet", email: "kitchen@example.com", role: "kitchen_lead", active: true, lastSeen: "Today, 08:40" },
  { name: "Former staff", email: "former@example.com", role: "viewer", active: false, lastSeen: "Deactivated" },
];

export const DEMO_CUSTOM_ROLES = [{ key: "kitchen_lead", name: "Kitchen lead", description: "Sees upcoming events and the menu; no money or customer exports.", permissions: ["inquiries.view", "menu.view"] }];

export const roleName = (key: string) => BUILT_IN_ROLES.find((r) => r.key === key)?.name ?? DEMO_CUSTOM_ROLES.find((r) => r.key === key)?.name ?? key;

export interface DemoChat {
  id: string;
  visitor: string;
  phone?: string;
  page: string;
  status: "open" | "closed";
  unread: number;
  lastAt: string;
  messages: { from: "visitor" | "staff"; text: string; at: string }[];
}

export const DEMO_CHATS: DemoChat[] = [
  {
    id: "c1",
    visitor: "Visitor · Nida",
    phone: "0315 ••• •662",
    page: "/packages/family-dawat",
    status: "open",
    unread: 1,
    lastAt: "10:31",
    messages: [
      { from: "visitor", text: "Assalam o Alaikum, do you cater aqiqa functions? Around 70 people.", at: "10:24" },
      { from: "staff", text: "Walaikum Assalam! Thank you for contacting Alam Pakwan House. How can we help?", at: "10:25" },
      { from: "staff", text: "Could you share your event date, number of guests and location?", at: "10:25" },
      { from: "visitor", text: "23 November, Gulshan-e-Hadeed. Biryani and something sweet.", at: "10:31" },
    ],
  },
  {
    id: "c2",
    visitor: "Visitor · Omar",
    page: "/menu/mutton-karahi",
    status: "open",
    unread: 0,
    lastAt: "09:12",
    messages: [
      { from: "visitor", text: "Is mutton karahi available per kg for a home dinner?", at: "09:08" },
      { from: "staff", text: "Please share your WhatsApp number and we will send you the menu and a quotation.", at: "09:12" },
    ],
  },
  {
    id: "c3",
    visitor: "Visitor · Areeba",
    page: "/services/wedding-catering",
    status: "closed",
    unread: 0,
    lastAt: "Yesterday",
    messages: [
      { from: "visitor", text: "Hi, need walima catering for 300.", at: "18:40" },
      { from: "staff", text: "You can also send full details through our quote form on the website.", at: "18:44" },
    ],
  },
];

export const DEMO_QUICK_REPLIES = [
  "Walaikum Assalam! Thank you for contacting Alam Pakwan House. How can we help?",
  "Could you share your event date, number of guests and location?",
  "Please share your WhatsApp number and we will send you the menu and a quotation.",
  "You can also send full details through our quote form on the website.",
];
