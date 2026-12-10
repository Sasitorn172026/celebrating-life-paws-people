import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

export const alt = "Celebrating Life · Paws & People";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const read = (file: string) =>
  readFile(join(process.cwd(), "public/brand", file), "base64").then(
    (d) => `data:image/png;base64,${d}`,
  );

const [logo, fresh, soft] = await Promise.all([
  read("logo.png"),
  read("bottle-fresh-people.png"),
  read("bottle-soft-people.png"),
]);

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#f5f1e1",
          color: "#1e1b18",
          padding: "0 80px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <img src={logo} width={520} height={237} alt="" />
          <div style={{ fontSize: 56, marginTop: 30 }}>Paws &amp; People</div>
          <div style={{ fontSize: 30, color: "#4f4a43", marginTop: 8 }}>
            Fresh Together · Soft Together
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 16 }}>
          <img src={fresh} width={190} height={525} alt="" />
          <img src={soft} width={190} height={525} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
