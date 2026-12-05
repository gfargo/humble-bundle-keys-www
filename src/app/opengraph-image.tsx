import { ImageResponse } from "next/og";

export const alt = "humble-bundle-keys: every key in your Humble Bundle library, in one CSV.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Open Graph card in the site's own grammar: stone above, blueprint blue
 * below, the headline across the seam with a revealed key beside it.
 */
export default async function OGImage() {
  const stone = "#dfdedb";
  const blue = "#2456d6";
  const deep = "#0a1a45";
  const ink = "#26251e";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", position: "relative", background: blue }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 315, background: stone }} />
        <div style={{ position: "absolute", left: 64, top: 48, fontSize: 30, fontWeight: 600, color: ink }}>
          humble-bundle-keys
        </div>
        <div style={{ position: "absolute", left: 64, top: 150, display: "flex", alignItems: "flex-end", gap: 28 }}>
          <span style={{ fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 1, color: blue }}>Every key</span>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", background: ink, color: "#f4f4f2", padding: "14px 22px", marginBottom: 22, width: 420 }}>
            <span style={{ fontSize: 18, color: "#cfcdc6" }}>Tunic · May 2025 Humble Choice</span>
            <span style={{ fontSize: 28, fontFamily: "monospace", marginTop: 6, whiteSpace: "nowrap" }}>H4RW2-MN8QX-T6CEJ</span>
          </div>
        </div>
        <div style={{ position: "absolute", left: 64, top: 318, fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 1, color: deep }}>
          One CSV.
        </div>
        <div style={{ position: "absolute", left: 64, bottom: 56, fontSize: 30, color: "#f4f4f2", maxWidth: 1000 }}>
          Every game key in your Humble Bundle library, with a warning before unrevealed keys expire.
        </div>
      </div>
    ),
    { ...size }
  );
}
