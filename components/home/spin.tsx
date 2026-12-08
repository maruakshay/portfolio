"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, ShieldCheck, Sparkles } from "lucide-react";
import { callHref } from "@/lib/content";
import { recommend, spinTracks, type TrackId } from "@/lib/spin";
import { Reveal } from "./motion";

const EASE = [0.25, 1, 0.5, 1] as const;

/** Big poster letter + step name, the SPIN spine of each card. */
function StepMark({ letter, name, tone }: { letter: string; name: string; tone: string }) {
  return (
    <div className="flex items-end gap-3">
      <span className={`font-poster text-[4.5rem] leading-[0.8] ${tone}`} aria-hidden>
        {letter}
      </span>
      <span className="label pb-1">{name}</span>
    </div>
  );
}

function CheckChip({
  checked,
  onChange,
  children,
  accent,
}: {
  checked: boolean;
  onChange: () => void;
  children: React.ReactNode;
  accent: "violet" | "volt";
}) {
  const on =
    accent === "violet"
      ? "border-violet/70 bg-violet/12 text-ink"
      : "border-volt/70 bg-volt/10 text-ink";
  const box = accent === "violet" ? "bg-violet border-violet" : "bg-volt border-volt";
  return (
    <label
      className={`flex cursor-pointer items-start gap-3.5 rounded-2xl border px-4 py-4 sm:px-5 text-[0.98rem] leading-relaxed transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-volt ${
        checked ? on : "border-rule bg-canvas/40 text-ink-muted hover:border-ink/25 hover:text-ink"
      }`}
    >
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      <span
        aria-hidden
        className={`mt-[0.1em] flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
          checked ? box : "border-ink/30"
        }`}
      >
        {checked && <Check className="size-3.5 text-[#0b0b0c]" strokeWidth={3} />}
      </span>
      {children}
    </label>
  );
}

export function Spin() {
  const reduce = useReducedMotion();
  const [trackId, setTrackId] = useState<TrackId>("feature");
  const [picked, setPicked] = useState<Record<TrackId, Set<string>>>({
    feature: new Set(),
    security: new Set(),
  });
  const track = spinTracks[trackId];
  const sel = picked[trackId];

  const toggle = (id: string) =>
    setPicked((prev) => {
      const next = new Set(prev[trackId]);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { ...prev, [trackId]: next };
    });

  const chosenProblems = track.problems.filter((p) => sel.has(p.id));
  const rec = useMemo(() => recommend(trackId, sel), [trackId, sel]);
  // No recommendation until the visitor names at least one problem.
  const ready = chosenProblems.length > 0;
  const situationCount = track.situation.filter((s) => sel.has(s.id)).length;
  const href = callHref(
    [
      `Fit check: ${track.tab}.`,
      ...track.situation.filter((s) => sel.has(s.id)).map((s) => `- ${s.text}`),
      ...chosenProblems.map((p) => `- ${p.text}`),
      ready ? `Suggested first step: ${rec.plan}.` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  );
  const external = href.startsWith("http");

  const fade = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.35, ease: EASE },
      };

  return (
    <section id="diagnose" aria-labelledby="diagnose-title" className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-28 sm:px-8 sm:py-40 lg:py-48 lg:px-10">
        <Reveal className="mb-14 grid gap-6 sm:mb-20 lg:mb-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="label">Fit check · 60 seconds · no email necessary</p>
            <h2 id="diagnose-title" className="display mt-4 text-[clamp(3rem,8vw,6.5rem)]">
              What is <em>best for you?</em>
            </h2>
          </div>
          <p className="max-w-[40ch] text-[1.05rem] text-ink-muted lg:justify-self-end">
            Four quick steps: where you are, what is in the way, what it costs you, and what fixing it gets you. Tick
            what sounds like you. I will tell you the right first step, even if that step is not hiring me.
          </p>
        </Reveal>

        {/* Track switch: a big two-way toggle */}
        <Reveal>
          <div
            role="tablist"
            aria-label="What do you need?"
            className="relative grid grid-cols-1 gap-2 rounded-[28px] border border-rule bg-canvas-deep p-2 sm:grid-cols-2"
          >
            {(Object.keys(spinTracks) as TrackId[]).map((id) => {
              const t = spinTracks[id];
              const active = id === trackId;
              const Icon = id === "feature" ? Sparkles : ShieldCheck;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active}
                  aria-controls="spin-panel"
                  onClick={() => setTrackId(id)}
                  className="relative flex items-center gap-4 rounded-[22px] px-5 py-6 text-left sm:px-8"
                >
                  {active && (
                    <motion.span
                      layoutId={reduce ? undefined : "spin-knob"}
                      className={`absolute inset-0 rounded-[22px] ${
                        id === "feature" ? "bg-violet" : "bg-acid"
                      }`}
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      aria-hidden
                    />
                  )}
                  <span
                    className={`relative flex size-11 shrink-0 items-center justify-center rounded-2xl ${
                      active ? "bg-[#0b0b0c]/15" : "bg-canvas-shade"
                    }`}
                  >
                    <Icon
                      aria-hidden
                      className={`size-5 ${active ? (id === "feature" ? "text-white" : "text-[#0b0b0c]") : "text-ink-muted"}`}
                    />
                  </span>
                  <span className="relative">
                    <span
                      className={`block text-[1.15rem] font-semibold tracking-[-0.02em] sm:text-[1.3rem] ${
                        active ? (id === "feature" ? "text-white" : "text-[#0b0b0c]") : "text-ink"
                      }`}
                    >
                      {t.tab}
                    </span>
                    <span
                      className={`mt-0.5 block text-[0.88rem] ${
                        active ? (id === "feature" ? "text-white/80" : "text-[#0b0b0c]/70") : "text-ink-faint"
                      }`}
                    >
                      {t.tabHint}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={trackId} id="spin-panel" role="tabpanel" className="mt-6 grid gap-5 lg:gap-6" {...fade}>
            {/* S + P */}
            <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
              <div className="rounded-[28px] border border-rule bg-canvas-deep p-5 sm:p-10">
                <StepMark letter="S" name="Situation" tone="text-violet" />
                <h3 className="mt-6 text-[1.5rem] font-medium leading-tight tracking-[-0.03em] text-ink">
                  Where are you today?
                </h3>
                <div className="mt-8 grid gap-3">
                  {track.situation.map((s) => (
                    <CheckChip key={s.id} checked={sel.has(s.id)} onChange={() => toggle(s.id)} accent="violet">
                      {s.text}
                    </CheckChip>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] border border-rule bg-canvas-deep p-5 sm:p-10">
                <StepMark letter="P" name="Problem" tone="text-volt" />
                <h3 className="mt-6 text-[1.5rem] font-medium leading-tight tracking-[-0.03em] text-ink">
                  What is in the way?
                </h3>
                <div className="mt-8 grid gap-3">
                  {track.problems.map((p) => (
                    <CheckChip key={p.id} checked={sel.has(p.id)} onChange={() => toggle(p.id)} accent="volt">
                      {p.text}
                    </CheckChip>
                  ))}
                </div>
              </div>
            </div>

            {/* I: stepped gradient bars, one per ticked problem */}
            <div className="relative overflow-hidden rounded-[28px] border border-rule bg-[#0f0f11] p-5 sm:p-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <StepMark letter="I" name="Implication" tone="text-acid" />
                  <h3 className="mt-6 max-w-[24ch] text-[1.5rem] font-medium leading-tight tracking-[-0.03em] text-ink">
                    What it costs you if nothing changes
                  </h3>
                </div>
                <p className="label normal-case tracking-[0.02em]" aria-live="polite">
                  {chosenProblems.length
                    ? `${chosenProblems.length} risk${chosenProblems.length > 1 ? "s" : ""} selected`
                    : "Select a problem above"}
                </p>
              </div>

              <ul className="mt-10 grid gap-3">
                <AnimatePresence initial={false}>
                  {chosenProblems.length === 0 && (
                    <motion.li
                      key="empty"
                      initial={reduce ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="grid gap-2"
                      aria-hidden
                    >
                      {[38, 54, 70, 86].map((w, i) => (
                        <span
                          key={w}
                          className="spin-bar block h-12 rounded-r-xl opacity-25"
                          style={{ width: `${w}%`, marginLeft: `${i * 4}%` }}
                        />
                      ))}
                    </motion.li>
                  )}
                  {chosenProblems.map((p, i) => (
                    <motion.li
                      key={p.id}
                      layout={!reduce}
                      initial={reduce ? false : { opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="relative"
                      style={{ marginLeft: `min(${i * 4}%, 16%)` }}
                    >
                      <span
                        aria-hidden
                        className="spin-bar absolute inset-y-0 left-0 rounded-r-2xl"
                        style={{ width: `${40 + p.weight * 12}%` }}
                      />
                      <p className="relative flex min-h-16 items-center gap-4 px-5 py-4 text-[1rem] leading-snug text-white sm:text-[1.05rem]">
                        <span className="font-mono text-[0.72rem] text-white/70">0{i + 1}</span>
                        <span className="max-w-[62ch] [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]">{p.implication}</span>
                      </p>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>

            {/* N: poster block + recommendation */}
            <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr] lg:gap-6">
              <div
                className={`relative overflow-hidden rounded-[28px] p-6 sm:p-12 ${
                  trackId === "feature" ? "bg-violet text-white" : "bg-acid text-[#0b0b0c]"
                }`}
              >
                <div className="flex items-end gap-3">
                  <span className="font-poster text-[4.5rem] leading-[0.8]" aria-hidden>
                    N
                  </span>
                  <span className="pb-1 font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] opacity-75">
                    Need-payoff
                  </span>
                </div>
                <h3 className="font-poster mt-8 text-[clamp(2.4rem,5vw,3.75rem)] leading-[0.95] tracking-[-0.01em]">
                  What fixing it gets you
                </h3>
                <ul className="mt-10 grid gap-6">
                  {track.payoff.map((x) => (
                    <li key={x.t} className="border-t border-current/20 pt-4">
                      <p className="text-[1.2rem] font-semibold tracking-[-0.02em]">{x.t}</p>
                      <p className="mt-1 max-w-[48ch] text-[0.98rem] leading-snug opacity-80">{x.d}</p>
                    </li>
                  ))}
                </ul>
                <span
                  aria-hidden
                  className="pointer-events-none absolute -bottom-px left-0 h-3 w-full bg-[linear-gradient(90deg,transparent,rgba(0,0,0,0.35))]"
                />
              </div>

              <div className="relative flex flex-col overflow-hidden rounded-[28px] border border-rule bg-canvas-deep p-6 sm:p-12">
                <p className="label">Your best first step</p>
                <AnimatePresence mode="wait" initial={false}>
                  {ready ? (
                    <motion.div key={rec.plan} {...fade} className="mt-6">
                      <p className="font-poster text-[clamp(2.2rem,4vw,3rem)] leading-[0.95] tracking-[-0.01em] text-ink">
                        {rec.plan}
                      </p>
                      <p className="label mt-3 normal-case tracking-[0.02em] text-volt">{rec.meta}</p>
                      <p className="mt-5 max-w-[44ch] text-[1.02rem] leading-relaxed text-ink-muted">{rec.why}</p>
                    </motion.div>
                  ) : (
                    <motion.div key="waiting" {...fade} className="mt-6" aria-live="polite">
                      <p className="font-poster text-[clamp(2.2rem,4vw,3rem)] leading-[0.95] tracking-[-0.01em] text-ink-faint">
                        Your answer appears here
                      </p>
                      <p className="mt-5 max-w-[44ch] text-[1.02rem] leading-relaxed text-ink-muted">
                        Tick at least one problem above, and I will suggest the first step that fits.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {ready && (
                  <p className="mt-6 text-[0.9rem] text-ink-faint">
                    Based on {situationCount} situation{situationCount === 1 ? "" : "s"} and {chosenProblems.length}{" "}
                    problem{chosenProblems.length === 1 ? "" : "s"} that you selected.
                  </p>
                )}

                <div className="mt-auto flex flex-wrap gap-3 pt-10">
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="btn-notch"
                  >
                    Talk it through on a free 20-minute call
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                  <a href="#services" className="btn-ghost">
                    Compare all options
                  </a>
                </div>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-[linear-gradient(90deg,var(--color-acid),var(--color-violet)_60%,transparent)]"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
