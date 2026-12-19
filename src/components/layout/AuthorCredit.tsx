import type { ReactElement } from "react";
import { ArrowUpRight, Globe } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/WhatsAppIcon";
import { Reveal } from "@/components/ui/Reveal";
import { author, authorCreditSentence, authorLinkLabel, authorLinkRel, getAuthorProfile } from "@/config/author";
import { BUSINESS } from "@/config/business";
import { AuthorProfileKind } from "@/data/types";
import { cn } from "@/lib/utils";

function ProfileGlyph({ kind, className }: { kind: AuthorProfileKind; className?: string }): ReactElement {
  switch (kind) {
    case AuthorProfileKind.GitHub:
      return <GitHubIcon className={className} />;
    case AuthorProfileKind.LinkedIn:
      return <LinkedInIcon className={className} />;
    case AuthorProfileKind.Portfolio:
      return <Globe className={className} aria-hidden="true" />;
  }
}

/** Compact credit for the dark footer: name plus icon links. */
export function AuthorCredit({ className }: { className?: string }) {
  const portfolio = getAuthorProfile(AuthorProfileKind.Portfolio);
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-3", className)}>
      <p>
        Website &amp; platform designed and engineered by{" "}
        <a href={portfolio.href} target="_blank" rel={authorLinkRel(portfolio.kind)} className="link-underline font-medium text-gold-300 hover:text-gold-200">
          {author.name}
        </a>
      </p>
      <ul className="flex items-center gap-2" aria-label={`${author.name} online`}>
        {author.profiles.map((profile) => (
          <li key={profile.kind}>
            <a
              href={profile.href}
              target="_blank"
              rel={authorLinkRel(profile.kind)}
              aria-label={authorLinkLabel(profile)}
              title={profile.label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory-50/15 text-ivory-200/80 transition-colors hover:border-gold-400 hover:text-gold-300"
            >
              <ProfileGlyph kind={profile.kind} className="h-4 w-4" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Full credit section for the business platform page. */
export function AuthorSpotlight() {
  return (
    <section className="jaali relative overflow-hidden bg-emerald-950 py-20 text-ivory-100 sm:py-24" aria-labelledby="built-by-title">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" aria-hidden="true" />
      <div className="container-page relative">
        <Reveal className="grid gap-10 rounded-3xl border border-ivory-50/10 bg-ivory-50/[0.03] p-8 sm:p-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14">
          <div>
            <p className="eyebrow flex items-center gap-3 !text-gold-400">
              <span className="h-px w-8 bg-current opacity-60" aria-hidden="true" />
              Designed &amp; engineered by
            </p>
            <h2 id="built-by-title" className="mt-4 text-display-lg !text-ivory-50">
              {author.name}
            </h2>
            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-gold-300">{author.role}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ivory-200/80">
              {authorCreditSentence(`This website and the ${BUSINESS.name} business platform`, { plural: true })}
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {author.profiles.map((profile) => (
              <li key={profile.kind}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel={authorLinkRel(profile.kind)}
                  aria-label={authorLinkLabel(profile)}
                  className="group flex items-center gap-3.5 rounded-2xl border border-ivory-50/10 bg-emerald-900/40 px-4 py-3.5 transition-colors hover:border-gold-400/60"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-300" aria-hidden="true">
                    <ProfileGlyph kind={profile.kind} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ivory-50">{profile.label}</span>
                    <span className="block truncate text-xs text-ivory-200/60">{profile.handle}</span>
                  </span>
                  <ArrowUpRight
                    className="ml-auto h-4 w-4 shrink-0 text-ivory-200/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-300"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
