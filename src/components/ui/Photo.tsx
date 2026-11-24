import Image from "next/image";
import { IMAGES, type ImageKey } from "@/data/images";
import { cn } from "@/lib/utils";

/**
 * next/image wrapper for the representative photo library.
 * `fill` mode: the parent sets the aspect ratio (no layout shift).
 */
export function Photo({
  image,
  alt,
  sizes,
  className,
  imgClassName,
  preload,
  showNote,
  quality = 75,
}: {
  image: ImageKey;
  alt?: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  showNote?: boolean;
  quality?: 70 | 75 | 85;
}) {
  const img = IMAGES[image];
  return (
    <div className={cn("relative overflow-hidden bg-surface-muted", className)}>
      <Image
        src={img.src}
        alt={alt ?? img.alt}
        fill
        sizes={sizes}
        quality={quality}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className={cn("object-cover", imgClassName)}
      />
      {showNote && (
        <span className="absolute bottom-2 right-2 rounded-full bg-emerald-950/60 px-2 py-0.5 text-[10px] font-medium tracking-wide text-ivory-50 backdrop-blur">
          Representative image
        </span>
      )}
    </div>
  );
}
