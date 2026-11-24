import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

/** Labels every platform screen and chart as demonstration data. */
export function DemoBadge({ className, label = "Demonstration data", onDark }: { className?: string; label?: string; onDark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider",
        onDark ? "border-[#e9a35c]/50 bg-[#e9a35c]/10 text-[#f0b679]" : "border-saffron-500/30 bg-saffron-500/10 text-saffron-600 dark:text-[#e9a35c]",
        className,
      )}
    >
      <FlaskConical className="h-3 w-3" aria-hidden="true" />
      {label}
    </span>
  );
}

export function DemoNotice({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-2 text-sm text-fg-subtle", className)}>
      <DemoBadge onDark={onDark} />
      <span>Sample records for illustration only: not real customers, bookings or financial results.</span>
    </p>
  );
}
