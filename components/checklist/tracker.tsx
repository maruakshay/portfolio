"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check, RotateCcw } from "lucide-react";
import { callHref } from "@/lib/content";
import {
  POINTS_PER_CHECK,
  TOTAL_CHECKS,
  bandFor,
  checklistSections,
} from "@/lib/checklist";

const STORAGE_KEY = "ai-production-checklist-v1";

const toneText = { acid: "text-acid", volt: "text-volt", hot: "text-hot" } as const;

/** Security / AI cost / Reliability, in the order the sections appear. */
const pillars = Array.from(new Set(checklistSections.map((s) => s.label))).map((label) => ({
  label,
  ids: checklistSections.filter((s) => s.label === label).flatMap((s) => s.checks.map((c) => c.id)),
}));

/** Display number of each check, 1–25, across all sections. */
const checkNo = new Map(checklistSections.flatMap((s) => s.checks).map((c, i) => [c.id, i + 1]));

export function ChecklistTracker() {
  const [ticked, setTicked] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);

  // Restore ticks from this browser only. Storage can be blocked: then start empty.
  /* eslint-disable react-hooks/set-state-in-effect -- read localStorage once after hydration */
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setTicked(new Set(JSON.parse(raw) as string[]));
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...ticked]));
    } catch {
      /* ignore */
    }
  }, [ticked, loaded]);

  const toggle = (id: string) =>
    setTicked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const score = ticked.size * POINTS_PER_CHECK;
  const band = bandFor(score);
  const pillarCounts = useMemo(
    () => pillars.map((p) => ({ ...p, done: p.ids.filter((id) => ticked.has(id)).length })),
    [ticked],
  );
  const href = callHref(`AI production checklist: Trust Score ${score}/100 (${ticked.size} of ${TOTAL_CHECKS} checks).`);
  const external = href.startsWith("http");

  const scoreCard = (
    <div className="rounded-[28px] border border-rule bg-canvas-deep p-6 sm:p-8">
      <p className="label">Your Trust Score</p>
      <p className="mt-4 flex items-baseline gap-2" aria-live="polite">
        <span className={`font-poster text-[5rem] leading-[0.85] ${toneText[band.tone]}`}>{score}</span>
        <span className="font-mono text-[0.85rem] text-ink-faint">/ 100</span>
      </p>
      <p className={`mt-4 text-[1.2rem] font-semibold tracking-[-0.02em] ${toneText[band.tone]}`}>{band.label}</p>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">{band.d}</p>

      <div className="mt-6 h-2 overflow-hidden rounded-full bg-canvas-shade" aria-hidden>
        <div className="spin-bar h-full rounded-full transition-[width] duration-500" style={{ width: `${score}%` }} />
      </div>

      <ul className="mt-6 grid gap-2.5 border-t border-rule pt-6">
        {pillarCounts.map((p) => (
          <li key={p.label} className="flex items-center justify-between text-[0.95rem]">
            <span className="text-ink-muted">{p.label}</span>
            <span className="font-mono text-[0.85rem] text-ink">
              {p.done} / {p.ids.length}
            </span>
          </li>
        ))}
      </ul>

      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel="noopener noreferrer"
        className="btn-notch mt-8 w-full"
      >
        {score >= 85 ? "Get a second opinion" : "Fix the gaps with me"}
        <ArrowUpRight className="size-4" aria-hidden />
      </a>
      {ticked.size > 0 && (
        <button
          type="button"
          onClick={() => setTicked(new Set())}
          className="mt-4 inline-flex items-center gap-2 text-[0.88rem] text-ink-faint transition-colors hover:text-ink"
        >
          <RotateCcw className="size-3.5" aria-hidden />
          Start again
        </button>
      )}
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">
      <div className="grid gap-16 sm:gap-20">
        {checklistSections.map((s) => (
          <section key={s.id} aria-labelledby={`sec-${s.id}`}>
            <p className="label">{s.label}</p>
            <h2 id={`sec-${s.id}`} className="display mt-3 text-[clamp(2.2rem,5vw,3.4rem)]">
              {s.title}
            </h2>
            <ul className="mt-8 grid gap-3">
              {s.checks.map((c) => {
                const on = ticked.has(c.id);
                return (
                  <li key={c.id}>
                    <label
                      className={`flex cursor-pointer items-start gap-4 rounded-2xl border px-4 py-5 transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-volt sm:px-6 ${
                        on ? "border-acid/60 bg-acid/[0.07]" : "border-rule bg-canvas-deep hover:border-ink/25"
                      }`}
                    >
                      <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(c.id)} />
                      <span
                        aria-hidden
                        className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          on ? "border-acid bg-acid" : "border-ink/30"
                        }`}
                      >
                        {on && <Check className="size-4 text-[#0b0b0c]" strokeWidth={3} />}
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-baseline gap-3">
                          <span className="font-mono text-[0.75rem] text-ink-faint">{String(checkNo.get(c.id)).padStart(2, "0")}</span>
                          <span className="text-[1.08rem] font-semibold leading-snug tracking-[-0.015em] text-ink">
                            {c.t}
                          </span>
                        </span>
                        <span className="mt-2 block text-[0.97rem] leading-relaxed text-ink-muted">{c.d}</span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {/* Desktop: sticky score card. Mobile: card at the end + a slim sticky bar. */}
      <aside className="hidden lg:block">
        <div className="sticky top-24">{scoreCard}</div>
      </aside>
      <div className="lg:hidden">{scoreCard}</div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-canvas/90 px-6 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
          <span className="text-[0.9rem] text-ink-muted">
            Trust Score{" "}
            <span className={`font-poster text-[1.6rem] leading-none ${toneText[band.tone]}`}>{score}</span>
            <span className="font-mono text-[0.75rem] text-ink-faint"> / 100</span>
          </span>
          <span className="font-mono text-[0.75rem] text-ink-faint">
            {ticked.size} / {TOTAL_CHECKS} checks
          </span>
        </div>
      </div>
    </div>
  );
}
