"use client";

import { useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SHOW_TAGS, STATUS_STYLE, showcase, type ShowItem, type ShowTag } from "@/lib/showcase";


/** The browser window each screenshot sits in. */
function Frame({ item, priority, sizes }: { item: ShowItem; priority?: boolean; sizes: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[14px] border shadow-[0_30px_60px_-34px_rgba(20,20,20,0.45)] transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:-translate-y-1 group-hover:shadow-[0_44px_80px_-36px_rgba(20,20,20,0.55)] ${
        item.dark ? "border-ink/80 bg-ink" : "border-ink/10 bg-white"
      }`}
    >
      <div
        className={`flex items-center gap-3 px-3.5 py-2.5 ${item.dark ? "bg-[#1d1d1f] text-canvas/60" : "bg-canvas-shade/70 text-ink-faint"}`}
      >
        <span aria-hidden className="flex gap-1.5">
          <i className="block size-2.5 rounded-full bg-[#ff5f57]" />
          <i className="block size-2.5 rounded-full bg-[#febc2e]" />
          <i className="block size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span
          className={`mx-auto truncate rounded-md px-3 py-0.5 font-mono text-[0.72rem] tracking-[0.02em] ${
            item.dark ? "bg-white/10" : "bg-white/80"
          }`}
        >
          {item.domain}
        </span>
        <span aria-hidden className="w-[2.6rem]" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={`/showcase/${item.id}.jpg`}
          alt={`${item.title}: the live site at ${item.domain}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.035]"
        />
        <span className="pointer-events-none absolute bottom-4 right-4 inline-flex translate-y-3 items-center gap-1.5 rounded-full bg-sun px-4 py-2 text-[0.88rem] font-semibold text-ink opacity-0 shadow-[0_10px_24px_-10px_rgba(20,20,20,0.5)] transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          Visit site
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </div>
    </div>
  );
}

function Meta({ item, n, total, big }: { item: ShowItem; n: number; total: number; big?: boolean }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">
          {String(n).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
        <span className={`rounded-full px-2.5 py-0.5 text-[0.72rem] font-semibold ${STATUS_STYLE[item.status]}`}>
          {item.status}
        </span>
      </div>
      <h3
        className={`mt-3 font-semibold leading-[0.98] tracking-[-0.05em] ${
          big ? "text-[clamp(2.4rem,4.6vw,4.2rem)]" : "text-[clamp(1.8rem,2.8vw,2.5rem)]"
        }`}
      >
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="rounded-sm outline-offset-4">
        <span className="bg-[linear-gradient(var(--color-sun),var(--color-sun))] bg-[length:0%_0.32em] bg-left-bottom bg-no-repeat pr-0.5 transition-[background-size] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:bg-[length:100%_0.32em]">
          {item.title}
        </span>
        </a>
      </h3>
      <p className="mt-2 text-[1.02rem] font-medium text-ink/80">{item.kind}</p>
      <p className={`mt-4 leading-[1.6] text-ink-muted ${big ? "max-w-[40ch] text-[1.08rem]" : "max-w-[48ch] text-[0.98rem]"}`}>
        {item.line}
      </p>
      {item.facts && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {item.facts.map((f) => (
            <li key={f} className="rounded-full border border-ink/10 bg-white/70 px-3 py-1 text-[0.8rem] text-ink/75">
              {f}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.98rem] font-medium text-ink">
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1">
          Open {item.domain}
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
        {item.caseStudy && (
          <Link href={`/work/${item.caseStudy}`} className="link-underline">
            Read the case study
          </Link>
        )}
      </div>
    </div>
  );
}

/** True on screens 1024px and wider. The wheel swings wider there. */
function useWide() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(min-width: 1024px)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => true,
  );
}

/**
 * One gondola on the wheel. As it scrolls through the screen it rides an arc
 * around a hub off to the left: small and tilted as it comes up from below,
 * full size and level while it sits in the middle (so it can be read), then
 * small again as it rises out of the top. Transform and opacity only.
 */
function Car({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const wide = useWide();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const tilt = wide ? 11 : 4;
  const low = wide ? 0.6 : 0.82;
  const at = [0, 0.38, 0.62, 1];
  const rotate = useTransform(p, at, [tilt, 0, 0, -tilt]);
  const scale = useTransform(p, at, [low, 1, 1, low]);
  const opacity = useTransform(p, at, [0.25, 1, 1, 0.25]);
  // Soft focus at the edges of the frame, wide screens only (blur is costly on phones).
  const soft = wide ? "blur(3px)" : "blur(0px)";
  const filter = useTransform(p, at, [soft, "blur(0px)", "blur(0px)", soft]);

  return (
    <motion.div
      ref={ref}
      className="relative"
      style={
        reduce
          ? undefined
          : {
              rotate,
              scale,
              opacity,
              filter,
              // The hub sits off to the left, where the wheel is drawn. Cars on its
              // right side rise as you scroll, so the wheel turns anticlockwise.
              transformOrigin: "-60% 50%",
              willChange: "transform, opacity",
            }
      }
    >
      {children}
    </motion.div>
  );
}

/** The wheel itself: a faint rim, spokes and gondolas, turning as you scroll. */
function Wheel({ progress, cars }: { progress: MotionValue<number>; cars: number }) {
  const rotate = useTransform(progress, [0, 1], [0, -300]);
  const spokes = Math.max(cars, 8);
  return (
    <div aria-hidden className="pointer-events-none sticky top-0 -z-10 -mb-[100svh] hidden h-[100svh] lg:block">
      <motion.svg
        style={{ rotate }}
        viewBox="-100 -100 200 200"
        className="absolute left-[-62vmin] top-1/2 size-[110vmin] -translate-y-1/2 text-ink"
      >
        <circle r="96" fill="none" stroke="currentColor" strokeOpacity="0.07" strokeWidth="0.6" />
        <circle r="88" fill="none" stroke="currentColor" strokeOpacity="0.05" strokeWidth="0.4" strokeDasharray="1.5 2.5" />
        {Array.from({ length: spokes }, (_, k) => {
          const a = (k / spokes) * Math.PI * 2;
          const x = Math.round(Math.cos(a) * 9600) / 100;
          const y = Math.round(Math.sin(a) * 9600) / 100;
          return (
            <g key={k}>
              <line x1="0" y1="0" x2={x} y2={y} stroke="currentColor" strokeOpacity="0.06" strokeWidth="0.4" />
              <circle cx={x} cy={y} r="2.6" fill="var(--color-sun)" fillOpacity="0.9" />
            </g>
          );
        })}
        <circle r="7" fill="var(--color-ink)" fillOpacity="0.85" />
        <circle r="2.4" fill="var(--color-sun)" />
      </motion.svg>
    </div>
  );
}

/**
 * The showcase on a Ferris wheel. On /showcase it shows every project with
 * filters; on the home page it takes `limit` and hides the filters.
 */
export function Reel({ limit, filters = true, eager = true }: { limit?: number; filters?: boolean; eager?: boolean } = {}) {
  const [tag, setTag] = useState<ShowTag | "all">("all");
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start end", "end start"] });
  const items = useMemo(() => {
    const list = tag === "all" ? showcase : showcase.filter((s) => s.tags.includes(tag));
    return limit ? list.slice(0, limit) : list;
  }, [tag, limit]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: showcase.length };
    for (const s of showcase) for (const t of s.tags) c[t] = (c[t] ?? 0) + 1;
    return c;
  }, []);

  return (
    <div>
      {filters && (
      <div
        role="group"
        aria-label="Filter projects"
        className="-mx-2 flex gap-2 overflow-x-auto px-2 py-3 [scrollbar-width:none] sm:flex-wrap"
      >
        {SHOW_TAGS.map((t) => {
          const on = t.id === tag;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={on}
              onClick={() => setTag(t.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[0.92rem] font-medium transition-colors ${
                on
                  ? "border-ink bg-ink text-canvas"
                  : "border-ink/10 bg-canvas/85 text-ink/75 backdrop-blur hover:border-ink/30 hover:text-ink"
              }`}
            >
              {t.label}
              <span className={`font-mono text-[0.7rem] ${on ? "text-sun" : "text-ink-faint"}`}>{counts[t.id] ?? 0}</span>
            </button>
          );
        })}
      </div>
      )}

      <p className="sr-only" aria-live="polite">
        Showing {items.length} of {showcase.length} projects.
      </p>

      <div ref={listRef} className="relative isolate">
        {!reduce && <Wheel progress={scrollYProgress} cars={showcase.length} />}
        <ul className="mt-12 space-y-14 py-[8vh] sm:mt-16 lg:space-y-6 lg:py-[18vh]">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((item, i) => {
              const n = showcase.indexOf(item) + 1;
              const flip = i % 2 === 1;
              return (
                <motion.li
                  key={item.id}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                >
                  <Car>
                    <div className="group grid items-center gap-8 lg:min-h-[78vh] lg:grid-cols-12 lg:gap-14">
                      {/* The picture is a mouse shortcut to the site; the title link inside Meta is the one for keyboards. */}
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={-1}
                        aria-hidden
                        className={`block lg:col-span-8 ${flip ? "lg:order-2" : ""}`}
                      >
                        <Frame item={item} priority={eager && i === 0} sizes="(min-width: 1024px) 760px, 100vw" />
                      </a>
                      <div className={`lg:col-span-4 ${flip ? "lg:order-1" : ""}`}>
                        <Meta item={item} n={n} total={showcase.length} big />
                      </div>
                    </div>
                  </Car>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
