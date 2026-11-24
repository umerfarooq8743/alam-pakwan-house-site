"use client";

import { Check, DatabaseBackup, Download, Lock, Minus, Search, ShieldAlert } from "lucide-react";
import { useMemo, useState } from "react";
import { BUSINESS } from "@/config/business";
import { DEMO_ACTIVITY, DEMO_CUSTOM_ROLES, DEMO_QUICK_REPLIES, DEMO_TEAM, roleName } from "@/data/demo-dashboard";
import { BUILT_IN_ROLES, PERMISSION_GROUPS, type RoleDef } from "@/data/permissions";
import { cn } from "@/lib/utils";
import { AppFrame, ShieldNote, type Device } from "./AppFrame";
import { Avatar, Badge, MiniButton, Panel, Toggle } from "./primitives";

const ALL_ROLES: (RoleDef & { custom?: boolean })[] = [...BUILT_IN_ROLES, ...DEMO_CUSTOM_ROLES.map((r) => ({ ...r, custom: true }))];

/* --------------------------------- Team --------------------------------- */
export function TeamScreen({ device }: { device?: Device }) {
  return (
    <AppFrame device={device} active="team" title="Team & roles" subtitle="No public sign-up: the owner adds each member" actions={<MiniButton variant="primary">+ Add member</MiniButton>}>
      <div className="grid gap-2.5 lg:grid-cols-[1.3fr_1fr]">
        <Panel title="Team members" bodyClassName="p-0">
          <ul className="divide-y divide-border">
            {DEMO_TEAM.map((m) => (
              <li key={m.email} className={cn("flex items-center gap-2.5 px-3.5 py-2 text-[11px]", !m.active && "opacity-55")}>
                <Avatar name={m.name} className="h-7 w-7" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{m.name}</span>
                  <span className="block truncate text-fg-subtle">{m.email}</span>
                </span>
                <Badge tone={m.role === "owner" ? "gold" : m.role === "kitchen_lead" ? "info" : "brand"}>{roleName(m.role)}</Badge>
                <span className="hidden w-20 text-right text-[10px] text-fg-subtle sm:block">{m.lastSeen}</span>
                <Toggle on={m.active} label={`${m.name} active`} />
              </li>
            ))}
          </ul>
        </Panel>
        <div className="space-y-2">
          {ALL_ROLES.slice(0, device === "mobile" ? 3 : 6).map((r) => (
            <div key={r.key} className="rounded-xl border border-border bg-surface p-3 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-[13px] text-heading">{r.name}</span>
                <span className="flex gap-1">
                  <Badge tone={r.custom ? "info" : "neutral"}>{r.custom ? "Custom" : "Built-in"}</Badge>
                  <Badge>{r.permissions.length} permissions</Badge>
                </span>
              </div>
              <p className="mt-1 text-fg-muted">{r.description}</p>
            </div>
          ))}
        </div>
      </div>
      <ShieldNote>Nobody can grant more access than they have. There is always at least one active owner.</ShieldNote>
    </AppFrame>
  );
}

/* ------------------------------ Permissions ------------------------------ */
export function PermissionsScreen({ device }: { device?: Device }) {
  const [custom, setCustom] = useState<string[]>(DEMO_CUSTOM_ROLES[0].permissions);
  const roles = device === "mobile" ? ALL_ROLES.filter((r) => ["owner", "sales", "kitchen_lead"].includes(r.key)) : ALL_ROLES;
  return (
    <AppFrame device={device} active="team" url="team/roles" title="Roles & permissions" subtitle="Built-in roles are fixed presets. Tick boxes on the custom role to try it." actions={<MiniButton variant="primary">+ Custom role</MiniButton>}>
      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[34rem] text-[11px]" data-testid="mock-permission-matrix">
          <caption className="sr-only">Permission matrix by role (demonstration)</caption>
          <thead className="bg-app-bg text-[10px] text-fg-subtle">
            <tr>
              <th scope="col" className="px-3 py-2 text-left uppercase tracking-wider">
                Permission
              </th>
              {roles.map((r) => (
                <th key={r.key} scope="col" className="px-2 py-2 text-center font-semibold">
                  {r.name}
                  {r.custom && <span className="block text-[8.5px] font-normal text-info">custom</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERMISSION_GROUPS.map((g) => (
              <PermissionGroupRows key={g.module} group={g} roles={roles} custom={custom} setCustom={setCustom} />
            ))}
          </tbody>
        </table>
      </div>
      <ShieldNote>The interface hides what a role can’t do; the server enforces every permission.</ShieldNote>
    </AppFrame>
  );
}

function PermissionGroupRows({
  group,
  roles,
  custom,
  setCustom,
}: {
  group: (typeof PERMISSION_GROUPS)[number];
  roles: (RoleDef & { custom?: boolean })[];
  custom: string[];
  setCustom: (fn: (c: string[]) => string[]) => void;
}) {
  return (
    <>
      <tr className="border-t border-border bg-app-bg/60">
        <th scope="rowgroup" colSpan={roles.length + 1} className="px-3 py-1 text-left text-[10px] font-bold uppercase tracking-wider text-fg-subtle">
          {group.label}
        </th>
      </tr>
      {group.actions.map(([action, label]) => {
        const perm = `${group.module}.${action}`;
        return (
          <tr key={perm} className="border-t border-border">
            <th scope="row" className="px-3 py-1.5 text-left font-normal">
              {label}
            </th>
            {roles.map((r) => {
              if (r.custom) {
                const on = custom.includes(perm);
                return (
                  <td key={r.key} className="px-2 py-1.5 text-center">
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => setCustom((c) => (on ? c.filter((x) => x !== perm) : [...c, perm]))}
                      aria-label={`${r.name}: ${label}`}
                      className="h-3.5 w-3.5 accent-emerald-700"
                    />
                  </td>
                );
              }
              const has = r.permissions.includes(perm);
              return (
                <td key={r.key} className="px-2 py-1.5 text-center">
                  {has ? <Check className="mx-auto h-3.5 w-3.5 text-success" aria-label="Allowed" /> : <Minus className="mx-auto h-3.5 w-3.5 text-fg-subtle/40" aria-label="Not allowed" />}
                </td>
              );
            })}
          </tr>
        );
      })}
    </>
  );
}

/* -------------------------------- Settings -------------------------------- */
const SETTINGS_TABS = ["Business details", "Homepage", "Announcement", "PDF documents", "Live chat", "SEO", "Prices"] as const;
type SettingsTab = (typeof SETTINGS_TABS)[number];

function Field({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={cn(wide && "sm:col-span-2")}>
      <p className="text-[10.5px] font-semibold text-fg-subtle">{label}</p>
      <p className="mt-0.5 min-h-7 rounded-lg border border-border bg-app-bg px-2 py-1.5 text-[11px]">{value}</p>
    </div>
  );
}

export function SettingsScreen({ device }: { device?: Device }) {
  const [tab, setTab] = useState<SettingsTab>("Business details");
  const [showPrices, setShowPrices] = useState(false);
  const [announce, setAnnounce] = useState(true);
  return (
    <AppFrame device={device} active="settings" title="Settings" subtitle="Everything the owner can change without a developer" actions={<MiniButton variant="primary">Save changes</MiniButton>}>
      <div className="grid gap-2.5 md:grid-cols-[11rem_1fr]">
        <div className="scrollbar-none flex gap-1 overflow-x-auto md:flex-col" role="tablist" aria-label="Settings sections" aria-orientation={device === "mobile" ? "horizontal" : "vertical"}>
          {SETTINGS_TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn("whitespace-nowrap rounded-lg px-2.5 py-1.5 text-left text-[11px] font-semibold", tab === t ? "bg-surface text-heading shadow-[inset_2px_0_0_var(--accent)]" : "text-fg-muted hover:bg-surface/60")}
            >
              {t}
            </button>
          ))}
        </div>
        <Panel title={tab} className="min-h-64">
          <div role="tabpanel" className="grid gap-2.5 sm:grid-cols-2">
            {tab === "Business details" && (
              <>
                <Field label="Business name" value={BUSINESS.name} />
                <Field label="Tagline" value={BUSINESS.tagline} />
                <Field label="Phone" value={BUSINESS.phone} />
                <Field label="WhatsApp" value={BUSINESS.whatsapp} />
                <Field label="Address" value={BUSINESS.address.full} wide />
                <Field label="Opening hours" value={BUSINESS.hours.label} />
                <Field label="Founded year" value="Not set (hidden on website)" />
              </>
            )}
            {tab === "Homepage" && (
              <>
                <Field label="Hero title" value="Exceptional Food. Memorable Gatherings." wide />
                <div className="sm:col-span-2">
                  <p className="text-[10.5px] font-semibold text-fg-subtle">Sections (drag to reorder)</p>
                  <ul className="mt-1 grid gap-1 sm:grid-cols-2">
                    {["Event services", "Featured dishes", "Catering packages", "How catering works", "About teaser", "Gallery preview", "Testimonials", "FAQs", "Closing call to action"].map((s) => (
                      <li key={s} className="flex items-center justify-between rounded-lg border border-border px-2 py-1.5 text-[11px]">
                        {s} <Toggle on={s !== "Testimonials"} label={s} />
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
            {tab === "Announcement" && (
              <>
                <div className="flex items-center justify-between rounded-lg border border-border px-2.5 py-2 text-[11px] sm:col-span-2">
                  Show announcement bar
                  <button type="button" onClick={() => setAnnounce((v) => !v)} aria-pressed={announce} aria-label="Toggle announcement bar">
                    <Toggle on={announce} label="Announcement" />
                  </button>
                </div>
                <Field label="Text" value="Booking open for December weddings (demo text)" wide />
                <Field label="Starts" value="15 Nov 2026" />
                <Field label="Ends" value="30 Nov 2026" />
                {announce && <p className="rounded-lg bg-gold-500 px-3 py-1.5 text-center text-[11px] font-semibold text-emerald-950 sm:col-span-2">Preview: Booking open for December weddings (demo text)</p>}
              </>
            )}
            {tab === "PDF documents" && (
              <>
                <Field label="Header tagline" value="Pakistani catering · Karachi" />
                <Field label="Footer note" value="Thank you for choosing Alam Pakwan House." />
                <Field label="Tax label" value="Sales tax" />
                <Field label="Tax rate" value="0%" />
                <Field label="Invoice prefix" value="INV" />
                <Field label="Invoice due days" value="0" />
                <Field label="Quotation terms" value="Left empty for the owner’s real terms" wide />
              </>
            )}
            {tab === "Live chat" && (
              <>
                <Field label="Provider" value="Built-in chat (or tawk.to / off)" />
                <Field label="Greeting" value="Assalam o Alaikum! 👋 How can we help with your event?" />
                <div className="sm:col-span-2">
                  <p className="text-[10.5px] font-semibold text-fg-subtle">Quick replies</p>
                  <ul className="mt-1 space-y-1">
                    {DEMO_QUICK_REPLIES.map((q) => (
                      <li key={q} className="rounded-lg border border-border px-2 py-1.5 text-[11px]">
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
            {tab === "SEO" && (
              <>
                <Field label="Site title" value="Alam Pakwan House — Pakistani Catering in Karachi" wide />
                <Field label="Meta description" value="Wedding, mehndi, birthday, family and corporate catering in Karachi…" wide />
                <Field label="Social share image" value="og-default.jpg (1200 × 630)" />
              </>
            )}
            {tab === "Prices" && (
              <>
                <div className="flex items-center justify-between rounded-lg border border-border px-2.5 py-2 text-[11px] sm:col-span-2">
                  Show prices on the website
                  <button type="button" onClick={() => setShowPrices((v) => !v)} aria-pressed={showPrices} aria-label="Toggle price visibility">
                    <Toggle on={showPrices} label="Show prices" />
                  </button>
                </div>
                <Field label="Pricing note" value={BUSINESS.pricingNote} wide />
                <p className="text-[11px] text-fg-muted sm:col-span-2">
                  {showPrices ? "Dishes with a price and “show price” enabled will display it." : "All dishes show “on quotation”. Prices stay private to the team."}
                </p>
              </>
            )}
          </div>
        </Panel>
      </div>
    </AppFrame>
  );
}

/* ------------------------------ Activity log ------------------------------ */
export function ActivityScreen({ device }: { device?: Device }) {
  const [q, setQ] = useState("");
  const [mod, setMod] = useState("All");
  const modules = ["All", ...new Set(DEMO_ACTIVITY.map((a) => a.module))];
  const rows = useMemo(
    () => DEMO_ACTIVITY.filter((a) => (mod === "All" || a.module === mod) && `${a.action} ${a.user}`.toLowerCase().includes(q.toLowerCase())),
    [q, mod],
  );
  return (
    <AppFrame device={device} active="activity" title="Activity log" subtitle="Who changed what, and when · kept for two years · no secrets stored">
      <div className="flex flex-wrap gap-2">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px]">
          <Search className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" />
          <span className="sr-only">Search activity</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search action or user" className="min-w-0 flex-1 bg-transparent outline-none" />
        </label>
        <label className="sr-only" htmlFor={`mod-${device}`}>
          Module
        </label>
        <select id={`mod-${device}`} value={mod} onChange={(e) => setMod(e.target.value)} className="rounded-lg border border-border bg-surface px-2 py-1.5 text-[11px] font-semibold">
          {modules.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </div>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[40rem] text-left text-[11px]">
          <thead className="bg-app-bg text-[10px] uppercase tracking-wider text-fg-subtle">
            <tr>
              {["Date & time", "User", "Module", "Activity", "Previous", "New"].map((h) => (
                <th key={h} scope="col" className="px-3 py-2">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.slice(0, device === "mobile" ? 4 : 9).map((a) => (
              <tr key={a.id}>
                <td className="whitespace-nowrap px-3 py-2 font-mono text-[10px] text-fg-muted">{a.at}</td>
                <td className="whitespace-nowrap px-3 py-2">
                  <span className="flex items-center gap-1.5">
                    <Avatar name={a.user} /> {a.user}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <Badge>{a.module}</Badge>
                </td>
                <td className="px-3 py-2">{a.action}</td>
                <td className="px-3 py-2 text-fg-subtle">{a.before ? <span className="rounded bg-error-bg px-1 text-error">{a.before}</span> : "—"}</td>
                <td className="px-3 py-2">{a.after ? <span className="rounded bg-success-bg px-1 text-success">{a.after}</span> : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="p-6 text-center text-[11px] text-fg-subtle">No activity matches.</p>}
      </div>
    </AppFrame>
  );
}

/* --------------------------------- Backup --------------------------------- */
export function BackupScreen({ device }: { device?: Device }) {
  const [done, setDone] = useState(false);
  return (
    <AppFrame device={device} active="backup" url="settings/backup" title="Data & backup" subtitle="Owner only · every download is recorded in the activity log">
      <div className="grid gap-2.5 md:grid-cols-2">
        <Panel title="Download backup">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-text">
              <DatabaseBackup className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="text-[11px]">
              <p className="font-semibold">JSON export of the business data</p>
              <p className="mt-0.5 text-fg-muted">Inquiries, invoices, payments, menu, packages, services, gallery, FAQs and settings.</p>
            </div>
          </div>
          <MiniButton variant="primary" className="mt-3" onClick={() => setDone(true)}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" /> {done ? "Prepared (demo: no file is created)" : "Download backup"}
          </MiniButton>
          {done && (
            <p className="mt-2 text-[11px] text-success" role="status">
              Logged: “Owner downloaded data backup”.
            </p>
          )}
        </Panel>
        <Panel title="What’s protected">
          <ul className="space-y-2 text-[11px]">
            <li className="flex gap-2">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" /> No passwords, sessions or chat tokens in the export.
            </li>
            <li className="flex gap-2">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning" aria-hidden="true" /> No “restore” button by design: overwriting live data from a browser is too risky.
            </li>
            <li className="flex gap-2">
              <DatabaseBackup className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fg-subtle" aria-hidden="true" /> Full recovery uses database snapshots and tools.
            </li>
          </ul>
        </Panel>
      </div>
    </AppFrame>
  );
}
