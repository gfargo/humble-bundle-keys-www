import { ImageResponse } from "next/og";

export const alt = "humble-bundle-keys — Every key. One CSV.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Open Graph image generated at build time.
 *
 * Design: Dark terminal aesthetic with the project tagline,
 * a simulated terminal output showing keys being extracted,
 * and the amber/green phosphor color scheme.
 */
export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0a0a0a",
          fontFamily: "monospace",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Grid background pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(42,42,42,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(42,42,42,0.4) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Ambient glow - top left */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            left: "-100px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,182,39,0.08) 0%, transparent 70%)",
          }}
        />

        {/* Ambient glow - bottom right */}
        <div
          style={{
            position: "absolute",
            bottom: "-80px",
            right: "-80px",
            width: "350px",
            height: "350px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(57,255,20,0.06) 0%, transparent 70%)",
          }}
        />

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "80px",
            position: "relative",
            height: "100%",
          }}
        >
          {/* Top: project name + badge */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 14px",
                borderRadius: "20px",
                border: "1px solid #3a3a3a",
                background: "rgba(17,17,17,0.8)",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#39ff14",
                }}
              />
              <span style={{ color: "#8a8578", fontSize: "16px" }}>
                Open Source - MIT Licensed
              </span>
            </div>
          </div>

          {/* Headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "32px" }}>
            <span
              style={{
                fontSize: "72px",
                fontWeight: 900,
                color: "#e8e4dc",
                lineHeight: 1,
                letterSpacing: "-2px",
              }}
            >
              Every key.
            </span>
            <span
              style={{
                fontSize: "72px",
                fontWeight: 900,
                color: "#ffb627",
                lineHeight: 1,
                letterSpacing: "-2px",
              }}
            >
              One CSV.
            </span>
          </div>

          {/* Subtext */}
          <span style={{ fontSize: "22px", color: "#8a8578", maxWidth: "700px", lineHeight: 1.5 }}>
            Pull every Steam key out of your Humble Bundle account.
            Reveals hidden keys, claims Choice games, writes a structured CSV.
          </span>

          {/* Terminal snippet at bottom */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginTop: "40px",
              padding: "14px 20px",
              borderRadius: "8px",
              background: "rgba(17,17,17,0.9)",
              border: "1px solid #2a2a2a",
              maxWidth: "520px",
            }}
          >
            <span style={{ color: "#ffb627", fontSize: "16px" }}>$</span>
            <span style={{ color: "#e8e4dc", fontSize: "16px" }}>
              pip install humble-bundle-keys
            </span>
          </div>
        </div>

        {/* Right side: floating key icons */}
        <div
          style={{
            position: "absolute",
            right: "80px",
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            opacity: 0.6,
          }}
        >
          {["AAAAA-BBBBB-CCCCC", "DDDDD-EEEEE-FFFFF", "GGGGG-HHHHH-IIIII"].map((key, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 14px",
                borderRadius: "6px",
                background: "rgba(26,26,26,0.8)",
                border: "1px solid #2a2a2a",
                transform: `translateX(${i * 20}px)`,
              }}
            >
              <span style={{ color: "#39ff14", fontSize: "13px" }}>+</span>
              <span style={{ color: "#e8e4dc", fontSize: "14px", letterSpacing: "1px" }}>
                {key}
              </span>
              <span style={{ color: "#5a5549", fontSize: "12px", marginLeft: "8px" }}>steam</span>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "linear-gradient(90deg, #ffb627, #39ff14, #ffb627)",
            opacity: 0.7,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
