import { ImageResponse } from "next/og";

export const alt = "Derry Website Agency — Building Better Websites for Better Businesses.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#060d1c", color: "white", padding: 80 }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -4, display: "flex" }}>
            derry<span style={{ color: "#2563ff" }}>/</span>
          </div>
          <div style={{ fontSize: 18, letterSpacing: 6, color: "rgba(255,255,255,0.6)", marginBottom: 12, display: "flex", flexDirection: "column" }}>
            <span>WEBSITE</span><span>AGENCY</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: -3, lineHeight: 1.05, display: "flex", flexWrap: "wrap" }}>
            Your Business Deserves a Better Website.
          </div>
          <div style={{ fontSize: 28, marginTop: 28, color: "rgba(255,255,255,0.65)", display: "flex" }}>
            Web design, development & hosting · Derry/Londonderry, Northern Ireland
          </div>
        </div>
      </div>
    ),
    size,
  );
}
