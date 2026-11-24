"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Expand, Minus, Monitor, Plus, Smartphone, Tablet, X } from "lucide-react";
import { useState } from "react";
import type { Device } from "@/components/mockups/AppFrame";
import { Mockup } from "@/components/mockups/registry";
import { DemoNotice } from "@/components/ui/DemoBadge";
import type { MockupKey } from "@/data/platform-modules";
import { cn } from "@/lib/utils";

export interface ShowcaseScreen {
  key: MockupKey;
  title: string;
  caption: string;
  module?: string;
}

const DEVICES: { key: Device; label: string; Icon: typeof Monitor; width: string }[] = [
  { key: "desktop", label: "Desktop", Icon: Monitor, width: "max-w-full" },
  { key: "tablet", label: "Tablet", Icon: Tablet, width: "max-w-[48rem]" },
  { key: "mobile", label: "Mobile", Icon: Smartphone, width: "max-w-[23rem]" },
];

const ZOOMS = [0.75, 0.9, 1, 1.15, 1.3];

/** Framer Motion respects the visitor’s reduced-motion setting. */
export function ShowcaseViewer({ screens }: { screens: ShowcaseScreen[] }) {
  return (
    <MotionConfig reducedMotion="user">
      <ShowcaseViewerInner screens={screens} />
    </MotionConfig>
  );
}

function ShowcaseViewerInner({ screens }: { screens: ShowcaseScreen[] }) {
  const [active, setActive] = useState(screens[0].key);
  const [device, setDevice] = useState<Device>("desktop");
  const [zoomIdx, setZoomIdx] = useState(2);
  const [full, setFull] = useState(false);
  const screen = screens.find((s) => s.key === active)!;
  const dev = DEVICES.find((d) => d.key === device)!;
  const zoom = ZOOMS[zoomIdx];

  const toolbar = (inDialog = false) => (
    <div className={cn("flex flex-wrap items-center gap-2", inDialog && "text-ivory-50")}>
      <div className="flex rounded-full border border-border bg-surface p-1" role="group" aria-label="Device preview">
        {DEVICES.map(({ key, label, Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setDevice(key)}
            aria-pressed={device === key}
            className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors", device === key ? "bg-primary text-primary-fg" : "text-fg-muted hover:text-fg")}
            data-testid={`device-${key}`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" /> <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
      <div className="flex items-center rounded-full border border-border bg-surface p-1" role="group" aria-label="Zoom">
        <button type="button" onClick={() => setZoomIdx((z) => Math.max(0, z - 1))} disabled={zoomIdx === 0} className="flex h-7 w-7 items-center justify-center rounded-full text-fg hover:bg-surface-muted disabled:opacity-40" aria-label="Zoom out">
          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <span className="w-12 text-center text-xs font-semibold tabular-nums text-fg" aria-live="polite">
          {Math.round(zoom * 100)}%
        </span>
        <button type="button" onClick={() => setZoomIdx((z) => Math.min(ZOOMS.length - 1, z + 1))} disabled={zoomIdx === ZOOMS.length - 1} className="flex h-7 w-7 items-center justify-center rounded-full text-fg hover:bg-surface-muted disabled:opacity-40" aria-label="Zoom in">
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
      {!inDialog && (
        <Dialog.Trigger asChild>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-2 text-xs font-semibold hover:border-accent" data-testid="fullscreen-open">
            <Expand className="h-3.5 w-3.5" aria-hidden="true" /> Fullscreen
          </button>
        </Dialog.Trigger>
      )}
    </div>
  );

  const stage = (
    <div className="overflow-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${active}-${device}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
          className={cn("mx-auto origin-top", dev.width)}
          style={{ zoom }}
        >
          <Mockup name={active} device={device} />
        </motion.div>
      </AnimatePresence>
    </div>
  );

  return (
    <Dialog.Root open={full} onOpenChange={setFull}>
      <div className="grid gap-8 lg:grid-cols-[15rem_1fr]">
        <nav aria-label="Screens" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ul className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:px-0">
            {screens.map((s, i) => (
              <li key={s.key} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setActive(s.key)}
                  aria-current={active === s.key}
                  className={cn(
                    "flex w-full items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2 text-left text-sm transition-colors",
                    active === s.key ? "bg-primary font-semibold text-primary-fg" : "border border-border text-fg-muted hover:bg-surface-muted hover:text-heading lg:border-transparent",
                  )}
                  data-testid={`showcase-${s.key}`}
                >
                  <span className={cn("font-display text-xs", active === s.key ? "opacity-70" : "text-fg-subtle")}>{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl text-heading" data-testid="showcase-title">
                {screen.title}
              </h2>
              <p className="mt-1 max-w-xl text-fg-muted">{screen.caption}</p>
            </div>
            {toolbar()}
          </div>
          <div className="mt-6 rounded-[1.75rem] border border-border bg-[radial-gradient(ellipse_at_top,var(--surface-muted),transparent_70%)] p-3 sm:p-6">{stage}</div>
          <DemoNotice className="mt-4" />
        </div>
      </div>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-emerald-950/95 backdrop-blur" />
        <Dialog.Content className="fixed inset-0 z-50 flex flex-col overflow-hidden p-3 outline-none sm:p-6" aria-describedby={undefined} data-testid="fullscreen-dialog">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <Dialog.Title className="font-display text-xl text-ivory-50">{screen.title}</Dialog.Title>
            <div className="flex items-center gap-2">
              {toolbar(true)}
              <Dialog.Close className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory-50/10 text-ivory-50 hover:bg-ivory-50/20" aria-label="Close fullscreen">
                <X className="h-5 w-5" aria-hidden="true" />
              </Dialog.Close>
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-auto rounded-2xl">{stage}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
