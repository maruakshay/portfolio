import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { MarkSvg } from "@/lib/brand";
import { C, OG_SIZE, SUN_WASH, ogFonts } from "@/lib/og";

export const alt =
  "Akshay Maru, senior creative AI developer, smiling in a black t-shirt. Six years shipping AI: JupiterOne, a startup he founded and sold, 14 products of his own. Open for freelance.";
export const size = OG_SIZE;
export const contentType = "image/png";

// The share card leads with trust: a real face, a plain title and three facts
// from the résumé. Every fact traces to lib/story.ts → credits.
const FACTS = [
  { k: "6 years", v: "shipping AI products" },
  { k: "JupiterOne", v: "~45% cheaper enterprise AI" },
  { k: "Remote Leaps", v: "founded, 40K+ users, sold" },
];

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/akshay-portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: C.bg,
          backgroundImage: SUN_WASH,
          color: C.ink,
          fontFamily: "Inter Tight",
        }}
      >
        {/* Left: who, what, proof */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "48px 56px 48px 64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <MarkSvg size={52} />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 18px",
                borderRadius: 999,
                backgroundColor: C.ink,
                color: C.bg,
                fontFamily: "Plex Mono",
                fontSize: 17,
                letterSpacing: 2,
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#3ecf6e" }} />
              OPEN FOR FREELANCE
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 104, lineHeight: 0.95, letterSpacing: -5.5 }}>Akshay Maru</span>
            <span style={{ marginTop: 18, fontSize: 40, lineHeight: 1.15, letterSpacing: -1.2, color: C.muted }}>
              Senior creative AI developer
            </span>
          </div>

          <div style={{ display: "flex", gap: 28, borderTop: `1px solid ${C.rule}`, paddingTop: 22 }}>
            {FACTS.map((f) => (
              <div key={f.k} style={{ display: "flex", flexDirection: "column", gap: 4, maxWidth: 200 }}>
                <span style={{ fontSize: 26, letterSpacing: -0.8 }}>{f.k}</span>
                <span style={{ fontSize: 18, lineHeight: 1.3, color: C.muted }}>{f.v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: the real photo, full height, framed as a film still */}
        <div style={{ display: "flex", position: "relative", width: 440, height: "100%", padding: "28px 28px 28px 0" }}>
          <img
            src={src}
            alt=""
            width={412}
            height={574}
            style={{ width: 412, height: 574, objectFit: "cover", objectPosition: "50% 20%", borderRadius: 28 }}
          />
          <div
            style={{
              position: "absolute",
              left: -18,
              bottom: 64,
              display: "flex",
              padding: "8px 16px",
              borderRadius: 999,
              backgroundColor: C.sun,
              color: C.ink,
              fontFamily: "Plex Mono",
              fontSize: 16,
              letterSpacing: 2,
              transform: "rotate(-5deg)",
            }}
          >
            STILL · 2026
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
