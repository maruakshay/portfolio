import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/home/motion";
import { Clapper } from "@/components/story/clapper";
import { Reel } from "@/components/showcase/reel";
import { showcase } from "@/lib/showcase";
import { callHref } from "@/lib/content";

export const metadata: Metadata = {
  title: "Showcase",
  description:
    "Everything Akshay Maru has built and shipped to date: a 3D city with live traffic, a medical bill checker, 3D brain and eye atlases, a food label scanner, games, gym software and brand sites.",
  alternates: { canonical: "/showcase" },
  openGraph: { url: "/showcase", title: "Showcase · Akshay Maru" },
};

const count = (tag: string) => showcase.filter((s) => s.tags.includes(tag as never)).length;

export default function ShowcasePage() {
  const book = callHref();
  const stats = [
    { v: showcase.length, k: "projects shipped" },
    { v: showcase.filter((s) => s.status === "Live" || s.status === "Client").length, k: "live right now" },
    { v: count("3d"), k: "built in 3D" },
    { v: count("health"), k: "for health" },
  ];

  return (
    <div className="grain">
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden px-6 pb-10 pt-16 sm:px-10 sm:pt-24">
          <div aria-hidden className="sun-wash absolute inset-x-0 top-[-6rem] -z-10 h-[34rem] opacity-80" />
          <div className="mx-auto max-w-6xl">
            <Clapper n="∞" take={String(showcase.length)} slug="EXT. EVERYTHING I'VE SHIPPED — TO DATE" camera="Wide, all of it" />
            <Reveal delay={0.05}>
              <h1 className="rack mt-14 text-[clamp(3.2rem,10vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.065em]">
                The showcase.
                <br />
                <span className="relative inline-block">
                  <span aria-hidden className="absolute inset-x-[-0.06em] bottom-[0.08em] -z-10 h-[0.36em] rounded-sm bg-sun" />
                  All of it.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-12 max-w-[44ch] text-[clamp(1.15rem,1.9vw,1.5rem)] font-medium leading-[1.45] tracking-[-0.02em] text-ink/75">
                Products, 3D worlds, games and brand sites I designed, built and shipped myself. Six years of senior AI engineering,
                pointed at ideas I care about. Click any frame to open the real thing.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-8 border-t border-ink/10 pt-8 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.k} className="flex flex-col-reverse">
                    <dt className="mt-2 text-[0.95rem] text-ink-muted">{s.k}</dt>
                    <dd className="text-[clamp(2.4rem,4vw,3.4rem)] font-semibold leading-none tracking-[-0.05em] text-ink">
                      {s.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        <section aria-label="Projects" className="px-6 pb-32 pt-6 sm:px-10 sm:pb-48">
          <div className="mx-auto max-w-6xl">
            <Reel />
          </div>
        </section>

        <section aria-labelledby="credits-title" className="border-t border-ink/10 px-6 py-28 sm:px-10 sm:py-40">
          <div className="mx-auto max-w-6xl">
            <Clapper n="END" slug="Closing credits" camera="Slow roll" />
            <h2 id="credits-title" className="sr-only">
              Every project, in one list
            </h2>
            <ol className="mt-16 divide-y divide-ink/10 border-y border-ink/10">
              {showcase.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-5 transition-colors hover:bg-sun-soft/50 sm:grid-cols-[3rem_1.1fr_1fr_auto] sm:px-3"
                  >
                    <span className="font-mono text-[0.75rem] text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[1.2rem] font-semibold tracking-[-0.03em] text-ink sm:text-[1.4rem]">{s.title}</span>
                    <span className="hidden text-[0.95rem] text-ink-muted sm:block">{s.kind}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[0.72rem] text-ink-faint group-hover:text-ink">
                      <span className="hidden md:inline">{s.domain}</span>
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </a>
                </li>
              ))}
            </ol>

            <Reveal>
              <div className="mt-28 flex flex-col items-start gap-8 sm:mt-36">
                <h2 className="rack text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
                  Yours could be next.
                </h2>
                <p className="max-w-[44ch] text-[1.15rem] leading-[1.6] text-ink/75">
                  A product, a feature inside one, or a site that sells. Tell me what you want to build.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <a
                    href={book}
                    target={book.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="btn-notch"
                  >
                    Book a free 20-minute call
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                  <a href="/chat" className="btn-ghost min-h-[56px]">
                    Ask my AI about me
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
