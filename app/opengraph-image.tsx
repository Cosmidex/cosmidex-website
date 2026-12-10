import { ImageResponse } from "next/og";

export const alt = "COSMIDEX — Engineering what's next";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "radial-gradient(circle at 78% 38%, #7657F6 0%, #2b2366 22%, #121427 45%, #090B12 70%)",
          color: "#F2F1F8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 8 }}>COSMIDEX</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 110, letterSpacing: -5, lineHeight: 1 }}>We build</div>
          <div style={{ fontSize: 110, letterSpacing: -5, lineHeight: 1, color: "#A5B4FC" }}>what&apos;s next.</div>
          <div style={{ marginTop: 28, fontSize: 26, color: "#8B8DA3" }}>
            Software · Web · Mobile · AI · Products
          </div>
        </div>
      </div>
    ),
    size,
  );
}
