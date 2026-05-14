import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Muhammad Ibad — React & Next.js Frontend Developer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          color: "#ffffff",
          padding: 72,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "#ff3d3d",
            }}
          >
            {"// FRONTEND DEVELOPER"}
          </div>
          <div
            style={{
              fontSize: 96,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              lineHeight: 0.95,
              fontWeight: 700,
            }}
          >
            MUHAMMAD IBAD
          </div>
          <div
            style={{
              fontSize: 26,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.55)",
              maxWidth: 900,
            }}
          >
            React & Next.js Engineer · JavaScript Developer Karachi · UI Developer Pakistan
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 22,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.45)",
          }}
        >
          <span>ibad.io</span>
          <span style={{ color: "#ff3d3d" }}>AVAILABLE FOR HIRE</span>
        </div>
      </div>
    ),
    size,
  );
}
