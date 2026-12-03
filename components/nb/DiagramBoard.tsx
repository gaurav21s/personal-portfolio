"use client";

// Hand-drawn architecture diagram. Hover, focus or tap a box to circle it and read what it does.
import { useEffect, useRef, useState } from "react";
import type { RoughSVG } from "roughjs/bin/svg";
import { diagrams, type DNode, type NodeKind, type Side } from "@/lib/diagrams";
import { DEFAULT_H, anchor, labelPos, route, type Pt } from "@/lib/geometry";
import { INK, NS, RED, arrowHead, ro, sketch, text } from "@/lib/sketch";

const PAL: Record<NodeKind, string> = { io: "#f1f3f5", svc: "#ffffff", agent: "#e5dbff", model: "#d0ebff", guard: "#ffe3e3", store: "#fff3bf", ext: "#d3f9d8" };

type Edge = { from: string; to: string; pts: Pt[] };

export default function DiagramBoard({ id, version = 0, title }: { id: string; version?: number; title: string }) {
  const d = diagrams[id];
  const svgRef = useRef<SVGSVGElement>(null);
  const overlay = useRef<SVGGElement | null>(null);
  const rcRef = useRef<RoughSVG | null>(null);
  const edges = useRef<Edge[]>([]);
  const [hot, setHot] = useState<DNode | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !d) return;
    setHot(null);
    svg.setAttribute("viewBox", `-6 -6 ${d.width + 12} ${d.height + 12}`);
    const rc = sketch(svg);
    rcRef.current = rc;
    const byId = Object.fromEntries(d.nodes.map((n) => [n.id, n]));

    (d.groups || []).forEach((g, i) => {
      svg.appendChild(rc.rectangle(g.x, g.y, g.w, g.h, ro({ stroke: "#868e96", strokeWidth: 1.4, strokeLineDash: [8, 7], roughness: 0.85, seed: 40 + i })));
      text(svg, g.x + 14, g.y + 22, g.label.toLowerCase(), "t-kalam", { "font-size": 16, "font-weight": 700, fill: "#868e96" });
    });

    edges.current = d.edges.map((e, i) => {
      const [fa, fs] = e.from.split(".") as [string, Side];
      const [ta, ts] = e.to.split(".") as [string, Side];
      const pts = route(anchor(byId[fa], fs), fs, anchor(byId[ta], ts), ts, e.via);
      svg.appendChild(rc.linearPath(pts, ro({ stroke: INK, strokeWidth: 1.6, seed: i + 7, ...(e.dashed ? { strokeLineDash: [7, 6] } : {}) })));
      svg.appendChild(arrowHead(rc, pts[pts.length - 2], pts[pts.length - 1], ro({ stroke: INK, strokeWidth: 1.5, seed: i })));
      if (e.both) svg.appendChild(arrowHead(rc, pts[1], pts[0], ro({ stroke: INK, strokeWidth: 1.5, seed: i + 50 })));
      if (e.label) {
        const [mx, my] = labelPos(pts);
        text(svg, mx, my - 8, e.label, "t-kalam edge-label", { "text-anchor": "middle", "font-size": 15, fill: "#495057" });
      }
      return { from: fa, to: ta, pts };
    });

    d.nodes.forEach((n, i) => {
      const h = n.h ?? DEFAULT_H;
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "nd");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `${n.label}. ${n.detail}`);
      const o = ro({ fill: PAL[n.kind] || "#fff", fillStyle: "solid", stroke: INK, strokeWidth: 1.8, seed: 100 + i, ...(n.kind === "guard" ? { strokeLineDash: [6, 5] } : {}) });
      if (n.kind === "store") {
        const rx = n.w / 2;
        const ry = 9;
        g.appendChild(rc.path(`M${n.x} ${n.y + ry} L${n.x} ${n.y + h - ry} A${rx} ${ry} 0 0 0 ${n.x + n.w} ${n.y + h - ry} L${n.x + n.w} ${n.y + ry}`, o));
        g.appendChild(rc.ellipse(n.x + rx, n.y + ry, n.w, ry * 2, { ...o, fill: "#fff3bf" }));
      } else if (n.kind === "io") {
        const r = h / 2;
        g.appendChild(rc.path(`M${n.x + r} ${n.y} L${n.x + n.w - r} ${n.y} A${r} ${r} 0 0 1 ${n.x + n.w - r} ${n.y + h} L${n.x + r} ${n.y + h} A${r} ${r} 0 0 1 ${n.x + r} ${n.y} Z`, o));
      } else {
        g.appendChild(rc.rectangle(n.x, n.y, n.w, h, o));
      }
      const cx = n.x + n.w / 2;
      const store = n.kind === "store";
      text(g, cx, n.sub ? n.y + h / 2 + (store ? 5 : -1) : n.y + h / 2 + 5, n.label, "t-kalam node-label", { "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: INK });
      if (n.sub) text(g, cx, n.y + h / 2 + (store ? 19 : 14), n.sub, "t-sans node-sub", { "text-anchor": "middle", "font-size": 10.5, fill: "#5d6573" });
      const on = () => setHot(n);
      g.addEventListener("mouseenter", on);
      g.addEventListener("focus", on);
      g.addEventListener("click", on);
      svg.appendChild(g);
    });

    const ov = document.createElementNS(NS, "g");
    ov.setAttribute("pointer-events", "none");
    svg.appendChild(ov);
    overlay.current = ov;
  }, [d, version]);

  // Circle the hot box in red pen and trace its edges.
  useEffect(() => {
    const ov = overlay.current;
    const rc = rcRef.current;
    if (!ov || !rc) return;
    ov.replaceChildren();
    if (!hot) return;
    const h = hot.h ?? DEFAULT_H;
    edges.current
      .filter((e) => e.from === hot.id || e.to === hot.id)
      .forEach((e, i) => {
        ov.appendChild(rc.linearPath(e.pts, ro({ stroke: RED, strokeWidth: 2.6, roughness: 0.55, seed: 300 + i })));
        ov.appendChild(arrowHead(rc, e.pts[e.pts.length - 2], e.pts[e.pts.length - 1], ro({ stroke: RED, strokeWidth: 2.2, seed: i })));
      });
    ov.appendChild(rc.ellipse(hot.x + hot.w / 2, hot.y + h / 2, hot.w + 34, h + 30, { stroke: RED, strokeWidth: 2.6, roughness: 0.9, seed: 9 }));
  }, [hot]);

  if (!d) return null;
  return (
    <div className="board">
      <div className="scroll">
        <svg ref={svgRef} role="img" aria-label={`Architecture of ${title}. ${d.summary}`} />
      </div>
      <div className="dnote" aria-live="polite">
        {hot ? (
          <>
            <b>{hot.label.toLowerCase()}</b>
            <span>{hot.detail}</span>
          </>
        ) : (
          <>
            <b>how it works</b>
            <span>
              {d.summary}
              <em>hover or tap any box</em>
            </span>
          </>
        )}
      </div>
    </div>
  );
}
