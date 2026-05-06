import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/**
 * Favicon: A key icon rendered in the project's amber color on a dark background.
 * The design is a stylized old-fashioned key silhouette — representing
 * "extracting keys" from Humble Bundle.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          borderRadius: "6px",
        }}
      >
        {/* Key symbol using SVG path */}
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffb627"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Key head (circle) */}
          <circle cx="8" cy="8" r="5" />
          {/* Key shaft */}
          <path d="M11.5 11.5L22 22" />
          {/* Key teeth */}
          <path d="M17 17l2 2" />
          <path d="M19.5 14.5l2 2" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
