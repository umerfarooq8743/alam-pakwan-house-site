"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { IMAGES } from "@/data/images";
import { GALLERY_CATEGORIES, type GalleryItem } from "@/data/types";
import { cn } from "@/lib/utils";

/** Framer Motion respects the visitor’s reduced-motion setting. */
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <MotionConfig reducedMotion="user">
      <GalleryGridInner items={items} />
    </MotionConfig>
  );
}

function GalleryGridInner({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<"All" | (typeof GALLERY_CATEGORIES)[number]>("All");
  const [index, setIndex] = useState<number | null>(null);
  const visible = filter === "All" ? items : items.filter((g) => g.category === filter);
  const current = index != null ? visible[index] : null;

  const step = useCallback((dir: 1 | -1) => setIndex((i) => (i == null ? i : (i + dir + visible.length) % visible.length)), [visible.length]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
        {(["All", ...GALLERY_CATEGORIES] as const).map((c) => {
          const count = c === "All" ? items.length : items.filter((g) => g.category === c).length;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              data-testid={`gallery-filter-${c}`}
              className={cn(
                "relative min-h-10 rounded-full border px-4 text-sm font-semibold transition-colors",
                filter === c ? "border-transparent text-primary-fg" : "border-border text-fg-muted hover:border-accent",
              )}
            >
              {filter === c && <motion.span layoutId="gallery-chip" className="absolute inset-0 rounded-full bg-primary" />}
              <span className="relative">
                {c} <span className="opacity-70">({count})</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-8 columns-2 gap-3 sm:gap-4 md:columns-3 xl:columns-4" data-testid="gallery-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((g, i) => {
            const img = IMAGES[g.image];
            return (
              <motion.li
                key={g.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="mb-3 break-inside-avoid sm:mb-4"
              >
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group relative block w-full overflow-hidden rounded-2xl"
                  aria-label={`Open photo: ${g.title}`}
                  data-testid="gallery-item"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width:1280px) 24vw, (min-width:768px) 32vw, 48vw"
                    className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
                    loading={i < 4 ? "eager" : "lazy"}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-emerald-950/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
                  <span className="absolute inset-x-0 bottom-0 translate-y-2 p-3 text-left font-display text-ivory-50 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {g.title}
                  </span>
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      <Dialog.Root open={current != null} onOpenChange={(o) => !o && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-emerald-950/92 backdrop-blur-md" />
          <Dialog.Content
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 outline-none sm:p-10"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
            aria-describedby={undefined}
            data-testid="lightbox"
          >
            {current && (
              <>
                <Dialog.Title className="sr-only">{current.title}</Dialog.Title>
                <AnimatePresence mode="wait">
                  <motion.figure
                    key={current.id}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className="flex max-h-full w-full max-w-5xl flex-col items-center"
                  >
                    <Image
                      src={IMAGES[current.image].src}
                      alt={IMAGES[current.image].alt}
                      width={IMAGES[current.image].width}
                      height={IMAGES[current.image].height}
                      sizes="(min-width:1024px) 70vw, 95vw"
                      quality={85}
                      className="max-h-[78vh] w-auto rounded-2xl object-contain shadow-2xl"
                    />
                    <figcaption className="mt-4 text-center text-ivory-100">
                      <span className="font-display text-xl">{current.title}</span>
                      <span className="block text-xs text-ivory-200/60">
                        {current.category} · Representative image · {index! + 1} / {visible.length}
                      </span>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
                <button type="button" onClick={() => step(-1)} className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ivory-50/10 text-ivory-50 hover:bg-ivory-50/20 sm:left-6" aria-label="Previous photo">
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ivory-50/10 text-ivory-50 hover:bg-ivory-50/20 sm:right-6" aria-label="Next photo">
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
                <Dialog.Close className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-ivory-50/10 text-ivory-50 hover:bg-ivory-50/20" aria-label="Close photo">
                  <X className="h-6 w-6" aria-hidden="true" />
                </Dialog.Close>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
