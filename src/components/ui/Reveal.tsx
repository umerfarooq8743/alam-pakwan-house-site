"use client";

import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Variant = "up" | "left" | "right" | "fade" | "scale";
type Tag = "div" | "li" | "section" | "article" | "span" | "ol" | "ul";

/**
 * Scroll reveal with CSS transitions + one IntersectionObserver per element.
 * Deliberately not Framer Motion: this runs on every page, so it must be tiny.
 * Content is only hidden once JS has run (html.js), and reduced-motion users
 * see it immediately (see globals.css).
 */
function useReveal<T extends HTMLElement>(amount: number) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.shown = "";
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.shown = "";
            io.unobserve(e.target);
          }
        }
      },
      { threshold: amount, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [amount]);
  return ref;
}

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
  as = "div",
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: Variant;
  as?: Tag;
  amount?: number;
}) {
  const ref = useReveal<HTMLElement>(amount);
  return createElement(as, { ref, className, "data-reveal": variant, style: delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined }, children);
}

/** Parent that reveals its <StaggerItem> children one after another. */
export function Stagger({ children, className, as = "div", gap = 0.07 }: { children: ReactNode; className?: string; as?: Tag; gap?: number }) {
  const ref = useReveal<HTMLElement>(0.1);
  return createElement(as, { ref, className, "data-stagger": "", style: { "--stagger-gap": `${gap * 1000}ms` } as CSSProperties }, children);
}

export function StaggerItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: Tag }) {
  return createElement(as, { className, "data-stagger-item": "" }, children);
}
