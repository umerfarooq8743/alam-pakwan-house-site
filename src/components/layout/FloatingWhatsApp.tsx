"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { cn } from "@/lib/utils";
import { waHref, waMessages } from "@/lib/whatsapp";

/** Floating WhatsApp button (CSS transitions only). The message adapts to the page the visitor is on. */
export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const message = pathname.startsWith("/business-platform") || pathname.startsWith("/platform") ? waMessages.platform() : waMessages.general();
  if (!visible) return null;

  return (
    <a
      href={waHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Alam Pakwan House on WhatsApp"
      data-testid="floating-whatsapp"
      className={cn(
        "animate-pop-in no-print fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_14px_30px_-10px_rgb(31_143_78/0.7)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:bottom-6 sm:right-6",
      )}
    >
      <span className="absolute inset-0 rounded-full bg-whatsapp animate-pulse-ring" aria-hidden="true" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  );
}
