import { ArrowUpRight, Check } from "lucide-react";
import { callHref } from "@/lib/content";
import { plans } from "@/lib/offer";
import { Reveal } from "./motion";
import { SectionHead } from "./section-head";

export function Services() {
  const href = callHref();
  const external = href.startsWith("http");
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-rule">
      <div className="mx-auto max-w-7xl px-6 py-28 sm:px-8 sm:py-40 lg:py-48 lg:px-10">
        <SectionHead
          id="services-title"
          label="Services"
          title={
            <>
              Four ways <em>to start</em>
            </>
          }
          aside="Building something new? Start with the Feature Sprint. Already live? Start with the audit."
        />

        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:gap-4">
          {plans.map((p, i) => (
            <Reveal
              as="li"
              key={p.name}
              delay={i * 0.06}
              className={`relative flex flex-col overflow-hidden rounded-[28px] border p-6 transition-colors duration-300 sm:p-8 ${
                p.featured
                  ? "border-volt/60 bg-canvas-shade hover:border-volt"
                  : i === 0
                    ? "border-violet/50 bg-[linear-gradient(160deg,rgba(110,86,255,0.18),var(--color-canvas-deep)_55%)] hover:border-violet"
                    : "border-rule bg-canvas-deep hover:border-ink/25"
              }`}
            >
              {p.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-volt px-3 py-1 font-mono text-[0.68rem] font-medium uppercase tracking-[0.08em] text-[#0b0b0c] sm:left-8">
                  Best first step
                </span>
              )}
              <span className="font-mono text-[0.75rem] text-ink-faint">0{i + 1}</span>
              <h3 className="font-poster mt-6 text-[2.4rem] leading-[0.95] tracking-[-0.01em] text-ink">{p.name}</h3>
              {p.price && (
                <p className="mt-4 text-[1.5rem] font-semibold tracking-[-0.03em] text-ink">
                  {p.price}
                </p>
              )}
              <p className="label mt-3 normal-case tracking-[0.02em]">{p.meta}</p>

              <ul className="mt-8 space-y-4 border-t border-rule pt-8">
                {p.includes.map((x) => (
                  <li key={x} className="flex gap-3 text-[0.95rem] leading-snug text-ink-muted">
                    <Check aria-hidden className={`mt-[0.2em] size-4 shrink-0 ${i === 0 ? "text-violet" : "text-volt"}`} />
                    {x}
                  </li>
                ))}
              </ul>

              {p.deliverable && (
                <p className="mt-8 rounded-2xl border border-rule bg-canvas/60 p-5 text-[0.95rem] leading-snug text-ink">
                  <span className="label mb-1.5 block">You get</span>
                  {p.deliverable}
                </p>
              )}

              <div className="mt-auto pt-10">
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`${p.featured ? "btn-notch" : "btn-ghost"} w-full`}
                >
                  {p.cta}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <p className="mt-12 text-center text-[0.95rem] text-ink-muted">
            Not sure which one fits?{" "}
            <a href="#diagnose" className="link-underline text-ink">
              Take the 60-second fit check
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
