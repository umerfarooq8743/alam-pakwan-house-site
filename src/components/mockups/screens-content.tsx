"use client";

import { Check, GripVertical, ImagePlus, Pencil, Search, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { DISHES, dishById, dishesInCategory } from "@/data/dishes";
import { FAQS } from "@/data/faqs";
import { GALLERY } from "@/data/gallery";
import { IMAGES, type ImageKey } from "@/data/images";
import { MENU_CATEGORIES, categoryById } from "@/data/menu-categories";
import { PACKAGES } from "@/data/packages";
import { SERVICES, serviceById } from "@/data/services";
import { PRICE_UNIT_LABELS } from "@/data/types";
import { cn } from "@/lib/utils";
import { AppFrame, type Device } from "./AppFrame";
import { Badge, MiniButton, Panel, Toggle } from "./primitives";

function Thumb({ image, className }: { image: ImageKey; className?: string }) {
  return (
    <span className={cn("relative block h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-surface-muted", className)}>
      <Image src={IMAGES[image].src} alt="" fill sizes="80px" className="object-cover" />
    </span>
  );
}

/* ---------------------------- Menu management ---------------------------- */
export function MenuScreen({ device }: { device?: Device }) {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [state, setState] = useState<Record<string, { published: boolean; featured: boolean; available: boolean }>>({});
  const get = (id: string, featured: boolean) => state[id] ?? { published: true, featured, available: true };
  const flip = (id: string, featured: boolean, k: "published" | "featured" | "available") => setState((s) => ({ ...s, [id]: { ...get(id, featured), [k]: !get(id, featured)[k] } }));
  const rows = DISHES.filter((d) => (cat === "all" || d.categoryId === cat) && d.name.toLowerCase().includes(q.toLowerCase())).slice(0, device === "mobile" ? 4 : 7);

  return (
    <AppFrame device={device} active="menu" title="Dishes" subtitle={`${DISHES.length} dishes · ${MENU_CATEGORIES.length} categories · prices hidden on the website`} actions={<MiniButton variant="primary">+ Add dish</MiniButton>}>
      <div className="flex flex-wrap gap-2">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[11px]">
          <Search className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" />
          <span className="sr-only">Search dishes</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dishes" className="min-w-0 flex-1 bg-transparent outline-none" />
        </label>
        <label className="sr-only" htmlFor={`cat-${device}`}>
          Category
        </label>
        <select id={`cat-${device}`} value={cat} onChange={(e) => setCat(e.target.value)} className="rounded-lg border border-border bg-surface px-2 py-1.5 text-[11px] font-semibold">
          <option value="all">All categories</option>
          {MENU_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[40rem] text-left text-[11px]">
          <thead className="bg-app-bg text-[10px] uppercase tracking-wider text-fg-subtle">
            <tr>
              {["Dish", "Category", "Pricing options", "Available", "Featured", "Published"].map((h) => (
                <th key={h} scope="col" className="px-3 py-2">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((d) => {
              const s = get(d.id, d.featured);
              return (
                <tr key={d.id} className={cn(!s.published && "opacity-60")}>
                  <td className="px-3 py-2">
                    <span className="flex items-center gap-2.5">
                      <Thumb image={d.image} />
                      <span>
                        <span className="block font-semibold">{d.name}</span>
                        {d.status === "review" && <Badge tone="warning">Needs review</Badge>}
                      </span>
                    </span>
                  </td>
                  <td className="px-3 py-2 text-fg-muted">{categoryById(d.categoryId)?.name}</td>
                  <td className="px-3 py-2">
                    <span className="flex flex-wrap gap-1">
                      {d.priceOptions.map((o) => (
                        <Badge key={o.unit}>{PRICE_UNIT_LABELS[o.unit]} · on quotation</Badge>
                      ))}
                    </span>
                  </td>
                  {(["available", "featured", "published"] as const).map((k) => (
                    <td key={k} className="px-3 py-2">
                      <button type="button" onClick={() => flip(d.id, d.featured, k)} aria-label={`Toggle ${k} for ${d.name}`} aria-pressed={s[k]}>
                        {k === "featured" ? <Star className={cn("h-4 w-4", s.featured ? "fill-gold-500 text-gold-500" : "text-fg-subtle")} aria-hidden="true" /> : <Toggle on={s[k]} label={k} />}
                      </button>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[10.5px] text-fg-subtle">Stock photo badge shown until the owner uploads a real photo. Uploads are re-encoded to WebP and stripped of metadata.</p>
    </AppFrame>
  );
}

/* ------------------------------ Categories ------------------------------ */
export function CategoriesScreen({ device }: { device?: Device }) {
  return (
    <AppFrame device={device} active="categories" title="Menu categories" subtitle="Drag to reorder · a category with dishes can’t be deleted" actions={<MiniButton variant="primary">+ Add category</MiniButton>}>
      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
        {MENU_CATEGORIES.slice(0, device === "mobile" ? 5 : 10).map((c) => (
          <li key={c.id} className="flex items-center gap-3 px-3 py-2 text-[11px]">
            <GripVertical className="h-3.5 w-3.5 shrink-0 text-fg-subtle" aria-hidden="true" />
            <Thumb image={c.image} />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{c.name}</span>
              <span className="block truncate text-fg-subtle">{c.description}</span>
            </span>
            <Badge>{dishesInCategory(c.id).length} dishes</Badge>
            <Toggle on label="Active" />
          </li>
        ))}
      </ul>
    </AppFrame>
  );
}

/* ------------------------------- Packages ------------------------------- */
export function PackagesScreen({ device }: { device?: Device }) {
  const [sel, setSel] = useState(PACKAGES[0].id);
  const p = PACKAGES.find((x) => x.id === sel)!;
  const [included, setIncluded] = useState<Record<string, string[]>>({});
  const ids = included[p.id] ?? p.dishIds;
  const options = [...new Set([...p.dishIds, "dish-naan", "dish-zarda", "dish-seekh-kabab"])];
  return (
    <AppFrame device={device} active="packages" title="Catering packages" subtitle="Built from published dishes · priced per person, per event or on quotation" actions={<MiniButton variant="primary">+ New package</MiniButton>}>
      <div className="grid gap-2.5 lg:grid-cols-[14rem_1fr]">
        <ul className="space-y-1.5">
          {PACKAGES.map((x) => (
            <li key={x.id}>
              <button type="button" onClick={() => setSel(x.id)} aria-pressed={x.id === sel} className={cn("flex w-full items-center gap-2.5 rounded-xl border p-2 text-left text-[11px]", x.id === sel ? "border-accent bg-surface" : "border-border bg-surface/60 hover:border-border-strong")}>
                <Thumb image={x.image} />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{x.name}</span>
                  <span className="text-fg-subtle">{x.dishIds.length} dishes</span>
                </span>
                {x.featured && <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" aria-label="Featured" />}
              </button>
            </li>
          ))}
        </ul>
        <Panel title={`Edit package · ${p.name}`} action={<Badge tone="success" dot>Published</Badge>}>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-fg-subtle">Included dishes</p>
              <ul className="mt-1.5 space-y-1">
                {options.map((id) => {
                  const d = dishById(id);
                  if (!d) return null;
                  const on = ids.includes(id);
                  return (
                    <li key={id}>
                      <label className="flex cursor-pointer items-center gap-2 rounded-lg px-1.5 py-1 text-[11px] hover:bg-app-bg">
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => setIncluded((s) => ({ ...s, [p.id]: on ? ids.filter((x) => x !== id) : [...ids, id] }))}
                          className="h-3.5 w-3.5 accent-emerald-700"
                        />
                        {d.name}
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-fg-subtle">Event types</p>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {p.serviceIds.map((id) => (
                    <Badge key={id} tone="brand">
                      {serviceById(id)?.title}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-fg-subtle">Inclusions</p>
                <ul className="mt-1 space-y-0.5 text-[11px] text-fg-muted">
                  {p.inclusions.map((i) => (
                    <li key={i} className="flex gap-1.5">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-success" aria-hidden="true" /> {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-fg-subtle">Optional add-ons</p>
                <p className="mt-1 rounded-lg border border-dashed border-border px-2 py-1.5 text-[11px] text-fg-subtle">+ Add an add-on (name, optional price)</p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-lg bg-app-bg p-2">
                  <p className="text-fg-subtle">Price basis</p>
                  <p className="font-semibold">On quotation</p>
                </div>
                <div className="rounded-lg bg-app-bg p-2">
                  <p className="text-fg-subtle">Guest range</p>
                  <p className="font-semibold">Not set</p>
                </div>
              </div>
            </div>
          </div>
        </Panel>
      </div>
    </AppFrame>
  );
}

/* --------------- Services / Gallery / Testimonials / FAQs --------------- */
export function ServicesScreen({ device }: { device?: Device }) {
  return (
    <AppFrame device={device} active="services" title="Event services" subtitle="One website page per event type" actions={<MiniButton variant="primary">+ Add service</MiniButton>}>
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {SERVICES.slice(0, device === "mobile" ? 3 : 6).map((s) => (
          <li key={s.id} className="flex gap-3 rounded-xl border border-border bg-surface p-2.5 text-[11px]">
            <Thumb image={s.image} className="h-14 w-14" />
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2">
                <span className="font-semibold">{s.title}</span>
                <Toggle on label="Published" />
              </span>
              <span className="mt-0.5 line-clamp-2 text-fg-subtle">{s.shortDescription}</span>
              <span className="mt-1 flex gap-1">
                <Badge>{s.highlights.length} highlights</Badge>
                {s.seoTitle && <Badge tone="info">SEO title</Badge>}
              </span>
            </span>
            <Pencil className="h-3.5 w-3.5 shrink-0 text-fg-subtle" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </AppFrame>
  );
}

export function GalleryScreen({ device }: { device?: Device }) {
  return (
    <AppFrame device={device} active="gallery" title="Gallery" subtitle="Upload, caption, categorise and order photos" actions={<MiniButton variant="primary"><ImagePlus className="h-3.5 w-3.5" aria-hidden="true" /> Upload</MiniButton>}>
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
        {GALLERY.slice(0, device === "mobile" ? 9 : 12).map((g) => (
          <li key={g.id} className="overflow-hidden rounded-xl border border-border bg-surface">
            <span className="relative block aspect-square">
              <Image src={IMAGES[g.image].src} alt="" fill sizes="160px" className="object-cover" />
              <span className="absolute left-1 top-1 rounded bg-saffron-500/90 px-1 text-[8px] font-bold text-white">STOCK</span>
            </span>
            <span className="block truncate px-1.5 py-1 text-[10px] font-semibold">{g.title}</span>
            <span className="block truncate px-1.5 pb-1.5 text-[9px] text-fg-subtle">{g.category}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[10.5px] text-fg-subtle">“Stock” marks representative photos to replace with the business’s own.</p>
    </AppFrame>
  );
}

export function TestimonialsScreen({ device }: { device?: Device }) {
  return (
    <AppFrame device={device} active="testimonials" title="Testimonials" subtitle="Only genuine reviews, published with the customer’s permission" actions={<MiniButton variant="primary">+ Add testimonial</MiniButton>}>
      <div className="grid gap-2.5 md:grid-cols-[1fr_1.1fr]">
        <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-surface p-6 text-center">
          <p className="font-display text-lg text-heading">No testimonials yet</p>
          <p className="mt-1 max-w-xs text-[11px] text-fg-muted">The website hides the testimonials section until a real one is published. Nothing is invented.</p>
        </div>
        <Panel title="New testimonial">
          <div className="space-y-2 text-[11px]">
            {[
              ["Customer name", "e.g. as the customer wishes to be shown"],
              ["Event", "e.g. Walima, 300 guests"],
            ].map(([l, ph]) => (
              <div key={l}>
                <p className="font-semibold text-fg-subtle">{l}</p>
                <p className="mt-0.5 rounded-lg border border-border bg-app-bg px-2 py-1.5 text-fg-subtle">{ph}</p>
              </div>
            ))}
            <div>
              <p className="font-semibold text-fg-subtle">Their words</p>
              <p className="mt-0.5 h-14 rounded-lg border border-border bg-app-bg px-2 py-1.5 text-fg-subtle">Paste the customer’s own message…</p>
            </div>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-3.5 w-3.5 accent-emerald-700" defaultChecked={false} /> I have the customer’s permission to publish this
            </label>
          </div>
        </Panel>
      </div>
    </AppFrame>
  );
}

export function FaqsScreen({ device }: { device?: Device }) {
  const faqs = FAQS.filter((f) => f.origin === "source");
  return (
    <AppFrame device={device} active="faqs" title="FAQs" subtitle="Published FAQs appear on the website and in search structured data" actions={<MiniButton variant="primary">+ Add FAQ</MiniButton>}>
      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
        {faqs.map((f) => (
          <li key={f.id} className="flex items-start gap-3 px-3 py-2.5 text-[11px]">
            <GripVertical className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fg-subtle" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{f.question}</span>
              <span className="mt-0.5 line-clamp-1 text-fg-subtle">{f.answer}</span>
            </span>
            <Toggle on label="Published" />
          </li>
        ))}
      </ul>
    </AppFrame>
  );
}
