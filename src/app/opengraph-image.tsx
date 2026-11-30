import { ImageResponse } from "next/og";
import { hero, identity } from "@/data/content";
import { loadOgFonts } from "@/lib/og-fonts";

/*
 * Social sharing image (Open Graph + Twitter/X fallback), generated at build time.
 * Same design language as the site: navy background, serif type, one teal accent,
 * and a faint brain-slice outline with scanner corner marks on the right.
 */

export const alt = `${identity.name} · ${identity.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAVY = "#0b1426";
const TEAL = "#2dd4bf";
const SLATE = "#94a3b8";

export default async function OpengraphImage() {
  const fonts = loadOgFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: NAVY,
          fontFamily: "Newsreader",
          position: "relative",
        }}
      >
        {/* faint brain-slice outline on the right */}
        <svg width="460" height="560" viewBox="0 0 460 560" style={{ position: "absolute", right: 40, top: 35 }}>
          <ellipse cx="230" cy="280" rx="190" ry="235" fill="none" stroke="#22314f" strokeWidth="2" />
          <ellipse cx="230" cy="280" rx="178" ry="222" fill="none" stroke="#22314f" strokeWidth="2" />
          <ellipse cx="230" cy="280" rx="160" ry="203" fill="none" stroke="#1d2a45" strokeWidth="2" />
          <path d="M230 78 L230 190 M230 380 L230 482" stroke="#22314f" strokeWidth="2" />
          <path d="M222 205 C200 210 192 250 198 290 C204 320 214 330 210 352 C232 330 228 290 226 250 Z" fill="none" stroke="#2a3a5c" strokeWidth="2" />
          <path d="M238 205 C260 210 268 250 262 290 C256 320 246 330 250 352 C228 330 232 290 234 250 Z" fill="none" stroke="#2a3a5c" strokeWidth="2" />
          <path d="M20 300 L440 300" stroke={TEAL} strokeOpacity="0.55" strokeWidth="2" />
          {/* scanner corner marks */}
          <path d="M10 40 L10 10 L40 10 M420 10 L450 10 L450 40 M10 520 L10 550 L40 550 M420 550 L450 550 L450 520" fill="none" stroke="#2a3a5c" strokeWidth="2" />
        </svg>

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", width: 820 }}>
          <div style={{ display: "flex", alignItems: "center", color: TEAL, fontSize: 24, letterSpacing: 4 }}>
            {identity.monogram}
            <div style={{ width: 120, height: 2, background: "#22314f", marginLeft: 24 }} />
          </div>
          <div style={{ marginTop: 36, fontSize: 76, lineHeight: 1.05, color: "white" }}>{identity.name}</div>
          <div style={{ marginTop: 24, fontSize: 28, color: SLATE, letterSpacing: 1 }}>{identity.title}</div>
          <div style={{ marginTop: 48, fontSize: 40, fontStyle: "italic", color: "#e2e8f0" }}>{hero.tagline}</div>
          <div style={{ marginTop: 40, width: 64, height: 3, background: TEAL }} />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
