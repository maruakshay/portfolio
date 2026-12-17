import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { callHref, profile } from "@/lib/content";
import { community, credits, nextScene, shots, why } from "@/lib/story";
import { showcase } from "@/lib/showcase";
import { ShowcaseGrid } from "@/components/showcase/grid";
import { deepDives } from "@/lib/content";

const showcaseCount = showcase.length;
import { Reveal } from "@/components/home/motion";
import { Viewfinder, type Move } from "./viewfinder";
import { Clapper } from "./clapper";

function Scene({
  id,
  nav,
  children,
  className = "",
}: {
  id: string;
  nav: "hey" | "story" | "work" | "showcase";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} data-nav={nav} className={`px-6 py-24 sm:px-10 sm:py-32 lg:py-40 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

/** Scene 01: the why. Big type, lots of air, one answer. */
export function Why() {
  return (
    <Scene id="why" nav="story">
      <Clapper n="05" slug={why.slug} />
      <Reveal delay={0.05}>
        <h2 className="rack mt-16 text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
          {why.lines[0]}
          <br />
          <span className="relative inline-block">
            <span aria-hidden className="absolute inset-x-[-0.08em] bottom-[0.06em] -z-10 h-[0.38em] rounded-sm bg-sun" />
            {why.lines[1]}
          </span>
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-16 max-w-[34ch] text-[clamp(1.3rem,2.3vw,2rem)] font-medium leading-[1.35] tracking-[-0.025em] text-ink/80 sm:ml-[20%]">
          {why.answer}
        </p>
        <p className="mt-10 font-mono text-[0.75rem] uppercase tracking-[0.12em] text-ink-faint sm:ml-[20%]">{why.note}</p>
      </Reveal>
    </Scene>
  );
}

const MOVES: Record<string, Move> = { features: "tilt", apps: "dolly", security: "crane" };

/** Scene 02: what I create. One shot per craft, each with its b-roll. */
export function Work() {
  return (
    <Scene id="work" nav="work">
      <Clapper n="02" slug="INT. THE WORKSHOP — DAY" take="3" />
      <Reveal>
        <h2 className="rack mt-12 max-w-[16ch] text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
          What I create.
        </h2>
      </Reveal>

      <ol className="mt-20 space-y-28 sm:mt-24 sm:space-y-40">
        {shots.map((s, i) => (
          <li key={s.id} className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
              <Viewfinder
                src={`/broll/${s.id}`}
                label={`B-roll: ${s.credit}`}
                camera={s.camera}
                take={`Shot ${s.n} · ${s.take}`}
                lens={s.lens}
                move={MOVES[s.id]}
              />
            </div>
            <Reveal className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">Shot {s.n}</p>
              <h3 className="mt-4 text-[clamp(2.4rem,4.5vw,4rem)] font-semibold leading-none tracking-[-0.05em]">
                {s.title}
              </h3>
              <p className="mt-6 max-w-[38ch] text-[1.15rem] leading-[1.6] text-ink/75">{s.line}</p>
              <div className="mt-10 border-l-2 border-sun pl-5">
                <p className="text-[0.95rem] font-semibold text-ink">{s.credit}</p>
                <p className="mt-1 max-w-[38ch] text-[0.98rem] leading-[1.55] text-ink-muted">{s.proof}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.95rem] font-medium text-ink">
                  {s.caseStudy && (
                    <Link href={`/work/${s.caseStudy}`} className="link-underline">
                      Read the case study
                    </Link>
                  )}
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-1.5"
                  >
                    {s.hrefLabel}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-28 border-t border-ink/15 pt-10 sm:mt-36">
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-ink-faint">Case studies · how they were built</p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {deepDives.map((d) => (
            <li key={d.slug}>
              <Link
                href={`/work/${d.slug}`}
                className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-5 py-2.5 text-[1rem] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
              >
                {d.name}
                <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Scene>
  );
}

/** Scene 03: the showcase. Six projects in a grid, then a link to all of them. */
export function Showcase() {
  return (
    <Scene id="showcase" nav="showcase" className="pt-8 sm:pt-16 lg:pt-16">
      <Clapper n="03" slug="EXT. THE SHOWROOM — GOLDEN HOUR" take={String(showcaseCount)} />
      <Reveal>
        <h2 className="rack mt-12 max-w-[16ch] text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
          Things I&apos;ve shipped.
        </h2>
        <p className="mt-8 max-w-[44ch] text-[1.15rem] leading-[1.6] text-ink/75">
          A 3D city, a medical bill checker, brain and eye atlases, games and more. Click any one to open the real
          thing.
        </p>
      </Reveal>
      <div className="mt-16 sm:mt-20">
        <ShowcaseGrid limit={6} />
      </div>
      <Reveal className="mt-20 sm:mt-24">
        <a
          href="/showcase"
          className="group flex flex-col items-start justify-between gap-6 rounded-[18px] border border-ink/10 bg-white/70 p-8 transition-colors hover:border-ink/30 hover:bg-sun-soft/40 sm:flex-row sm:items-center sm:p-12"
        >
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">Showcase · {showcaseCount} projects</p>
            <p className="mt-3 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-ink">
              See all {showcaseCount}.
            </p>
            <p className="mt-3 max-w-[48ch] text-ink-muted">Games, gym software, a food label scanner, brand sites and more, with filters.</p>
          </div>
          <span className="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-ink text-sun transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="size-7" aria-hidden />
          </span>
        </a>
      </Reveal>
    </Scene>
  );
}

/**
 * Scene 01: the story so far, right after the opening, because a senior
 * résumé is the strongest proof on the page. Set as a call sheet: one row per
 * role, years in mono, the company large. Dense on purpose; the air is around it.
 */
export function Credits() {
  return (
    <Scene id="story" nav="story">
      <Clapper n="01" slug="Montage — six years" take={String(credits.length)} />
      <div className="mt-12 grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <h2 className="rack max-w-[14ch] text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
            Six years of shipping AI.
          </h2>
          <p className="mt-8 max-w-[40ch] text-[1.15rem] leading-[1.6] text-ink/75">
            From enterprise assistants to a startup I founded and sold. Here is the person you would work with.
          </p>
        </Reveal>
        {/* The one real photo, framed as a film still. */}
        <Reveal delay={0.1} className="lg:col-span-5">
          <figure className="still relative mx-auto w-full max-w-[22rem] lg:ml-auto lg:mr-0">
            <div className="overflow-hidden rounded-[24px] bg-canvas-shade shadow-[0_40px_80px_-40px_rgba(20,20,20,0.45)] ring-1 ring-rule">
              <Image
                src="/akshay-portrait.jpg"
                alt="Akshay Maru, smiling, in a black t-shirt"
                width={560}
                height={700}
                sizes="(min-width: 1024px) 22rem, 80vw"
                className="still-img block aspect-[4/5] w-full object-cover"
              />
            </div>
            <span
              aria-hidden
              className="absolute -left-3 top-6 -rotate-6 rounded-full bg-sun px-3 py-1.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.14em] text-ink shadow-[0_10px_24px_-12px_rgba(20,20,20,0.5)]"
            >
              Still · 2026
            </span>
            <figcaption className="mt-4 flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-faint">
              <span className="h-px w-6 bg-ink/30" aria-hidden />
              Akshay Maru · India · freelance
            </figcaption>
          </figure>
        </Reveal>
      </div>
      <ol className="mt-16 border-t border-ink/15 sm:mt-20">
        {credits.map((c, i) => (
          <Reveal
            as="li"
            key={c.where}
            delay={i * 0.04}
            className="group grid gap-x-8 gap-y-1 border-b border-ink/15 py-6 sm:grid-cols-12 sm:items-baseline sm:py-7"
          >
            <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-ink-faint sm:col-span-2">{c.years}</p>
            <p className="text-[clamp(1.5rem,2.6vw,2.2rem)] font-semibold leading-tight tracking-[-0.04em] text-ink sm:col-span-6">
              <span className="bg-[linear-gradient(var(--color-sun),var(--color-sun))] bg-[length:0%_0.32em] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-out group-hover:bg-[length:100%_0.32em]">
                {c.where}
              </span>
            </p>
            <p className="text-[1rem] text-ink-muted sm:col-span-4 sm:text-right">{c.role}</p>
          </Reveal>
        ))}
      </ol>
    </Scene>
  );
}

/** Scene 04: the community. Wide shot, the people the work is for. */
export function Community() {
  return (
    <Scene id="community" nav="story" className="!pt-0 bg-[linear-gradient(180deg,transparent,#fff7d6_30%,#fff7d6_70%,transparent)]">
      <Clapper n="06" slug={community.slug} />
      <Reveal>
        <h2 className="rack mt-12 text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
          {community.title[0]}
          <br />
          <span className="text-ink/55">{community.title[1]}</span>
        </h2>
      </Reveal>

      <div className="mt-16 grid items-start gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Viewfinder
            src="/broll/community"
            label="B-roll: people gather around what gets built"
            camera={community.camera}
            take="Shot 05 · Take 1"
            lens="16mm · wide"
            move="pull"
          />
        </div>
        <Reveal className="lg:col-span-5 lg:pt-6">
          <p className="max-w-[38ch] text-[1.15rem] leading-[1.6] text-ink/75">{community.body}</p>
          <dl className="mt-12 space-y-8">
            {community.stats.map((s) => (
              <div key={s.k} className="flex flex-row-reverse items-baseline justify-end gap-5">
                <dt className="text-[0.98rem] leading-snug text-ink-muted">{s.k}</dt>
                <dd className="w-[4.5ch] shrink-0 text-[2.4rem] font-semibold leading-none tracking-[-0.05em] text-ink">
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-[0.98rem] font-medium text-ink">
            <a href={profile.instagramLifts} target="_blank" rel="noopener noreferrer" className="link-underline">
              @akshaay.lifts
            </a>
            <a href={profile.instagramBuilds} target="_blank" rel="noopener noreferrer" className="link-underline">
              @akshaay.builds
            </a>
            <a href="/cerebral-palsy" className="link-underline">
              Cerebral palsy guide
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-underline">
              GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </Scene>
  );
}

/** Scene 05 and the end card. */
export function NextScene() {
  const book = callHref();
  const external = book.startsWith("http");
  return (
    <>
      <section id="next" className="relative isolate overflow-hidden px-6 pb-24 pt-32 sm:px-10 sm:pb-32 sm:pt-48">
        <div aria-hidden className="sun-wash absolute inset-x-0 bottom-0 -z-10 h-[90%] rotate-180" />
        <div className="mx-auto max-w-6xl">
          <Clapper n="08" slug={nextScene.slug} />
          <Reveal>
            <h2 className="rack mt-12 text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
              {nextScene.title[0]}
              <br />
              {nextScene.title[1]}
            </h2>
            <p className="mt-12 max-w-[40ch] text-[1.2rem] leading-[1.6] text-ink/75">{nextScene.body}</p>
            <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <a href={book} target={external ? "_blank" : undefined} rel="noopener noreferrer" className="btn-notch">
                Book a free 20-minute call
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <a href="/chat" className="btn-ghost min-h-[56px]">
                Ask my AI about me
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <footer className="px-6 pb-12 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-faint">
            Fade out. · {profile.name} · Senior creative AI developer
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-ink-muted">
            <li><a className="link-underline hover:text-ink" href={`mailto:${profile.email}`}>Email</a></li>
            <li><a className="link-underline hover:text-ink" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className="link-underline hover:text-ink" href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé</a></li>
            <li><a className="link-underline hover:text-ink" href="/checklist">AI checklist</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
