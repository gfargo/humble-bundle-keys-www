import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Apple Touch Icon: Larger version of the key icon with more detail.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #111111 0%, #0a0a0a 100%)",
          borderRadius: "36px",
        }}
      >
        <svg
          width="100"
          height="100"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffb627"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="8" cy="8" r="5" />
          <path d="M11.5 11.5L22 22" />
          <path d="M17 17l2 2" />
          <path d="M19.5 14.5l2 2" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
