import { ArrowDown, ArrowUpRight, Lock, Zap } from "lucide-react";
import { callHref, profile } from "@/lib/content";
import { hero } from "@/lib/home";
import { availability } from "@/lib/offer";
import { StaggerWords } from "./motion";

function Toggle() {
  return (
    <span
      aria-hidden
      className="relative hidden h-[0.62em] w-[1.25em] sm:inline-flex shrink-0 items-center rounded-full bg-gradient-to-b from-[#3ef08a] to-[#12b551] p-[0.06em] align-middle shadow-[0_0.15em_0.4em_-0.05em_rgba(31,216,97,0.55),inset_0_-0.04em_0_rgba(0,0,0,0.25)]"
    >
      <span className="toggle-knob ml-auto block size-[0.5em] rounded-full bg-white shadow-[0_0.04em_0.12em_rgba(0,0,0,0.35)]" />
    </span>
  );
}

function Tile({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className: string;
  delay?: number;
}) {
  return (
    <div
      aria-hidden
      className={`float-y absolute flex items-center justify-center rounded-[22px] shadow-[0_30px_60px_-18px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.18)] ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

export function Hero() {
  const external = callHref().startsWith("http");
  return (
    <section
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-40"
      aria-labelledby="hero-title"
    >
      {/* Soft colour wash behind the type */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(40%_35%_at_20%_30%,rgba(110,86,255,0.16),transparent_70%),radial-gradient(35%_30%_at_85%_75%,rgba(255,90,31,0.12),transparent_70%)]"
      />

      {/* Two quiet objects, wide screens only, far from the type */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 hidden xl:block">
        <Tile className="right-[7%] top-[62%] size-20 rotate-[-8deg] bg-[#1b1b1f] 2xl:right-[11%]" delay={-0.6}>
          <Zap className="size-9 fill-[#ffc531] text-[#ffc531]" />
        </Tile>
        <Tile
          className="left-[7%] top-[30%] size-24 rotate-[10deg] bg-gradient-to-br from-[#8c78ff] to-[#5236f0] 2xl:left-[11%]"
          delay={-1.8}
        >
          <Lock className="size-10 text-white" strokeWidth={2.2} />
        </Tile>
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-6 text-center sm:px-8 lg:px-10">
        <p className="fade-rise inline-flex items-center gap-3 rounded-full border border-rule bg-canvas-deep/70 py-1.5 pl-1.5 pr-5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-muted backdrop-blur sm:text-[0.72rem]">
          {profile.photo && (
            // eslint-disable-next-line @next/next/no-img-element -- small static avatar
            <img
              src={profile.photo}
              alt=""
              width={32}
              height={32}
              className="size-8 shrink-0 rounded-full object-cover ring-1 ring-white/20"
            />
          )}
          <span className="text-left">
            <span className="text-ink">{profile.name}</span>
            {hero.eyebrow.map((t) => (
              <span key={t}>
                <span className="mx-2 text-ink-faint">/</span>
                {t}
              </span>
            ))}
          </span>
        </p>

        <h1
          id="hero-title"
          className="font-poster mt-12 text-[clamp(3rem,10vw,8.5rem)] leading-[0.95] tracking-[-0.01em] text-ink sm:mt-14"
        >
          <span className="flex flex-wrap items-center justify-center gap-x-[0.18em]">
            <StaggerWords text={hero.headline[0]} />
            <Toggle />
          </span>
          <span className="block text-volt">
            <StaggerWords text={hero.headline[1]} delay={0.2} />
          </span>
        </h1>

        <p
          className="fade-rise mt-10 max-w-[44ch] text-[1.05rem] leading-[1.7] text-ink-muted sm:mt-12 sm:text-[1.2rem]"
          style={{ animationDelay: "0.45s" }}
        >
          {hero.sub}
        </p>

        <div
          className="fade-rise mt-12 flex w-full flex-col items-stretch gap-4 sm:mt-14 sm:w-auto sm:flex-row sm:items-center sm:gap-5"
          style={{ animationDelay: "0.55s" }}
        >
          <a href="#diagnose" className="btn-notch sm:min-w-[18rem]">
            Find your best next step
            <ArrowDown className="size-4" aria-hidden />
          </a>
          <a
            href={callHref()}
            target={external ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="btn-ghost min-h-[56px]"
          >
            Book a free 20-minute call
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>

        <p
          className="fade-rise mt-8 flex items-center gap-2.5 text-[0.9rem] text-ink-faint"
          style={{ animationDelay: "0.65s" }}
        >
          <span className="live-dot live-dot-ok" aria-hidden />
          {availability}
        </p>
      </div>
    </section>
  );
}
