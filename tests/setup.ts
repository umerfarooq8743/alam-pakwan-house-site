import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";
import React from "react";

afterEach(() => cleanup());

// next/image → plain <img> in jsdom.
vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const { src, alt, fill: _fill, preload: _preload, fetchPriority: _fp, quality: _q, sizes: _s, ...rest } = props;
    void _fill;
    void _preload;
    void _fp;
    void _q;
    void _s;
    return React.createElement("img", { src: String(src), alt: String(alt ?? ""), ...rest });
  },
}));

// next/navigation for client components.
const nav = { pathname: "/", params: new URLSearchParams(), replace: vi.fn(), push: vi.fn() };
vi.mock("next/navigation", () => ({
  usePathname: () => nav.pathname,
  useSearchParams: () => nav.params,
  useRouter: () => ({ replace: nav.replace, push: nav.push, prefetch: vi.fn(), back: vi.fn() }),
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));
(globalThis as unknown as { __nav: typeof nav }).__nav = nav;

// jsdom gaps used by Framer Motion / Radix.
class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
Object.defineProperty(window, "IntersectionObserver", { writable: true, value: IO });
Object.defineProperty(globalThis, "IntersectionObserver", { writable: true, value: IO });
class RO {
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.defineProperty(window, "ResizeObserver", { writable: true, value: RO });
Object.defineProperty(globalThis, "ResizeObserver", { writable: true, value: RO });
window.matchMedia =
  window.matchMedia ||
  ((q: string) => ({ matches: false, media: q, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false }) as unknown as MediaQueryList);
window.scrollTo = (() => {}) as typeof window.scrollTo;
