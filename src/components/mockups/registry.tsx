"use client";

import { MotionConfig } from "framer-motion";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { MockupKey } from "@/data/platform-modules";
import type { Device } from "./AppFrame";
import { CalendarScreen, ChatScreen, DashboardScreen, FollowUpsScreen, InquiriesScreen, InquiryDetailScreen } from "./screens-ops";
import { InvoicesScreen, PaymentsScreen, QuotationPdfScreen, QuotationScreen } from "./screens-money";
import { CategoriesScreen, FaqsScreen, GalleryScreen, MenuScreen, PackagesScreen, ServicesScreen, TestimonialsScreen } from "./screens-content";
import { ActivityScreen, BackupScreen, PermissionsScreen, SettingsScreen, TeamScreen } from "./screens-admin";

/* Recharts is only loaded when the analytics screen is shown. */
const AnalyticsScreen = dynamic(() => import("./AnalyticsScreen").then((m) => m.AnalyticsScreen), {
  ssr: false,
  loading: () => <div className="h-96 animate-pulse rounded-2xl border border-border bg-surface" aria-label="Loading analytics demo" />,
});

export const MOCKUPS: Record<MockupKey, ComponentType<{ device?: Device }>> = {
  dashboard: DashboardScreen,
  inquiries: InquiriesScreen,
  "inquiry-detail": InquiryDetailScreen,
  "follow-ups": FollowUpsScreen,
  quotation: QuotationScreen,
  "quotation-pdf": QuotationPdfScreen,
  invoices: InvoicesScreen,
  payments: PaymentsScreen,
  calendar: CalendarScreen,
  chat: ChatScreen,
  menu: MenuScreen,
  categories: CategoriesScreen,
  packages: PackagesScreen,
  services: ServicesScreen,
  gallery: GalleryScreen,
  testimonials: TestimonialsScreen,
  faqs: FaqsScreen,
  team: TeamScreen,
  permissions: PermissionsScreen,
  settings: SettingsScreen,
  activity: ActivityScreen,
  backup: BackupScreen,
  analytics: AnalyticsScreen,
};

export function Mockup({ name, device }: { name: MockupKey; device?: Device }) {
  const C = MOCKUPS[name];
  return (
    <MotionConfig reducedMotion="user">
      <C device={device} />
    </MotionConfig>
  );
}
