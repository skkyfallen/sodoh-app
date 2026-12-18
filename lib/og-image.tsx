import { ImageResponse } from "next/og";
import { siteAlternateNames } from "@/lib/site";

export const ogImageSize = { width: 1200, height: 630 } as const;
export const ogImageContentType = "image/png";
export const ogImageAltText =
  "Sodoh Nigeria Limited — Nigerian agricultural produce sourcing, Abuja";

/** Generated 1200x630 social/search preview image (Open Graph standard). */
export function generateOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          background: "#071a10",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#7be2a6",
            marginBottom: 28,
          }}
        >
          {"Sourcing agricultural produce in Nigeria"}
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 1.02 }}>
          {"Sodoh Nigeria Limited"}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 34,
            lineHeight: 1.35,
            color: "rgba(255,255,255,0.82)",
            marginTop: 32,
            maxWidth: 980,
          }}
        >
          {
            "Sesame · Cassava · Cocoa · Ginger · Maize · Yam · Palm oil — for buyers in Nigeria and worldwide, from Abuja."
          }
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "rgba(255,255,255,0.55)", marginTop: 44 }}>
          {siteAlternateNames.join("  ·  ")}
        </div>
      </div>
    ),
    { ...ogImageSize },
  );
}
