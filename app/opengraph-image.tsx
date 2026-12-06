import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Grafene — Engineering Connected Software Ecosystems";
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
          backgroundColor: "#09090b",
          padding: "72px 80px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: 22, color: "#a1a1aa" }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "9999px",
              backgroundColor: "#FF4B33",
            }}
          />
          <span>GRAFENE.IN // TECHNOLOGY ORGANIZATION</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", fontSize: 108, fontWeight: 800, letterSpacing: "-0.03em" }}>
            <span>&lt;</span>
            <span style={{ color: "#FF4B33" }}>/</span>
            <span>Grafene</span>
            <span>&gt;</span>
          </div>
          <div style={{ width: 72, height: 5, backgroundColor: "#FF4B33" }} />
          <div style={{ fontSize: 34, color: "#d4d4d8", maxWidth: 860 }}>
            Strong bonds. Connected software ecosystems built to scale.
          </div>
        </div>

        <div style={{ display: "flex", gap: "36px", fontSize: 22, color: "#71717a" }}>
          <span>01 Gravitas</span>
          <span>02 Teamlane</span>
          <span>03 Grafene Auth</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
