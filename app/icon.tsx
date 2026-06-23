import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// The lacquer-drop mark: a garnet drop on warm oat paper.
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
          background: "#f4efe6",
        }}
      >
        <div
          style={{
            width: 30,
            height: 38,
            background: "#9c1c3e",
            borderRadius: "50% 50% 50% 50% / 62% 62% 38% 38%",
            boxShadow: "inset 6px 5px 0 rgba(255,255,255,0.28)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
