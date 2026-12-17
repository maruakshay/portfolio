"use client";

import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { profile } from "@/lib/content";
import { worlds } from "@/lib/story";
import { Clapper } from "./clapper";
import { Reveal } from "@/components/home/motion";

/**
 * A muted loop that loads and plays only while on screen. It has no src until
 * it first scrolls into view, so the copy hidden by CSS (phone vs desktop
 * layout) never downloads.
 */
function Loop({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.getAttribute("src")) v.src = `${src}.mp4`;
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce, src]);
  return (
    <video
      ref={ref}
      poster={`${src}.jpg`}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className="block aspect-video w-full rounded-[20px] object-cover lg:w-auto lg:max-w-[34rem] lg:h-[min(32svh,19rem)]"
    />
  );
}

function Meta({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <p
      className={`flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.72rem] uppercase tracking-[0.12em] ${
        dark ? "text-canvas/55" : "text-ink-faint"
      }`}
    >
      {items.map((t, i) => (
        <span key={t} className="flex items-center gap-3">
          {i > 0 && <span aria-hidden className={`h-px w-4 ${dark ? "bg-canvas/30" : "bg-ink/25"}`} />}
          {t}
        </span>
      ))}
    </p>
  );
}

function WorkPanel() {
  const w = worlds.work;
  return (
    <div className="flex h-full flex-col justify-center gap-8 px-6 py-16 sm:px-10 lg:gap-[min(1.5rem,2.6svh)] lg:px-14 lg:pb-10 lg:pt-24">
      <Meta items={[w.tag, w.camera, w.lens]} />
      <h3 className="max-w-[14ch] text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.05em] lg:text-[clamp(2rem,min(4vw,6.2svh),3.6rem)]">
        {w.title}
      </h3>
      <Loop src="/broll/apps" label="B-roll: miii-cli fixing its own failing test" />
      <p className="max-w-[40ch] text-[1.08rem] leading-[1.6] text-ink/70">{w.body}</p>
      <ul className="flex flex-wrap gap-2">
        {w.items.map((t) => (
          <li key={t} className="rounded-full border border-rule bg-canvas-deep px-3.5 py-1.5 text-[0.9rem] text-ink/75">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PlayPanel() {
  const p = worlds.play;
  return (
    <div className="flex h-full flex-col justify-center gap-8 bg-ink px-6 py-16 text-canvas sm:px-10 lg:gap-[min(1.5rem,2.6svh)] lg:px-14 lg:pb-10 lg:pt-24">
      <Meta items={[p.tag, p.camera, p.lens]} dark />
      <h3 className="max-w-[14ch] text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-canvas lg:text-[clamp(2rem,min(4vw,6.2svh),3.6rem)]">
        {p.title}
      </h3>
      <Loop src="/broll/builds" label="B-roll: a 3D eye built for fun, shared on @akshaay.builds" />
      <p className="max-w-[40ch] text-[1.08rem] leading-[1.6] text-canvas/70">{p.body}</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={profile.instagramBuilds}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 text-[0.98rem] font-semibold text-ink transition-transform hover:-translate-y-0.5"
        >
          {p.handle}
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
        <a href={profile.instagramLifts} target="_blank" rel="noopener noreferrer" className="link-underline text-[0.95rem] text-canvas/70 hover:text-canvas">
          {p.also}
        </a>
      </div>
    </div>
  );
}

/**
 * Scene 03: intercut. On wide screens the scene holds still (sticky) while you
 * scroll, and a wipe sweeps the night world across the day world until they sit
 * side by side as a split screen. A "CUT TO:" card rides the edge of the wipe.
 * On phones, and with reduced motion, the two worlds simply stack.
 */
export function TwoWorlds() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const edge = useTransform(scrollYProgress, [0.08, 0.6], [100, 50], { clamp: true });
  const clip = useMotionTemplate`inset(0 0 0 ${edge}%)`;
  const left = useMotionTemplate`${edge}%`;

  return (
    <section id="worlds" data-nav="story" aria-labelledby="worlds-title" className="pt-16 sm:pt-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Clapper n="04" slug={worlds.slug} />
        <Reveal>
        <h2
          id="worlds-title"
          className="rack mt-12 text-[clamp(2.8rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.06em]"
        >
          {worlds.title[0]}
          <br />
          <span className="text-ink/55">{worlds.title[1]}</span>
        </h2>
        </Reveal>
      </div>

      {/* Phones and reduced motion: stacked */}
      <div className={`mt-20 ${reduce ? "" : "lg:hidden"}`}>
        <WorkPanel />
        <p className="bg-ink px-6 pt-10 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-sun sm:px-10">Cut to:</p>
        <PlayPanel />
        <p className="mx-auto max-w-6xl px-6 py-16 text-[clamp(1.3rem,2.4vw,2rem)] font-medium tracking-[-0.03em] text-ink sm:px-10">
          {worlds.bridge}
        </p>
      </div>

      {/* Wide screens: sticky wipe into a split screen */}
      {!reduce && (
        <div ref={ref} className="relative mt-20 hidden h-[200vh] lg:block">
          <div className="sticky top-0 h-[100svh] overflow-hidden">
            <div className="absolute inset-0 grid grid-cols-2">
              <div className="col-span-1">
                <WorkPanel />
              </div>
            </div>
            <motion.div style={{ clipPath: clip }} className="absolute inset-0 grid grid-cols-2 bg-ink">
              <div aria-hidden className="col-span-1" />
              <div className="col-span-1">
                <PlayPanel />
              </div>
            </motion.div>
            {/* The edge of the wipe, with its cut card */}
            <motion.div aria-hidden style={{ left }} className="absolute inset-y-0 w-px bg-sun">
              <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-sun px-3 py-1.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.14em] text-ink">
                Cut to:
              </span>
            </motion.div>
          </div>
        </div>
      )}
      {!reduce && (
        <p className="mx-auto hidden max-w-6xl px-10 pb-8 pt-20 text-[clamp(1.3rem,2.4vw,2rem)] font-medium tracking-[-0.03em] text-ink lg:block">
          {worlds.bridge}
        </p>
      )}
    </section>
  );
}
