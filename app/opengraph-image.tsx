import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Gaurav Shrivastav, Senior AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const photo = await readFile(join(process.cwd(), "public/profile-2026.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const rings = [260, 460, 660, 860, 1060];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fbfbfc", position: "relative" }}>
        {rings.map((d) => (
          <div key={d} style={{ position: "absolute", width: d, height: d, left: 600 - d / 2, top: 315 - d / 2, borderRadius: 9999, border: "1px solid rgba(17,24,39,0.08)" }} />
        ))}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={150} height={150} style={{ borderRadius: 9999, border: "6px solid white", boxShadow: "0 12px 40px rgba(17,24,39,0.2)" }} alt="" />
          <div style={{ marginTop: 36, fontSize: 22, letterSpacing: 10, color: "#6b7280" }}>SENIOR AI ENGINEER | GENAI · RAG · AGENTS</div>
          <div style={{ marginTop: 18, fontSize: 76, fontWeight: 300, color: "#111827" }}>Gaurav Shrivastav</div>
        </div>
      </div>
    ),
    size
  );
}
