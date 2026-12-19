import { buildHumansTxt } from "@/config/author";
import { BUSINESS } from "@/config/business";

// Static: generated once at build time from the author config.
export const dynamic = "force-static";

export function GET() {
  const body = buildHumansTxt({ site: BUSINESS.name, stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"] });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
