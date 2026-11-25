import { ImageResponse } from "next/og";
import { diagrams, type DNode, type NodeKind, type Side } from "@/lib/diagrams";
import { DEFAULT_H, anchor, route, toPath } from "@/lib/geometry";
import { projects } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Architecture diagram";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

const KIND: Record<NodeKind, { bg: string; border: string; color: string; sub: string; dashed?: boolean }> = {
  io: { bg: "#f9fafb", border: "#d1d5db", color: "#111827", sub: "#6b7280" },
  svc: { bg: "#ffffff", border: "#d1d5db", color: "#111827", sub: "#6b7280" },
  agent: { bg: "#111827", border: "#111827", color: "#ffffff", sub: "#9ca3af" },
  model: { bg: "#eff6ff", border: "#bfdbfe", color: "#111827", sub: "#6b7280" },
  guard: { bg: "#ffffff", border: "#9ca3af", color: "#111827", sub: "#6b7280", dashed: true },
  store: { bg: "#f8fafc", border: "#94a3b8", color: "#111827", sub: "#6b7280" },
  ext: { bg: "#ffffff", border: "#d1d5db", color: "#111827", sub: "#6b7280" },
};

export default async function OG({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = projects.find((x) => x.id === id)!;
  const d = diagrams[id];

  const area = { x: 40, y: 176, w: 1120, h: 398 };
  const s = Math.min(area.w / d.width, area.h / d.height);
  const ox = area.x + (area.w - d.width * s) / 2;
  const oy = area.y + (area.h - d.height * s) / 2;
  const byId = Object.fromEntries(d.nodes.map((n) => [n.id, n])) as Record<string, DNode>;

  const paths = d.edges.map((e) => {
    const [fa, fs] = e.from.split(".") as [string, Side];
    const [ta, ts] = e.to.split(".") as [string, Side];
    return { d: toPath(route(anchor(byId[fa], fs), fs, anchor(byId[ta], ts), ts, e.via)), dashed: e.dashed };
  });

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#fbfbfc" }}>
        <div style={{ position: "absolute", left: 56, top: 44, display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 18, letterSpacing: 4, color: "#9ca3af", textTransform: "uppercase" }}>How it works</div>
          <div style={{ fontSize: 54, color: "#111827", marginTop: 6, fontWeight: 400 }}>{p.name}</div>
        </div>
        <div style={{ position: "absolute", right: 56, top: 52, display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
          <div style={{ fontSize: 22, color: "#111827" }}>Gaurav Shrivastav</div>
          <div style={{ fontSize: 16, color: "#6b7280", marginTop: 4 }}>Senior AI Engineer</div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 24,
            top: area.y - 18,
            width: 1152,
            height: area.h + 36,
            borderRadius: 20,
            border: "1px solid #e5e7eb",
            background: "#ffffff",
            display: "flex",
          }}
        />

        {d.groups?.map((g) => (
          <div
            key={g.label}
            style={{
              position: "absolute",
              left: ox + g.x * s,
              top: oy + g.y * s,
              width: g.w * s,
              height: g.h * s,
              borderRadius: 12 * s,
              border: "1.5px dashed #d1d5db",
              background: "rgba(243,244,246,0.6)",
              display: "flex",
              padding: `${6 * s}px ${12 * s}px`,
              fontSize: 10 * s,
              letterSpacing: 2,
              color: "#9ca3af",
            }}
          >
            {g.label.toUpperCase()}
          </div>
        ))}

        <svg
          width={d.width * s}
          height={d.height * s}
          viewBox={`0 0 ${d.width} ${d.height}`}
          style={{ position: "absolute", left: ox, top: oy }}
        >
          {paths.map((e, i) => (
            <path key={i} d={e.d} fill="none" stroke="#93a3b8" strokeWidth={1.6} strokeDasharray={e.dashed ? "5 5" : undefined} />
          ))}
        </svg>

        {d.nodes.map((n) => {
          const k = KIND[n.kind];
          const h = (n.h ?? DEFAULT_H) * s;
          return (
            <div
              key={n.id}
              style={{
                position: "absolute",
                left: ox + n.x * s,
                top: oy + n.y * s,
                width: n.w * s,
                height: h,
                borderRadius: n.kind === "io" ? h / 2 : n.kind === "store" ? 16 * s : 10 * s,
                border: `1.5px ${k.dashed ? "dashed" : "solid"} ${k.border}`,
                borderTopWidth: n.kind === "store" ? 5 : 1.5,
                background: k.bg,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ fontSize: 13 * s, color: k.color, fontWeight: 600 }}>{n.label}</div>
              {n.sub && <div style={{ fontSize: 10.5 * s, color: k.sub, marginTop: 1 }}>{n.sub}</div>}
            </div>
          );
        })}

        <div style={{ position: "absolute", left: 56, bottom: 12, fontSize: 15, color: "#9ca3af", display: "flex" }}>
          gaurav21s-aiml.vercel.app/projects/{p.id}
        </div>
      </div>
    ),
    size
  );
}
