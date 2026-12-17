import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

/** 404: the same sun and nav as the rest of the site, and two ways forward. */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="relative isolate flex min-h-[80svh] flex-col justify-center px-6 sm:px-10">
        <div aria-hidden className="sun-wash absolute inset-0 -z-10" />
        <div className="mx-auto w-full max-w-6xl">
          <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-ink-faint">404 · Cut. Wrong take.</p>
          <h1 className="mt-8 max-w-[14ch] text-[clamp(3rem,9vw,7rem)] font-semibold leading-[0.92] tracking-[-0.06em]">
            Nothing on this <em>page.</em>
          </h1>
          <p className="mt-8 max-w-[40ch] text-[1.2rem] leading-[1.6] text-ink/75">
            That link is broken or old. The work is still here.
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Link href="/" className="btn-notch">
              Back to the home page
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
            <Link href="/showcase" className="link-underline text-[1rem] font-medium text-ink">
              See all projects
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
