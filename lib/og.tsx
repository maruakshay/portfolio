import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { MARK, MarkSvg } from "@/lib/brand";

// Shared pieces for next/og share images (rendered at build time).
// Fonts are local woff files so builds never depend on a network fetch.

export const OG_SIZE = { width: 1200, height: 630 };

// Light, like the site's opening shot: warm white, one sun, ink type.
export const C = {
  bg: MARK.paper,
  ink: MARK.ink,
  muted: "rgba(20,20,20,0.62)",
  faint: "rgba(20,20,20,0.42)",
  rule: "rgba(20,20,20,0.12)",
  accent: MARK.ink,
  sun: MARK.sun,
};

/** The sun glow at the top of every card. */
export const SUN_WASH =
  "radial-gradient(circle at 50% -12%, #FFD21F 0%, #FFDF5C 16%, #FFEFA6 32%, #FFF8DC 46%, #FFFDF6 62%)";

export async function ogFonts() {
  const dir = join(process.cwd(), "lib/og-fonts");
  const [sans, serif, mono] = await Promise.all([
    readFile(join(dir, "inter-tight-latin-500-normal.woff")),
    readFile(join(dir, "source-serif-4-latin-700-italic.woff")),
    readFile(join(dir, "ibm-plex-mono-latin-500-normal.woff")),
  ]);
  return [
    { name: "Inter Tight", data: sans, weight: 500 as const, style: "normal" as const },
    { name: "Source Serif", data: serif, weight: 700 as const, style: "italic" as const },
    { name: "Plex Mono", data: mono, weight: 500 as const, style: "normal" as const },
  ];
}

/** Light card frame: the sun at the top, header with mark + billing line. */
export function OgFrame({ children, tag }: { children: React.ReactNode; tag: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "52px 72px",
        backgroundColor: C.bg,
        backgroundImage: SUN_WASH,
        color: C.ink,
        fontFamily: "Inter Tight",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <MarkSvg size={56} />
          <span style={{ fontFamily: "Plex Mono", fontSize: 22, letterSpacing: 3, color: C.muted }}>AKSHAY MARU</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: "Plex Mono", fontSize: 20, letterSpacing: 2.5, color: C.muted }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: C.ink }} />
          {tag}
        </div>
      </div>
      {children}
    </div>
  );
}
