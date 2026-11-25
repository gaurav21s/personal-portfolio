import type { DNode, Side } from "./diagrams";

export const DEFAULT_H = 46;

export type Pt = [number, number];

export function anchor(n: DNode, side: Side): Pt {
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

export function route(a: Pt, sa: Side, b: Pt, sb: Side, via?: number): Pt[] {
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

export function toPath(pts: Pt[]) {
  return pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
}

export function labelPos(pts: Pt[]): Pt {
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
