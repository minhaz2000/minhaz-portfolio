import { ImageResponse } from "next/og";
import { identity } from "@/data/content";
import { loadOgFonts } from "@/lib/og-fonts";

/** iOS home-screen icon (Safari also uses it where SVG favicons are not supported). */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b1426",
          color: "#2dd4bf",
          fontFamily: "Newsreader",
          fontSize: 64,
          letterSpacing: -1,
        }}
      >
        {identity.monogram}
      </div>
    ),
    { ...size, fonts: loadOgFonts() },
  );
}
