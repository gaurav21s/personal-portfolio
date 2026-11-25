import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#111827", borderRadius: "50%", color: "#ffffff", fontSize: 100, fontWeight: 300 }}>
        G
      </div>
    ),
    size
  );
}
