import {
  BarChart3,
  Bell,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  DatabaseBackup,
  FileText,
  History,
  Images,
  Inbox,
  LayoutDashboard,
  Layers,
  MessagesSquare,
  Package,
  PartyPopper,
  Plus,
  Quote,
  Receipt,
  Search,
  Settings,
  ShieldCheck,
  Users,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/brand/Logo";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { cn } from "@/lib/utils";

export type NavKey =
  | "dashboard"
  | "inquiries"
  | "calendar"
  | "chat"
  | "quotations"
  | "invoices"
  | "payments"
  | "menu"
  | "categories"
  | "packages"
  | "services"
  | "gallery"
  | "testimonials"
  | "faqs"
  | "team"
  | "settings"
  | "activity"
  | "backup"
  | "reports";

const NAV: { title: string; items: { key: NavKey; label: string; Icon: typeof Inbox; badge?: string }[] }[] = [
  {
    title: "Work",
    items: [
      { key: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
      { key: "inquiries", label: "Inquiries", Icon: Inbox, badge: "2" },
      { key: "calendar", label: "Calendar", Icon: CalendarDays },
      { key: "chat", label: "Live chat", Icon: MessagesSquare, badge: "1" },
    ],
  },
  {
    title: "Money",
    items: [
      { key: "quotations", label: "Quotations", Icon: FileText },
      { key: "invoices", label: "Invoices", Icon: Receipt },
      { key: "payments", label: "Payments", Icon: Wallet },
      { key: "reports", label: "Reports", Icon: BarChart3 },
    ],
  },
  {
    title: "Website",
    items: [
      { key: "menu", label: "Dishes", Icon: UtensilsCrossed },
      { key: "categories", label: "Categories", Icon: Layers },
      { key: "packages", label: "Packages", Icon: Package },
      { key: "services", label: "Event services", Icon: PartyPopper },
      { key: "gallery", label: "Gallery", Icon: Images },
      { key: "testimonials", label: "Testimonials", Icon: Quote },
      { key: "faqs", label: "FAQs", Icon: CircleHelp },
    ],
  },
  {
    title: "Admin",
    items: [
      { key: "team", label: "Team & roles", Icon: Users },
      { key: "activity", label: "Activity log", Icon: History },
      { key: "settings", label: "Settings", Icon: Settings },
      { key: "backup", label: "Backup", Icon: DatabaseBackup },
    ],
  },
];

export type Device = "desktop" | "tablet" | "mobile";

/**
 * A browser window + admin shell that frames each demonstration screen.
 * Purely presentational: it is not connected to the real platform.
 */
export function AppFrame({
  active,
  title,
  subtitle,
  actions,
  children,
  device = "desktop",
  url,
  className,
}: {
  active: NavKey;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  device?: Device;
  url?: string;
  className?: string;
}) {
  const showSidebar = device === "desktop";
  return (
    <div
      className={cn("overflow-hidden rounded-2xl border border-border-strong bg-app-bg text-left text-fg shadow-window", device === "mobile" && "rounded-[2rem] border-[6px] border-ink-900 dark:border-ink-700", className)}
      data-testid="app-frame"
    >
      {device !== "mobile" ? (
        <div className="flex items-center gap-3 border-b border-border bg-surface/80 px-3 py-2">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="mx-auto hidden w-full max-w-sm truncate rounded-md bg-app-bg px-3 py-1 text-center text-[11px] text-fg-subtle sm:block">
            admin.alampakwanhouse.example/{url ?? active}
          </div>
          <DemoBadge className="ml-auto shrink-0 scale-90 sm:ml-0" label="Demo" />
        </div>
      ) : (
        <div className="flex items-center justify-between bg-surface px-5 pb-1 pt-2 text-[10px] font-semibold" aria-hidden="true">
          <span>9:41</span>
          <span className="h-4 w-16 rounded-full bg-ink-900 dark:bg-ink-700" />
          <span>100%</span>
        </div>
      )}
      <div className="flex min-h-0">
        {showSidebar && (
          <aside className="hidden w-52 shrink-0 bg-app-sidebar px-3 py-4 text-ivory-100 md:block" aria-hidden="true">
            <div className="flex items-center gap-2 px-2">
              <LogoMark tone="dark" className="h-7 w-7" />
              <div className="leading-tight">
                <p className="font-display text-[13px] text-ivory-50">Alam Pakwan</p>
                <p className="text-[9px] uppercase tracking-[0.2em] text-gold-400">Admin</p>
              </div>
            </div>
            <nav className="mt-5 space-y-4">
              {NAV.map((g) => (
                <div key={g.title}>
                  <p className="px-2 text-[9px] font-bold uppercase tracking-[0.18em] text-ivory-200/40">{g.title}</p>
                  <ul className="mt-1 space-y-px">
                    {g.items.map(({ key, label, Icon, badge }) => (
                      <li
                        key={key}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11.5px]",
                          key === active ? "bg-ivory-50/10 font-semibold text-ivory-50 shadow-[inset_2px_0_0_var(--color-gold-400)]" : "text-ivory-200/70",
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {label}
                        {badge && <span className="ml-auto rounded-full bg-gold-500 px-1.5 text-[9px] font-bold text-emerald-950">{badge}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2.5" aria-hidden="true">
            {!showSidebar && <LogoMark className="h-6 w-6" />}
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border bg-app-bg px-2.5 py-1.5 text-[11px] text-fg-subtle">
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Search inquiries, invoices, dishes…</span>
              <kbd className="ml-auto hidden rounded border border-border px-1 text-[9px] sm:inline">Ctrl K</kbd>
            </div>
            {device !== "mobile" && (
              <span className="hidden items-center gap-1 rounded-lg bg-emerald-800 px-2.5 py-1.5 text-[11px] font-semibold text-ivory-50 sm:inline-flex">
                <Plus className="h-3.5 w-3.5" /> New <ChevronDown className="h-3 w-3" />
              </span>
            )}
            <span className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-border">
              <Bell className="h-3.5 w-3.5" />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-saffron-500" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-[10px] font-bold text-emerald-950">OW</span>
          </div>
          <div className={cn("p-4", device === "desktop" && "sm:p-5")}>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="font-display text-xl leading-tight text-heading sm:text-[1.4rem]">{title}</p>
                {subtitle && <p className="mt-0.5 text-[11.5px] text-fg-subtle">{subtitle}</p>}
              </div>
              {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ShieldNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 flex items-center gap-1.5 text-[10.5px] text-fg-subtle">
      <ShieldCheck className="h-3 w-3" aria-hidden="true" /> {children}
    </p>
  );
}
