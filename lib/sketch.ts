// Helpers for the hand-drawn look. rough.js draws every shape with a fixed seed, so redraws are stable.
import rough from "roughjs";
import type { Options } from "roughjs/bin/core";
import type { RoughSVG } from "roughjs/bin/svg";
import type { Pt } from "./geometry";

export const NS = "http://www.w3.org/2000/svg";
export const INK = "#1e1e1e";
export const RED = "#e03131";
export const ROUGH = 0.55;

export const ro = (o: Options = {}): Options => ({ roughness: ROUGH, bowing: 1, ...o });

export function sketch(svg: SVGSVGElement): RoughSVG {
  svg.replaceChildren();
  return rough.svg(svg);
}

// Text node. `cls` picks the font: "t-kalam", "t-sans" or "t-mono" (see globals.css).
export function text(parent: Element, x: number, y: number, t: string | number, cls: string, attrs: Record<string, string | number> = {}) {
  const e = document.createElementNS(NS, "text");
  e.setAttribute("x", String(x));
  e.setAttribute("y", String(y));
  e.setAttribute("class", cls);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  e.textContent = String(t);
  parent.appendChild(e);
  return e;
}

export function arrowHead(rc: RoughSVG, p: Pt, q: Pt, o: Options) {
  const a = Math.atan2(q[1] - p[1], q[0] - p[0]);
  const L = 10;
  return rc.linearPath(
    [
      [q[0] - L * Math.cos(a - 0.45), q[1] - L * Math.sin(a - 0.45)],
      q,
      [q[0] - L * Math.cos(a + 0.45), q[1] - L * Math.sin(a + 0.45)],
    ],
    o
  );
}

export const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const sleep = (ms: number) => new Promise((r) => setTimeout(r, reducedMotion() ? 0 : ms));
