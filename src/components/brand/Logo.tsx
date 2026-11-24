import { cn } from "@/lib/utils";
import { MARK, WORDMARK } from "./logoPaths";

/**
 * The original "Degh Arch" logo (a Mughal arch framing a degh with rising steam),
 * rendered from the original project's generated paths so it stays crisp and
 * follows the theme. Colours use CSS variables set per theme.
 */
function MarkPaths({ animate = false }: { animate?: boolean }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={MARK.arch} stroke="var(--logo-accent)" strokeWidth={2.6} />
      <path d={MARK.base} stroke="var(--logo-accent)" strokeWidth={2.6} />
      <path d={MARK.degh} fill="var(--logo-ink)" />
      <path d={MARK.band} stroke="var(--logo-band)" strokeWidth={1.3} />
      {MARK.steam.map((d, i) => (
        <path
          key={d}
          d={d}
          stroke="var(--logo-accent)"
          strokeWidth={2}
          className={animate ? "motion-safe:animate-steam" : undefined}
          style={animate ? { animationDelay: `${i * 0.4}s` } : undefined}
        />
      ))}
    </g>
  );
}

type Tone = "auto" | "light" | "dark";
const toneClass: Record<Tone, string> = {
  // auto: follows the site theme
  auto: "[--logo-ink:var(--color-emerald-800)] [--logo-accent:#96773F] [--logo-band:#F7F2E8] dark:[--logo-ink:#F7F2E8] dark:[--logo-accent:var(--color-gold-500)] dark:[--logo-band:var(--color-emerald-900)]",
  // light background
  light: "[--logo-ink:var(--color-emerald-800)] [--logo-accent:#96773F] [--logo-band:#F7F2E8]",
  // dark background
  dark: "[--logo-ink:#F7F2E8] [--logo-accent:var(--color-gold-500)] [--logo-band:var(--color-emerald-900)]",
};

export function LogoMark({ className, tone = "auto", title, animate }: { className?: string; tone?: Tone; title?: string; animate?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-10 w-10", toneClass[tone], className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <MarkPaths animate={animate} />
    </svg>
  );
}

export function Logo({ className, tone = "auto" }: { className?: string; tone?: Tone }) {
  const nameW = WORDMARK.name.width;
  const houseW = WORDMARK.house.width;
  const houseX = (nameW - houseW) / 2;
  return (
    <svg viewBox={`0 0 ${Math.ceil(100 + nameW + 4)} 80`} className={cn("h-11 w-auto", toneClass[tone], className)} role="img" aria-label="Alam Pakwan House">
      <g transform="scale(1.25)">
        <MarkPaths />
      </g>
      <g transform="translate(100 10)">
        <path d={WORDMARK.name.d} fill="var(--logo-ink)" />
      </g>
      <g transform={`translate(${100 + houseX} 72)`}>
        <path d={WORDMARK.house.d} fill="var(--logo-accent)" />
      </g>
      <path d={`M100 64H${100 + houseX - 10}M${100 + houseX + houseW + 10} 64H${100 + nameW}`} stroke="var(--logo-accent)" strokeWidth={1} strokeLinecap="round" />
    </svg>
  );
}

/** Shared clip-path used by `.clip-arch` image frames. Rendered once in the root layout. */
export function ArchClipDef() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <clipPath id="arch-clip" clipPathUnits="objectBoundingBox">
          <path d="M0,1 V0.34 C0,0.22 0.13,0.16 0.27,0.11 C0.38,0.075 0.46,0.04 0.5,0 C0.54,0.04 0.62,0.075 0.73,0.11 C0.87,0.16 1,0.22 1,0.34 V1 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
