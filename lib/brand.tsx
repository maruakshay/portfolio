// Brand marks. BRAND + LOGO: the original stroke "AM" ligature, still painted
// on the town's street sign (components/game/world.ts). MARK + MarkSvg: the
// current site mark used for icons, social cards and the town HUD. Plain JSX
// so next/og routes can render it.

export const BRAND = {
  paper: "#efece6",
  ink: "#141414",
  dim: "#7a7873",
  amber: "#ffb347",
  orange: "#ff8a3d",
  coral: "#ff5a5f",
  pink: "#ff3d8b",
};

/** Geometry on a 32×32 grid. */
export const LOGO = {
  stroke: "M6.5 24 L11.75 8.5 L17 24 V9.5 L21.25 17.5 L25.5 9.5 V24",
  bar: "M8.9 18.4 H14.6",
  dot: { cx: 21.25, cy: 6.4, r: 2 },
  width: 2.7,
};

/**
 * Site mark (2026-12-16): the sun from the pill nav. A sun-yellow disc with
 * eight short rays on an ink tile. Same geometry as app/icon.svg and
 * app/favicon.ico (64×64 grid). Plain JSX so next/og can render it.
 */
export const MARK = {
  ink: "#141414",
  paper: "#FFFDF6",
  sun: "#FFD43B",
  /** Kept for older callers: the accent is now the sun. */
  accent: "#FFD43B",
  disc: { cx: 32, cy: 32, r: 10 },
  rays: "M32.00 16.50L32.00 10.50M42.96 21.04L47.20 16.80M47.50 32.00L53.50 32.00M42.96 42.96L47.20 47.20M32.00 47.50L32.00 53.50M21.04 42.96L16.80 47.20M16.50 32.00L10.50 32.00M21.04 21.04L16.80 16.80",
};

export function MarkSvg({ size, tile = true }: { size: number; tile?: boolean; id?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {tile && <rect width="64" height="64" rx="16" fill={MARK.ink} />}
      <circle {...MARK.disc} fill={MARK.sun} />
      <path d={MARK.rays} stroke={MARK.sun} strokeWidth={4.2} strokeLinecap="round" />
    </svg>
  );
}
