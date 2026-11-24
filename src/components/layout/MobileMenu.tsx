"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type React from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { BUSINESS, telHref } from "@/config/business";
import { MAIN_NAV, PLATFORM_NAV } from "@/data/navigation";
import { waHref, waMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  const links = [{ href: "/", label: "Home" }, ...MAIN_NAV, { href: "/contact", label: "Contact" }];

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg lg:hidden"
          aria-label="Open menu"
          data-testid="mobile-menu-button"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-emerald-950/50 backdrop-blur-sm data-[state=open]:animate-in lg:hidden" />
        <Dialog.Content
          className="animate-drawer-in fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col overflow-y-auto bg-bg-elevated shadow-2xl outline-none lg:hidden"
          aria-describedby={undefined}
          data-testid="mobile-menu"
        >
          <div className="flex h-[4.5rem] items-center justify-between border-b border-border px-4">
            <Logo className="h-9" />
            <Dialog.Close className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border" aria-label="Close menu">
              <X className="h-5 w-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Title className="sr-only">Site menu</Dialog.Title>
          <nav aria-label="Mobile" className="flex-1 px-4 py-6">
            <ul className="space-y-1">
              {links.map((l, i) => (
                <li key={l.href} className="animate-slide-in" style={{ "--d": `${40 * i}ms` } as React.CSSProperties}>
                  <Link
                    href={l.href}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center rounded-xl px-3 font-display text-2xl text-heading transition-colors hover:bg-surface-muted",
                      pathname === l.href && "bg-surface-muted",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-8 px-3">Business platform</p>
            <ul className="mt-2 space-y-0.5">
              {PLATFORM_NAV.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex min-h-11 items-center rounded-xl px-3 text-[0.95rem] font-semibold text-fg-muted hover:bg-surface-muted hover:text-heading">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-2 border-t border-border p-4">
            <a href={waHref(waMessages.general())} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
            </a>
            <a href={telHref()} className="btn btn-outline">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call {BUSINESS.phone}
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
