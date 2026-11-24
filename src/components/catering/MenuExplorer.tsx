"use client";

import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useId, useMemo, useState } from "react";
import { DishCard } from "@/components/catering/cards";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { DISHES } from "@/data/dishes";
import { MENU_CATEGORIES } from "@/data/menu-categories";
import { filterDishes, rankDishes } from "@/lib/menu-search";
import { cn } from "@/lib/utils";
import { waHref, waMessages } from "@/lib/whatsapp";

export function MenuExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const inputId = useId();

  const [query, setQuery] = useState(() => params.get("q") ?? "");
  const [category, setCategory] = useState(() => {
    const c = params.get("category");
    return c && MENU_CATEGORIES.some((x) => x.slug === c) ? c : "all";
  });
  const deferredQuery = useDeferredValue(query);

  // Keep the URL shareable without adding history entries on every keystroke.
  useEffect(() => {
    const sp = new URLSearchParams();
    if (deferredQuery.trim()) sp.set("q", deferredQuery.trim());
    if (category !== "all") sp.set("category", category);
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [deferredQuery, category, pathname, router]);

  const results = useMemo(() => rankDishes(filterDishes(DISHES, { query: deferredQuery, category }), deferredQuery), [deferredQuery, category]);
  const counts = useMemo(() => Object.fromEntries(MENU_CATEGORIES.map((c) => [c.slug, filterDishes(DISHES, { query: deferredQuery, category: c.slug }).length])), [deferredQuery]);
  const activeCat = MENU_CATEGORIES.find((c) => c.slug === category);

  const chips = [{ slug: "all", name: "All dishes", count: filterDishes(DISHES, { query: deferredQuery }).length }, ...MENU_CATEGORIES.map((c) => ({ slug: c.slug, name: c.name, count: counts[c.slug] }))];

  return (
    <div>
      <div className="sticky top-[4.5rem] z-30 -mx-4 border-b border-border bg-bg/85 px-4 py-4 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="relative max-w-xl">
          <label htmlFor={inputId} className="sr-only">
            Search the menu
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-fg-subtle" aria-hidden="true" />
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search biryani, kabab, chai…"
            className="input !rounded-full !pl-12 !pr-12"
            autoComplete="off"
            data-testid="menu-search"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full hover:bg-surface-muted" aria-label="Clear search">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="scrollbar-none -mx-4 mt-3 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Filter by category">
          <ul className="flex w-max gap-2 pb-1">
            {chips.map((c) => {
              const active = category === c.slug;
              return (
                <li key={c.slug}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(c.slug)}
                    data-testid={`category-${c.slug}`}
                    className={cn(
                      "relative inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
                      active ? "border-transparent bg-primary text-primary-fg shadow-[0_8px_18px_-12px_rgb(11_42_33/0.8)]" : "border-border text-fg-muted hover:border-accent hover:text-heading",
                    )}
                  >
                    <span className="relative">{c.name}</span>
                    <span className={cn("relative rounded-full px-1.5 text-[11px]", active ? "bg-primary-fg/20" : "bg-surface-muted")}>{c.count}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-2xl">{activeCat ? activeCat.name : "All dishes"}</h2>
        <p className="text-sm text-fg-subtle" aria-live="polite" data-testid="menu-count">
          {results.length} {results.length === 1 ? "dish" : "dishes"}
          {deferredQuery.trim() && <> matching “{deferredQuery.trim()}”</>}
        </p>
      </div>
      {activeCat && <p className="mt-1 max-w-2xl text-fg-muted">{activeCat.description}</p>}

      {results.length ? (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" key={`${category}|${deferredQuery}`}>
          {results.map((d, i) => (
            <li key={d.id} className="animate-pop-in" style={{ animationDelay: `${Math.min(i, 8) * 30}ms` }}>
                <DishCard dish={d} priority={i < 2} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-card border border-dashed border-border-strong p-10 text-center" data-testid="menu-empty">
          <p className="font-display text-2xl">No dishes match “{query}”.</p>
          <p className="mx-auto mt-2 max-w-md text-fg-muted">We cook many dishes on request. Ask us and we’ll tell you what we can prepare for your event.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" className="btn btn-outline" onClick={() => (setQuery(""), setCategory("all"))}>
              Clear filters
            </button>
            <a href={waHref(waMessages.dish(query || "a dish not on the menu"))} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

/** Server-rendered fallback (also what crawlers see before hydration). */
export function MenuExplorerFallback() {
  return (
    <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {DISHES.map((d, i) => (
        <li key={d.id}>
          <DishCard dish={d} priority={i < 2} />
        </li>
      ))}
    </ul>
  );
}
