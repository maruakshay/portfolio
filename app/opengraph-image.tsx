import { ImageResponse } from "next/og";
import { MarkSvg } from "@/lib/brand";
import { C, OG_SIZE, SUN_WASH, ogFonts } from "@/lib/og";

export const alt =
  "Akshay Maru, senior creative AI developer: six years shipping AI products, from enterprise assistants to 3D worlds.";
export const size = OG_SIZE;
export const contentType = "image/png";

// The share card is the site's opening shot: sun at the top, a short hello,
// the name huge across the bottom of the frame.
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: C.bg,
          backgroundImage: SUN_WASH,
          color: C.ink,
          fontFamily: "Inter Tight",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "44px 60px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <MarkSvg size={52} />
            <span style={{ fontFamily: "Plex Mono", fontSize: 20, letterSpacing: 3, color: C.muted }}>FADE IN:</span>
          </div>
          <span style={{ fontFamily: "Plex Mono", fontSize: 19, letterSpacing: 2.5, color: C.muted }}>
            CREATIVE AI DEVELOPER · SENIOR · 6 YEARS
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexDirection: "column", padding: "0 64px", fontSize: 40, lineHeight: 1.2, letterSpacing: -1.2 }}>
            <span style={{ color: "rgba(20,20,20,0.45)" }}>Hey! I&apos;m Akshay, a senior creative AI developer.</span>
            <span style={{ color: "rgba(20,20,20,0.75)" }}>Six years shipping AI people use.</span>
          </div>
          <span
            style={{
              fontSize: 218,
              lineHeight: 0.8,
              letterSpacing: -15,
              margin: "20px 0 26px 40px",
              whiteSpace: "nowrap",
            }}
          >
            Akshay Maru
          </span>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
