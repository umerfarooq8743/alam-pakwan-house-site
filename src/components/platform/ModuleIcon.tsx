import {
  BellRing,
  CalendarDays,
  CircleHelp,
  DatabaseBackup,
  FileDown,
  FileSearch,
  FileText,
  History,
  Images,
  Inbox,
  Layers,
  LayoutDashboard,
  MessagesSquare,
  Package,
  PartyPopper,
  Quote,
  Receipt,
  Settings,
  ShieldCheck,
  Users,
  Utensils,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { IconKey } from "@/data/platform-modules";

const ICONS: Record<IconKey, LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  inbox: Inbox,
  "file-search": FileSearch,
  "bell-ring": BellRing,
  "file-text": FileText,
  "file-down": FileDown,
  receipt: Receipt,
  wallet: Wallet,
  "calendar-days": CalendarDays,
  "messages-square": MessagesSquare,
  utensils: Utensils,
  layers: Layers,
  package: Package,
  "party-popper": PartyPopper,
  images: Images,
  quote: Quote,
  "circle-help": CircleHelp,
  users: Users,
  "shield-check": ShieldCheck,
  settings: Settings,
  history: History,
  "database-backup": DatabaseBackup,
};

export function ModuleIcon({ icon, className = "h-5 w-5" }: { icon: IconKey; className?: string }) {
  const I = ICONS[icon];
  return <I className={className} aria-hidden="true" />;
}
