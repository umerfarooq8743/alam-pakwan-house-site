import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-36">
      <div className="pointer-events-none absolute left-1/2 top-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
      <div className="container-page relative text-center">
        <LogoMark className="mx-auto h-20 w-20" animate />
        <p className="eyebrow mt-8">Error 404</p>
        <h1 className="mt-4 text-display-xl">This deg is empty</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-fg-muted">The page you’re looking for has moved or doesn’t exist. Let’s get you back to the food.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary btn-lg">
            Back to home
          </Link>
          <Link href="/menu" className="btn btn-outline btn-lg">
            Browse the menu
          </Link>
        </div>
      </div>
    </section>
  );
}
