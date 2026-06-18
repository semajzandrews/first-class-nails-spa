import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "First Class Nails & Spa, South Orange nail artistry since 2011";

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
          padding: "72px 80px",
          background:
            "radial-gradient(120% 90% at 78% 18%, #16205a 0%, #0a1130 55%)",
          color: "#ece4d2",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#6883ff",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            fontFamily: "Helvetica, Arial, sans-serif",
            fontWeight: 700,
          }}
        >
          <div style={{ width: 44, height: 1.5, background: "#6883ff" }} />
          South Orange Village · Since 2011
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, lineHeight: 1.02, color: "#f1e8d6" }}>
            Look close.
          </div>
          <div
            style={{
              fontSize: 96,
              lineHeight: 1.02,
              fontStyle: "italic",
              color: "#6883ff",
            }}
          >
            The detail is the whole point.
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
            <div style={{ fontSize: 34, color: "#f1e8d6", fontFamily: "Georgia, serif" }}>
              First Class Nails &amp; Spa
            </div>
            <div style={{ fontSize: 22, color: "#a9b0c9" }}>
              129 S Orange Ave · (973) 313-0027
            </div>
          </div>
          <div
            style={{
              width: 92,
              height: 92,
              borderRadius: 999,
              border: "7px solid #6883ff",
              boxShadow: "0 0 0 3px rgba(198,209,236,0.5)",
              display: "flex",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
