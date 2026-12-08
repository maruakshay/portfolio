"use client";

import { useInView, useReducedMotion } from "motion/react";
import { Fragment, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

declare global {
  interface Window {
    __revealReady?: boolean;
  }
}

/**
 * Fade-and-rise on first scroll into view. The content is visible in the server
 * HTML. It is hidden only while <html> has the `js-reveal` class, which an
 * inline script in app/layout.tsx adds and removes again if this code does not
 * start in time. So slow, old or script-blocked browsers always see the content.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    window.__revealReady = true;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as as "div";
  const style = delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined;
  return (
    <Tag ref={ref as React.Ref<HTMLDivElement>} className={`reveal ${className ?? ""}`} style={style}>
      {children}
    </Tag>
  );
}

/**
 * Splits a line into words that rise into place. Pure CSS (`.word-rise`), so
 * the words are in the server HTML and visible even if JS is slow or fails;
 * there is no opacity gate that could leave the headline blank.
 */
export function StaggerWords({
  text,
  className,
  delay = 0,
  step = 0.045,
  marks,
}: {
  text: string;
  className?: string;
  delay?: number;
  step?: number;
  /** Extra class per word (punctuation ignored), e.g. { demo: "mark-strike" }. */
  marks?: Record<string, string>;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.08em] pr-[0.06em] align-bottom">
            <span
              className={`word-rise inline-block ${marks?.[w.replace(/[^\w-]/g, "").toLowerCase()] ?? ""}`}
              style={{ animationDelay: `${delay + i * step}s` }}
            >
              {w}
            </span>
          </span>
          {/* Space outside the inline-block, or it gets trimmed */}
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/**
 * Counts up to `to` the first time it scrolls into view. Server HTML holds the
 * final value, so crawlers and no-JS readers see the real number.
 */
export function CountUp({ to, duration = 1.4 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const armed = useRef(false);

  // Arm on mount only when below the fold. The final value stays in place until
  // the counter is on screen, so a counter that never animates never shows 0.
  useEffect(() => {
    const el = ref.current;
    if (reduce || !el) return;
    if (el.getBoundingClientRect().top > window.innerHeight) armed.current = true;
  }, [reduce]);

  useEffect(() => {
    const el = ref.current;
    if (!inView || !armed.current || !el) return;
    armed.current = false;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / (duration * 1000));
      el.textContent = String(Math.round((1 - Math.pow(1 - p, 4)) * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = String(to);
    };
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {to}
    </span>
  );
}
