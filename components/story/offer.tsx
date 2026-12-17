import { ArrowUpRight, Check, UsersRound } from "lucide-react";
import { callHref } from "@/lib/content";
import { availability, foundingOffer, plans } from "@/lib/offer";
import { Reveal } from "@/components/home/motion";
import { Clapper } from "./clapper";

// How a project runs, in three plain steps. Prices and plans: lib/offer.ts.
const STEPS = [
  { n: "01", t: "A free 20-minute call", d: "You tell me the idea or the problem. I tell you honestly if I am the right fit." },
  { n: "02", t: "Scope and price in writing", d: "A short plan with what I build, the timeline and a fixed price. No surprises." },
  { n: "03", t: "Build, ship, hand over", d: "Weekly demos while I build. You get the code, the documents and support after launch." },
];

/**
 * Scene 07: the deal. What a client can buy, how long it takes, what it costs
 * and how it starts. The three project plans sit side by side; the monthly plan
 * is one line under them.
 */
export function Offer() {
  const book = callHref();
  const priced = plans.filter((p) => !p.monthly);
  const monthly = plans.find((p) => p.monthly);

  return (
    <section id="offer" data-nav="story" aria-labelledby="offer-title" className="px-6 py-24 sm:px-10 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <Clapper n="07" slug="INT. THE DEAL — DAY" take={String(priced.length)} />
        <Reveal>
          <h2
            id="offer-title"
            className="rack mt-12 max-w-[16ch] text-[clamp(2.6rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]"
          >
            Ways to work <em>together.</em>
          </h2>
          <p className="mt-8 max-w-[44ch] text-[1.15rem] leading-[1.6] text-ink/75">
            Fixed scope, fixed price, one senior developer from the first call to the handover.
          </p>
        </Reveal>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-[20px] bg-ink/10 ring-1 ring-ink/10 sm:mt-20 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.06} className="bg-canvas p-7 sm:p-8">
              <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-ink-faint">Step {s.n}</p>
              <p className="mt-3 text-[1.3rem] font-semibold leading-tight tracking-[-0.03em] text-ink">{s.t}</p>
              <p className="mt-2 text-[0.98rem] leading-[1.55] text-ink-muted">{s.d}</p>
            </Reveal>
          ))}
        </ol>

        {foundingOffer.spotsLeft > 0 && (
          <Reveal className="mt-10 flex flex-col gap-4 rounded-[20px] bg-sun-soft p-6 ring-1 ring-sun-deep/40 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex gap-4">
              <span className="icon-badge inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-sun">
                <UsersRound className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">
                  Founding clients: {foundingOffer.discount} any plan.
                </p>
                <p className="mt-1 max-w-[60ch] text-[0.98rem] leading-[1.55] text-ink/75">
                  For my next {foundingOffer.spotsLeft} clients, in return for {foundingOffer.ask}.
                </p>
              </div>
            </div>
            <span className="shrink-0 self-start rounded-full bg-ink px-4 py-2 font-mono text-[0.75rem] uppercase tracking-[0.12em] text-sun sm:self-center">
              {foundingOffer.spotsLeft} {foundingOffer.spotsLeft === 1 ? "spot" : "spots"} left
            </span>
          </Reveal>
        )}

        <ul className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
          {priced.map((p, i) => {
            const dark = p.featured;
            return (
              <Reveal as="li" key={p.name} delay={i * 0.06} className="h-full">
                <article
                  className={`relative flex h-full flex-col rounded-[24px] p-7 transition-transform duration-500 ease-[cubic-bezier(.25,1,.5,1)] hover:-translate-y-1 sm:p-9 ${
                    dark
                      ? "bg-ink text-canvas shadow-[0_40px_80px_-40px_rgba(20,20,20,0.6)]"
                      : "bg-white/80 ring-1 ring-ink/10"
                  }`}
                >
                  {dark && (
                    <span className="absolute -top-3 left-7 rounded-full bg-sun px-3 py-1 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ink">
                      Start here
                    </span>
                  )}
                  <h3 className={`text-[1.45rem] font-semibold leading-tight tracking-[-0.035em] ${dark ? "text-canvas" : "text-ink"}`}>
                    {p.name}
                  </h3>
                  <p className={`mt-2 text-[0.95rem] ${dark ? "text-canvas/65" : "text-ink-muted"}`}>{p.meta}</p>
                  <p
                    className={`mt-7 text-[clamp(2.4rem,3.6vw,3.2rem)] font-semibold leading-none tracking-[-0.05em] ${
                      dark ? "text-sun" : "text-ink"
                    }`}
                  >
                    {p.price}
                  </p>
                  <ul className="mt-7 space-y-3">
                    {p.includes.slice(0, 3).map((t) => (
                      <li key={t} className={`flex gap-3 text-[0.98rem] leading-[1.5] ${dark ? "text-canvas/80" : "text-ink/80"}`}>
                        <Check className={`mt-[0.2em] size-4 shrink-0 ${dark ? "text-sun" : "text-ink"}`} aria-hidden />
                        {t}
                      </li>
                    ))}
                  </ul>
                  {p.deliverable && (
                    <p
                      className={`mt-7 border-t pt-5 text-[0.92rem] leading-[1.55] ${
                        dark ? "border-canvas/15 text-canvas/65" : "border-ink/10 text-ink-muted"
                      }`}
                    >
                      {p.deliverable}
                    </p>
                  )}
                  <div aria-hidden className="min-h-8 flex-1" />
                  <a
                    href={book}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[0.98rem] font-semibold transition-transform hover:-translate-y-0.5 ${
                      dark ? "bg-sun text-ink" : "bg-ink text-canvas"
                    }`}
                  >
                    {p.cta}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-8 flex flex-col gap-4 rounded-[20px] border border-dashed border-ink/20 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            {monthly && (
              <p className="text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">
                Already live? {monthly.name}.
              </p>
            )}
            <p className="mt-1 max-w-[56ch] text-[0.98rem] leading-[1.55] text-ink-muted">
              {monthly ? `${monthly.includes.slice(0, 2).join(". ")}. ${monthly.price ?? "Priced on the call"}.` : null} {availability}
            </p>
          </div>
          <a href={book} target="_blank" rel="noopener noreferrer" className="link-underline shrink-0 text-[1rem] font-medium text-ink">
            {monthly?.cta ?? "Book a call"}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
