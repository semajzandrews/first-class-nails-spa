import { ImageResponse } from "next/og";
import { site } from "./lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "First Class Nails & Spa, South Orange nail studio where color is the craft";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          background: "#f4efe6",
          color: "#221a18",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#7c1230",
            fontSize: 21,
            letterSpacing: 6,
            textTransform: "uppercase",
            fontFamily: "Helvetica, Arial, sans-serif",
            fontWeight: 700,
          }}
        >
          <div style={{ width: 46, height: 1.5, background: "#7c1230" }} />
          South Orange Village · Since 2011
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, lineHeight: 1.0, color: "#221a18" }}>
            Color is the craft.
          </div>
          <div style={{ fontSize: 92, lineHeight: 1.0, color: "#9c1c3e" }}>
            The set is the proof.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontFamily: "Helvetica, Arial, sans-serif",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontSize: 34, color: "#221a18", fontFamily: "Georgia, serif" }}>
              First Class Nails &amp; Spa
            </div>
            <div style={{ fontSize: 22, color: "#8a7a72" }}>
              {`129 S Orange Ave · ${site.phone}`}
            </div>
          </div>
          <div
            style={{
              width: 70,
              height: 88,
              background: "#9c1c3e",
              borderRadius: "50% 50% 50% 50% / 62% 62% 38% 38%",
              display: "flex",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
