"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { DEdge, DNode, Diagram, Side } from "@/lib/diagrams";

const DEFAULT_H = 46;

type Pt = [number, number];

function anchor(n: DNode, side: Side): Pt {
  const h = n.h ?? DEFAULT_H;
  switch (side) {
    case "l":
      return [n.x, n.y + h / 2];
    case "r":
      return [n.x + n.w, n.y + h / 2];
    case "t":
      return [n.x + n.w / 2, n.y];
    case "b":
      return [n.x + n.w / 2, n.y + h];
  }
}

function route(a: Pt, sa: Side, b: Pt, sb: Side, via?: number): Pt[] {
  const horizA = sa === "l" || sa === "r";
  const horizB = sb === "l" || sb === "r";
  if (horizA && horizB) {
    if (a[1] === b[1] && via === undefined) return [a, b];
    const x = via ?? (a[0] + b[0]) / 2;
    return [a, [x, a[1]], [x, b[1]], b];
  }
  if (!horizA && !horizB) {
    if (a[0] === b[0] && via === undefined) return [a, b];
    const y = via ?? (a[1] + b[1]) / 2;
    return [a, [a[0], y], [b[0], y], b];
  }
  if (horizA) return [a, [b[0], a[1]], b];
  return [a, [a[0], b[1]], b];
}

function toPath(pts: Pt[]) {
  return pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
}

function labelPos(pts: Pt[]): Pt {
  let best = 0;
  let bi = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    if (d > best) {
      best = d;
      bi = i;
    }
  }
  return [(pts[bi][0] + pts[bi + 1][0]) / 2, (pts[bi][1] + pts[bi + 1][1]) / 2];
}

export default function ArchDiagram({ id, diagram, title }: { id: string; diagram: Diagram; title: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const byId = useMemo(() => Object.fromEntries(diagram.nodes.map((n) => [n.id, n])), [diagram]);

  const edges = useMemo(
    () =>
      diagram.edges.map((e: DEdge, i) => {
        const [fa, fs] = e.from.split(".") as [string, Side];
        const [ta, ts] = e.to.split(".") as [string, Side];
        const pts = route(anchor(byId[fa], fs), fs, anchor(byId[ta], ts), ts, e.via);
        return { ...e, key: `${id}-e${i}`, fromId: fa, toId: ta, d: toPath(pts), lp: labelPos(pts) };
      }),
    [diagram, byId, id]
  );

  const linked = useMemo(() => {
    if (!active) return null;
    const s = new Set<string>([active]);
    edges.forEach((e) => {
      if (e.fromId === active) s.add(e.toId);
      if (e.toId === active) s.add(e.fromId);
    });
    return s;
  }, [active, edges]);

  const activeNode = active ? byId[active] : null;
  const animate = inView && !reduced;

  return (
    <figure ref={ref} className="arch">
      <div className="arch-scroll" onMouseLeave={() => setActive(null)}>
        <svg
          viewBox={`0 0 ${diagram.width} ${diagram.height}`}
          role="img"
          aria-label={`Architecture of ${title}. ${diagram.summary}`}
          className="arch-svg"
          style={{ minWidth: 640 }}
        >
          <defs>
            <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" className="arch-arrow" />
            </marker>
            <marker id={`${id}-arrow-on`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" className="arch-arrow-on" />
            </marker>
          </defs>

          {diagram.groups?.map((g) => (
            <g key={g.label}>
              <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={12} className="arch-group" />
              <text x={g.x + 14} y={g.y + 18} className="arch-group-label">
                {g.label.toUpperCase()}
              </text>
            </g>
          ))}

          {edges.map((e) => {
            const on = active && (e.fromId === active || e.toId === active);
            const dim = active && !on;
            return (
              <g key={e.key} className={`arch-edge${on ? " is-on" : ""}${dim ? " is-dim" : ""}`}>
                <path
                  id={e.key}
                  d={e.d}
                  fill="none"
                  className={`arch-line${e.dashed ? " is-dashed" : ""}${animate ? " is-flowing" : ""}`}
                  markerEnd={`url(#${id}-arrow${on ? "-on" : ""})`}
                  markerStart={e.both ? `url(#${id}-arrow${on ? "-on" : ""})` : undefined}
                />
                {animate && !e.dashed && (
                  <circle r={2.6} className="arch-dot">
                    <animateMotion dur={`${2.4 + (e.key.length % 3) * 0.4}s`} repeatCount="indefinite" rotate="auto">
                      <mpath href={`#${e.key}`} />
                    </animateMotion>
                  </circle>
                )}
                {e.label && (
                  <text x={e.lp[0]} y={e.lp[1] - 7} textAnchor="middle" className="arch-edge-label">
                    {e.label}
                  </text>
                )}
              </g>
            );
          })}

          {diagram.nodes.map((n) => {
            const h = n.h ?? DEFAULT_H;
            const dim = linked && !linked.has(n.id);
            const isActive = active === n.id;
            const cx = n.x + n.w / 2;
            return (
              <g
                key={n.id}
                className={`arch-node k-${n.kind}${dim ? " is-dim" : ""}${isActive ? " is-active" : ""}`}
                tabIndex={0}
                role="button"
                aria-label={`${n.label}${n.sub ? `, ${n.sub}` : ""}. ${n.detail}`}
                onMouseEnter={() => setActive(n.id)}
                onFocus={() => setActive(n.id)}
                onBlur={() => setActive(null)}
                onClick={() => setActive((a) => (a === n.id ? null : n.id))}
              >
                {n.kind === "store" ? (
                  <g className="arch-shape">
                    <path
                      d={`M${n.x} ${n.y + 9} v${h - 18} a${n.w / 2} 9 0 0 0 ${n.w} 0 v${-(h - 18)}`}
                      className="arch-body"
                    />
                    <ellipse cx={cx} cy={n.y + 9} rx={n.w / 2} ry={9} className="arch-body arch-lid" />
                  </g>
                ) : (
                  <rect
                    x={n.x}
                    y={n.y}
                    width={n.w}
                    height={h}
                    rx={n.kind === "io" ? h / 2 : 10}
                    className="arch-shape arch-body"
                  />
                )}
                {n.kind === "ext" && <circle cx={n.x + 12} cy={n.y + 12} r={3} className="arch-ext-dot" />}
                <text
                  x={cx}
                  y={n.sub ? n.y + h / 2 + (n.kind === "store" ? 4 : -2) : n.y + h / 2 + 4}
                  textAnchor="middle"
                  className="arch-label"
                >
                  {n.label}
                </text>
                {n.sub && (
                  <text x={cx} y={n.y + h / 2 + (n.kind === "store" ? 18 : 13)} textAnchor="middle" className="arch-sub">
                    {n.sub}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="arch-caption" aria-live="polite">
        {activeNode ? (
          <>
            <span className="arch-caption-title">{activeNode.label}</span>
            <span>{activeNode.detail}</span>
          </>
        ) : (
          <>
            <span className="arch-caption-title">How it works</span>
            <span>{diagram.summary}</span>
            <span className="arch-hint">Hover or tap a box to see what it does.</span>
          </>
        )}
      </figcaption>
    </figure>
  );
}
