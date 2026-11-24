/**
 * DEMONSTRATION DATA. Fictional sample records used only to illustrate the
 * platform's screens. They are not real customers, bookings or amounts.
 */
export const DEMO_TODAY = "2026-11-12";

export type InquiryStatus = "new" | "contacted" | "quotation_in_progress" | "quotation_sent" | "confirmed" | "completed" | "cancelled";

export const INQUIRY_STATUSES: InquiryStatus[] = ["new", "contacted", "quotation_in_progress", "quotation_sent", "confirmed", "completed", "cancelled"];

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  quotation_in_progress: "Quotation in progress",
  quotation_sent: "Quotation sent",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
};

export type InquirySource = "website" | "phone" | "whatsapp" | "chat" | "walk_in" | "instagram";
export const SOURCE_LABELS: Record<InquirySource, string> = {
  website: "Website form",
  phone: "Phone call",
  whatsapp: "WhatsApp",
  chat: "Website chat",
  walk_in: "Walk-in",
  instagram: "Instagram",
};

export interface DemoInquiry {
  ref: string;
  customer: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guests: number;
  location: string;
  status: InquiryStatus;
  assignedTo: string;
  followUp: string | null;
  quotation: number | null;
  source: InquirySource;
  createdAt: string;
}

export const DEMO_TEAM_NAMES = ["Sana (Sales)", "Imran (Manager)", "Hira (Sales)"] as const;

export const DEMO_INQUIRIES: DemoInquiry[] = [
  { ref: "APH-2026-0148", customer: "Ayesha R.", phone: "0300 ••• •412", eventType: "Walima", eventDate: "2026-12-06", guests: 350, location: "Gulshan-e-Iqbal", status: "new", assignedTo: "Sana (Sales)", followUp: "2026-11-12", quotation: null, source: "website", createdAt: "2026-11-12" },
  { ref: "APH-2026-0147", customer: "Bilal K.", phone: "0321 ••• •087", eventType: "Office lunch", eventDate: "2026-11-20", guests: 60, location: "Shahrah-e-Faisal", status: "contacted", assignedTo: "Hira (Sales)", followUp: "2026-11-13", quotation: null, source: "phone", createdAt: "2026-11-11" },
  { ref: "APH-2026-0146", customer: "Fatima S.", phone: "0333 ••• •290", eventType: "Mehndi", eventDate: "2026-12-04", guests: 220, location: "Malir Cantt", status: "quotation_in_progress", assignedTo: "Sana (Sales)", followUp: "2026-11-14", quotation: null, source: "whatsapp", createdAt: "2026-11-10" },
  { ref: "APH-2026-0145", customer: "Usman A.", phone: "0345 ••• •615", eventType: "Birthday", eventDate: "2026-11-22", guests: 80, location: "DHA Phase 6", status: "quotation_sent", assignedTo: "Hira (Sales)", followUp: "2026-11-15", quotation: 96700, source: "chat", createdAt: "2026-11-09" },
  { ref: "APH-2026-0144", customer: "Mariam & family", phone: "0312 ••• •774", eventType: "Barat", eventDate: "2026-12-05", guests: 400, location: "Saudabad", status: "confirmed", assignedTo: "Imran (Manager)", followUp: null, quotation: 512000, source: "walk_in", createdAt: "2026-11-05" },
  { ref: "APH-2026-0143", customer: "Hamza T.", phone: "0301 ••• •139", eventType: "Milad", eventDate: "2026-11-16", guests: 150, location: "Model Colony", status: "confirmed", assignedTo: "Sana (Sales)", followUp: null, quotation: 138000, source: "phone", createdAt: "2026-11-04" },
  { ref: "APH-2026-0142", customer: "Zainab M.", phone: "0331 ••• •508", eventType: "Family dawat", eventDate: "2026-11-15", guests: 45, location: "Shah Faisal Colony", status: "quotation_sent", assignedTo: "Hira (Sales)", followUp: "2026-11-12", quotation: 58400, source: "instagram", createdAt: "2026-11-03" },
  { ref: "APH-2026-0141", customer: "Tech office (demo)", phone: "0213 ••• •900", eventType: "Team celebration", eventDate: "2026-11-28", guests: 120, location: "I.I. Chundrigar Rd", status: "contacted", assignedTo: "Imran (Manager)", followUp: "2026-11-11", quotation: null, source: "website", createdAt: "2026-11-02" },
  { ref: "APH-2026-0139", customer: "Saad N.", phone: "0302 ••• •256", eventType: "Engagement", eventDate: "2026-11-08", guests: 180, location: "Gulistan-e-Jauhar", status: "completed", assignedTo: "Sana (Sales)", followUp: null, quotation: 214000, source: "whatsapp", createdAt: "2026-10-21" },
  { ref: "APH-2026-0137", customer: "Rabia H.", phone: "0336 ••• •481", eventType: "Mayun", eventDate: "2026-11-01", guests: 130, location: "Malir", status: "completed", assignedTo: "Hira (Sales)", followUp: null, quotation: 146500, source: "website", createdAt: "2026-10-15" },
  { ref: "APH-2026-0135", customer: "Kamran J.", phone: "0322 ••• •347", eventType: "Quran khwani", eventDate: "2026-11-10", guests: 90, location: "Korangi", status: "cancelled", assignedTo: "Sana (Sales)", followUp: null, quotation: 72000, source: "phone", createdAt: "2026-10-12" },
  { ref: "APH-2026-0134", customer: "Nida F.", phone: "0315 ••• •662", eventType: "Aqiqa", eventDate: "2026-11-23", guests: 70, location: "Gulshan-e-Hadeed", status: "new", assignedTo: "Unassigned", followUp: "2026-11-12", quotation: null, source: "chat", createdAt: "2026-11-12" },
];

export const inquiryByRef = (ref: string) => DEMO_INQUIRIES.find((i) => i.ref === ref);

export function countByStatus(list: DemoInquiry[] = DEMO_INQUIRIES): Record<InquiryStatus, number> {
  const out = Object.fromEntries(INQUIRY_STATUSES.map((s) => [s, 0])) as Record<InquiryStatus, number>;
  for (const i of list) out[i.status]++;
  return out;
}

/** Search across reference, customer, event type and location; optional status filter. */
export function filterInquiries(list: DemoInquiry[], query: string, status: InquiryStatus | "all" = "all"): DemoInquiry[] {
  const q = query.trim().toLowerCase();
  return list.filter(
    (i) =>
      (status === "all" || i.status === status) &&
      (!q || [i.ref, i.customer, i.eventType, i.location].some((f) => f.toLowerCase().includes(q))),
  );
}

/** The featured record for the inquiry-detail screen. */
export const DEMO_INQUIRY_DETAIL = {
  inquiry: DEMO_INQUIRIES[3],
  email: "usman.demo@example.com",
  package: "Family Dawat",
  notes: [
    { by: "Hira (Sales)", at: "2026-11-09 16:20", text: "Wants biryani + karahi, asked for a dessert option. Venue has a small kitchen." },
    { by: "Hira (Sales)", at: "2026-11-10 12:05", text: "Shared quotation PDF on WhatsApp. Customer will confirm after family discussion." },
  ],
  history: [
    { at: "2026-11-09 15:42", text: "Inquiry created from website chat", by: "System" },
    { at: "2026-11-09 15:50", text: "Assigned to Hira (Sales)", by: "Imran (Manager)" },
    { at: "2026-11-09 16:18", text: "Status: New → Contacted", by: "Hira (Sales)" },
    { at: "2026-11-10 11:30", text: "Status: Contacted → Quotation in progress", by: "Hira (Sales)" },
    { at: "2026-11-10 12:02", text: "Quotation saved: PKR 96,700", by: "Hira (Sales)" },
    { at: "2026-11-10 12:04", text: "Status: Quotation in progress → Quotation sent", by: "Hira (Sales)" },
    { at: "2026-11-10 12:05", text: "Follow-up set for 15 Nov", by: "Hira (Sales)" },
  ],
};
