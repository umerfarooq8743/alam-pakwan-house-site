"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { MAIN_NAV, PLATFORM_NAV } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";
import { showcaseNotice } from "@/data/showcase-notice";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  const menuRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the dropdown on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setPlatformOpen(false);
  }

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const platformActive = PLATFORM_NAV.some((l) => isActive(l.href));

  // Click-to-open dropdown; closes on outside click or Escape.
  useEffect(() => {
    if (!platformOpen) return;
    const onDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setPlatformOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPlatformOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [platformOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300",
        scrolled ? "border-b border-border bg-bg/80 shadow-[0_8px_30px_-20px_rgb(7_28_22/0.35)] backdrop-blur-xl" : "border-b border-transparent bg-bg/0",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-fg">
        Skip to content
      </a>
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" className="shrink-0 rounded-lg" aria-label="Alam Pakwan House home">
          <Logo className="h-10 sm:h-11" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {MAIN_NAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[0.92rem] font-semibold transition-colors",
                    isActive(l.href) ? "text-heading" : "text-fg-muted hover:text-heading",
                  )}
                >
                  {l.label}
                  {isActive(l.href) && (
                    <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-accent" aria-hidden="true" />
                  )}
                </Link>
              </li>
            ))}
            <li className="relative" ref={menuRef}>
              <button
                type="button"
                aria-expanded={platformOpen}
                aria-controls="platform-menu"
                onClick={() => setPlatformOpen((v) => !v)}
                onKeyDown={(e) => e.key === "Escape" && setPlatformOpen(false)}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.92rem] font-semibold transition-colors",
                  platformActive ? "text-heading" : "text-fg-muted hover:text-heading",
                )}
              >
                Business platform
                <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", platformOpen && "rotate-180")} aria-hidden="true" />
              </button>
              {platformOpen && (
                  <div
                    id="platform-menu"
                    className="animate-pop-in absolute right-0 top-full mt-2 w-[25rem] origin-top-right rounded-2xl border border-border bg-bg-elevated/95 p-2 shadow-lift backdrop-blur-xl"
                  >
                    <ul>
                      {PLATFORM_NAV.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            onKeyDown={(e) => e.key === "Escape" && setPlatformOpen(false)}
                            className={cn("block rounded-xl px-4 py-3 transition-colors hover:bg-surface-muted", isActive(l.href) && "bg-surface-muted")}
                          >
                            <span className="block text-sm font-semibold text-heading">{l.label}</span>
                            <span className="block text-xs text-fg-subtle">{l.description}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <p className="border-t border-border px-4 pb-2 pt-3 text-[11px] text-fg-subtle">Product showcase with demonstration data. Not connected to live systems.</p>
                  </div>
                )}
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={showcaseNotice.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm hidden sm:inline-flex">
            {showcaseNotice.cta.label}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
