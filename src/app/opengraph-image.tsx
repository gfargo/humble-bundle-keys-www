import { ImageResponse } from "next/og";

export const alt = "humble-bundle-keys: every key in your Humble Bundle library, in one CSV.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const HEADLINE = "EVERY KEYONE CSV.";
const WORDMARK = "humble-bundle-keys";
const LABEL = "Tunic · May 2025 Humble Choice";
const KEY = "H4RW2-MN8QX-T6CEJ";
const SENTENCE = "Every game key in your Humble Bundle library, with a warning before unrevealed keys expire.";

/** One Google font, subset to the text it sets. Null offline, so the card still renders. */
async function loadFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`,
      { signal: AbortSignal.timeout(8000) }
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    if (!url) return null;
    return await fetch(url, { signal: AbortSignal.timeout(8000) }).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

/**
 * Open Graph card in the site's own grammar: stone ground, the headline on
 * one line in condensed capitals, a revealed key set into it in blue.
 */
export default async function OGImage() {
  const stone = "#dfdedb";
  const blue = "#2456d6";
  const ink = "#26251e";
  const [barlow, bricolage, bricolageBold, mono] = await Promise.all([
    loadFont("Barlow Condensed", 700, HEADLINE),
    loadFont("Bricolage Grotesque", 400, LABEL + SENTENCE),
    loadFont("Bricolage Grotesque", 600, WORDMARK),
    loadFont("JetBrains Mono", 500, KEY),
  ]);
  const fonts = [
    barlow && { name: "Barlow Condensed", data: barlow, weight: 700 as const },
    bricolage && { name: "Bricolage Grotesque", data: bricolage, weight: 400 as const },
    bricolageBold && { name: "Bricolage Grotesque", data: bricolageBold, weight: 600 as const },
    mono && { name: "JetBrains Mono", data: mono, weight: 500 as const },
  ].filter((f) => !!f);
  const display = barlow ? "Barlow Condensed" : undefined;
  const body = bricolage ? "Bricolage Grotesque" : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: stone,
          color: ink,
          fontFamily: body,
          padding: "48px 56px",
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 600 }}>{WORDMARK}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, justifyContent: "space-between" }}>
          <span style={{ fontFamily: display, fontSize: 104, fontWeight: 700, lineHeight: 1, whiteSpace: "nowrap" }}>EVERY KEY</span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              background: blue,
              color: "#ffffff",
              padding: "16px 22px",
              width: 300,
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: 17, color: "#dde5fa", whiteSpace: "nowrap" }}>{LABEL}</span>
            <span style={{ fontSize: 23, fontFamily: mono ? "JetBrains Mono" : "monospace", marginTop: 6, whiteSpace: "nowrap" }}>
              {KEY}
            </span>
          </div>
          <span style={{ fontFamily: display, fontSize: 104, fontWeight: 700, lineHeight: 1, whiteSpace: "nowrap" }}>ONE CSV.</span>
        </div>
        <div style={{ fontSize: 30, maxWidth: 1000 }}>
          {SENTENCE}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts.map((f) => ({ ...f, style: "normal" as const })),
    }
  );
}
