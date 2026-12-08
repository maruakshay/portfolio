import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/home/motion";
import { ChecklistTracker } from "@/components/checklist/tracker";
import { callHref } from "@/lib/content";
import { checklistHero, checklistSources, playbookUrl, quickWins } from "@/lib/checklist";

export const metadata: Metadata = {
  title: "AI App Production Checklist",
  description:
    "25 checks across security, AI cost and reliability. Tick what is true for your AI app and get a Trust Score from 0 to 100. Free, from Akshay Maru's open AI-security playbook.",
  alternates: { canonical: "/checklist" },
  openGraph: { url: "/checklist", title: "AI App Production Checklist · Akshay Maru" },
};

const wrap = "mx-auto max-w-6xl px-6 sm:px-8 lg:px-10";

export default function ChecklistPage() {
  const href = callHref("AI production checklist: I want the Production Trust Audit.");
  const external = href.startsWith("http");
  return (
    <div className="grain">
      <SiteHeader />
      <main>
        {/* Hero */}
        <section aria-labelledby="checklist-title" className={`${wrap} pb-16 pt-20 sm:pb-24 sm:pt-28`}>
          <Reveal>
            <p className="label">{checklistHero.label}</p>
            <h1 id="checklist-title" className="display mt-5 max-w-[14ch] text-[clamp(3.2rem,9vw,7rem)]">
              {checklistHero.title[0]} <em>{checklistHero.title[1]}</em>
            </h1>
            <p className="mt-8 max-w-[56ch] text-[1.1rem] leading-relaxed text-ink-muted">{checklistHero.intro}</p>
            <ul className="mt-10 flex flex-wrap gap-3 font-mono text-[0.75rem] uppercase tracking-[0.08em]">
              <li className="rounded-full border border-acid/50 px-4 py-2 text-acid">85–100 · Ready</li>
              <li className="rounded-full border border-volt/50 px-4 py-2 text-volt">60–84 · Gaps</li>
              <li className="rounded-full border border-hot/50 px-4 py-2 text-hot">0–59 · High risk</li>
            </ul>
          </Reveal>
        </section>

        {/* Checks + live score */}
        <section aria-label="Checklist" className={`${wrap} border-t border-rule pt-16 sm:pt-24`}>
          <ChecklistTracker />
        </section>

        {/* Quick wins */}
        <section aria-labelledby="wins-title" className={`${wrap} py-28 sm:py-40`}>
          <Reveal>
            <p className="label">If your score is low</p>
            <h2 id="wins-title" className="display mt-4 text-[clamp(2.8rem,7vw,5rem)]">
              3 quick <em>wins</em>
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-4 md:grid-cols-3 lg:gap-6">
            {quickWins.map((w, i) => (
              <Reveal
                as="li"
                key={w.t}
                delay={i * 0.06}
                className="flex flex-col rounded-[28px] border border-rule bg-canvas-deep p-7 sm:p-9"
              >
                <span className="font-poster text-[3rem] leading-none text-violet">{i + 1}</span>
                <h3 className="mt-6 text-[1.35rem] font-semibold leading-tight tracking-[-0.02em] text-ink">{w.t}</h3>
                <p className="mt-3 text-[0.97rem] leading-relaxed text-ink-muted">{w.d}</p>
                <p className="label mt-auto pt-6 normal-case tracking-[0.02em]">{w.checks}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Offer */}
        <section aria-labelledby="audit-title" className="border-t border-rule">
          <div className={`${wrap} py-28 sm:py-40`}>
            <Reveal className="relative overflow-hidden rounded-[32px] bg-violet p-8 text-white sm:p-14">
              <p className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.08em] opacity-75">
                Want a second pair of eyes?
              </p>
              <h2 id="audit-title" className="font-poster mt-5 max-w-[16ch] text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.95]">
                I run all 25 checks on your real code
              </h2>
              <p className="mt-6 max-w-[54ch] text-[1.08rem] leading-relaxed opacity-85">
                The Production Trust Audit takes about 1 week and costs $1k–$3k. You get your Trust Score, the 10 most
                important fixes in order of risk, and an estimate of your monthly AI savings. The audit fee counts
                toward Full-App Hardening.
              </p>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="btn-notch mt-10"
              >
                Book a free 20-minute call
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </Reveal>

            <p className="mt-12 max-w-[70ch] text-[0.88rem] leading-relaxed text-ink-faint">
              Built from{" "}
              <a href={playbookUrl} target="_blank" rel="noopener noreferrer" className="link-underline text-ink-muted">
                mii-ai-security
              </a>
              , my open AI-security playbook (MIT). Guides used: {checklistSources.join(", ")}. Check 17 comes from my
              own audit practice.
            </p>
          </div>
        </section>
      </main>
      {/* Room for the sticky score bar on mobile */}
      <div className="pb-16 lg:pb-0">
        <SiteFooter />
      </div>
    </div>
  );
}
