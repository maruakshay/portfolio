"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { callHref } from "@/lib/content";
import { opening } from "@/lib/story";

/** A loose hand-drawn loop and a tick, drawn over the first letter. */
function Scribble() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 160"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="scribble pointer-events-none absolute -left-[4%] -top-[12%] h-[125%] w-auto text-ink"
    >
      <path
        pathLength={1}
        strokeWidth={5}
        d="M118 30C88 10 30 22 16 66c-12 40 26 76 78 72 54-4 92-40 84-82-6-30-44-46-86-38"
      />
      <path pathLength={1} strokeWidth={5} d="M150 14l10-12M166 26l16-6M170 44h18" />
    </svg>
  );
}

/**
 * FADE IN. The opening shot, after the reference: a soft sun at the top, a
 * short hello, and the name set huge across the bottom of the frame. On scroll
 * the camera cranes up: the sun sinks and the name drifts toward the lens.
 */
export function Opening() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sunY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const sunOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const nameScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  // Letterbox: as the opening leaves, black bars close in to a 2.39:1 frame.
  // Starts late and stays thin, so it never covers the name on a phone.
  const bars = useTransform(scrollYProgress, [0.25, 0.75], ["0vh", "7vh"]);
  const book = callHref();

  return (
    <section
      ref={ref}
      id="top"
      data-nav="hey"
      aria-labelledby="opening-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pb-[5.5vw]"
    >
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: sunY, opacity: sunOpacity }}
        className="sun-wash absolute inset-0 -z-10"
      />

      <motion.div aria-hidden style={{ y: reduce ? undefined : sunY }} className="flare pointer-events-none absolute left-1/2 top-[14vh] -z-10 h-[3px] w-[70vw] -translate-x-1/2" />
      {!reduce && (
        <>
          <motion.div aria-hidden style={{ height: bars }} className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden bg-ink sm:block" />
          <motion.div aria-hidden style={{ height: bars }} className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden bg-ink sm:block" />
        </>
      )}

      <p
        className="fade-rise absolute right-6 top-24 hidden text-right font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-faint sm:right-10 sm:top-28 sm:block"
        style={{ animationDelay: "0.4s" }}
      >
        {opening.billing.join(" · ")}
      </p>

      <p className="fade-rise absolute left-6 top-24 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-faint sm:left-10 sm:top-28">
        Fade in:
      </p>

      <div className="flex flex-col gap-8 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between">
        <p
          className="fade-rise max-w-[30ch] text-[clamp(1.35rem,2.4vw,2.2rem)] font-medium leading-[1.25] tracking-[-0.025em] text-ink"
          style={{ animationDelay: "0.2s" }}
        >
          {opening.hello} <span className="text-ink/60">{opening.line}</span>
        </p>
        <div className="fade-rise flex flex-wrap items-center gap-x-6 gap-y-4" style={{ animationDelay: "0.45s" }}>
          <a href={book} target="_blank" rel="noopener noreferrer" className="btn-notch">
            {opening.cta}
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <a href="#work" className="link-underline inline-flex items-center gap-1.5 text-[1rem] font-medium text-ink">
            See the work
            <ArrowDown className="size-4" aria-hidden />
          </a>
        </div>
      </div>

      <motion.h1
        id="opening-title"
        style={reduce ? undefined : { scale: nameScale, y: nameY }}
        className="relative mt-[6vw] origin-bottom px-[3vw] text-[30vw] font-semibold leading-[0.84] tracking-[-0.075em] text-ink sm:mt-[3vw] sm:whitespace-nowrap sm:px-[2vw] sm:text-[18.5vw] sm:leading-[0.8]"
      >
        <span className="relative inline-block">
          <Scribble />
          <span className="relative">{opening.name[0]}</span>
        </span>
        <br className="sm:hidden" />
        <span className="hidden sm:inline"> </span>
        {opening.name[1]}
      </motion.h1>
    </section>
  );
}
