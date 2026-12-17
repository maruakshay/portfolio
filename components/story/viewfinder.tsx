"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

/** How the "camera" moves as the shot scrolls into frame. */
export type Move = "tilt" | "dolly" | "crane" | "pull";

const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");

/**
 * A b-roll clip in a camera viewfinder: corner brackets, REC dot, timecode and
 * the camera direction. The clip (a HyperFrames render in /public/broll) plays
 * muted and loops only while it is on screen. With reduced motion it does not
 * play and the camera does not move: the poster frame shows instead.
 */
export function Viewfinder({
  src,
  label,
  camera,
  take,
  move = "dolly",
  className = "",
}: {
  src: string;
  label: string;
  camera: string;
  take: string;
  lens?: string;
  move?: Move;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const tc = useRef<HTMLSpanElement>(null);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start end", "center center"] });
  // The frame itself never grows past full width (that made phones sway
  // sideways). A "pull" zooms the picture inside the frame instead, like a lens.
  const scale = useTransform(scrollYProgress, [0, 1], move === "pull" ? [1, 1] : move === "dolly" ? [0.86, 1] : [0.94, 1]);
  const zoom = useTransform(scrollYProgress, [0, 1], move === "pull" ? [1.2, 1] : [1, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], move === "tilt" ? [14, 0] : [0, 0]);
  const y = useTransform(scrollYProgress, [0, 1], move === "crane" ? [-70, 0] : [0, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], move === "crane" ? [-1.5, 0] : [0, 0]);

  // Play only while in view; the timecode follows the clip.
  useEffect(() => {
    const v = video.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          // Load on first view, not on page load.
          if (!v.getAttribute("src")) v.src = `${src}.mp4`;
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.25, rootMargin: "200px 0px" },
    );
    io.observe(v);
    // Written straight to the DOM: no React render on every frame of video.
    const tick = () => {
      if (tc.current) tc.current.textContent = `00:${pad(v.currentTime)}:${pad((v.currentTime % 1) * 30)}`;
    };
    v.addEventListener("timeupdate", tick);
    return () => {
      io.disconnect();
      v.removeEventListener("timeupdate", tick);
    };
  }, [reduce, src]);

  return (
    <div ref={wrap} className={`[perspective:1400px] ${className}`}>
      <motion.figure
        style={reduce ? undefined : { scale, rotateX, y, rotate }}
        className="relative overflow-hidden rounded-[28px] bg-canvas-shade shadow-[0_40px_80px_-40px_rgba(20,20,20,0.35)] ring-1 ring-rule"
      >
        <motion.video
          style={reduce ? undefined : { scale: zoom }}
          ref={video}
          poster={`${src}.jpg`}
          muted
          loop
          playsInline
          preload="none"
          aria-label={label}
          className="block aspect-video w-full object-cover"
        />
        {/* Viewfinder overlay */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <span className="thirds absolute inset-0" />
          <span className="vf-corner left-4 top-4 border-l-2 border-t-2" />
          <span className="vf-corner right-4 top-4 border-r-2 border-t-2" />
          <span className="vf-corner bottom-4 left-4 border-b-2 border-l-2" />
          <span className="vf-corner bottom-4 right-4 border-b-2 border-r-2" />
          <span className="absolute left-8 top-7 flex items-center gap-2 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-canvas backdrop-blur">
            <span className="rec-dot" /> Rec · <span ref={tc}>00:00:00</span>
          </span>
          <span className="absolute right-8 top-7 hidden rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-sun backdrop-blur sm:inline">
            {take}
          </span>
        </div>
      </motion.figure>
      <p className="mt-4 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-faint">
        <span className="h-px w-6 bg-ink/30" aria-hidden />
        B-roll · {camera}
      </p>
    </div>
  );
}
