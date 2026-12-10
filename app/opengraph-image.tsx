import { ImageResponse } from "next/og";

export const alt = "Celebrating Life · Paws & People";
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
          justifyContent: "center",
          alignItems: "center",
          background: "#fbf6ee",
          color: "#3d2f28",
          fontSize: 48,
        }}
      >
        <div style={{ display: "flex", gap: 40, marginBottom: 40 }}>
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: 999,
              background: "#f2a63b",
            }}
          />
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: 999,
              background: "#2f3260",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <div
              style={{
                width: 80,
                height: 120,
                borderRadius: 999,
                background: "#e4e3f4",
              }}
            />
          </div>
        </div>
        <div style={{ fontSize: 40, color: "#6b5a50" }}>Celebrating Life</div>
        <div style={{ fontSize: 96, fontWeight: 700 }}>Paws &amp; People</div>
        <div style={{ fontSize: 36, color: "#6b5a50", marginTop: 16 }}>
          Fresh Together · Soft Together
        </div>
      </div>
    ),
    size,
  );
}
