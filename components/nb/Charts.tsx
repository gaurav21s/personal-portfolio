"use client";

// Cells 4 to 6: the skills x projects matrix, the RAG challenge plot and the experience timeline.
import { useEffect, useRef, useState } from "react";
import { MATRIX, MATRIX_COLS, SKILLS, WHY, rows, shortName } from "@/lib/notebook";
import { INK, RED, arrowHead, ro, sketch, text } from "@/lib/sketch";
import { useRunVersion } from "./Notebook";

const byId = Object.fromEntries(rows.map((r) => [r.id, r]));

function MatrixCell({ r, k, v, on, onPick, seed, version }: { r: number; k: number; v: number; on: boolean; onPick: () => void; seed: number; version: number }) {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const s = svg.current;
    if (!s) return;
    const W = s.parentElement?.clientWidth || 80;
    const H = s.parentElement?.clientHeight || 44;
    s.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const rc = sketch(s);
    s.appendChild(rc.rectangle(2, 2, W - 4, H - 4, ro({ stroke: "#adb5bd", strokeWidth: 1, fill: `rgba(255,107,107,${(0.08 + v * 0.75).toFixed(2)})`, fillStyle: "solid", seed })));
  }, [v, seed, version]);
  return (
    <div
      className={`c${on ? " on" : ""}`}
      tabIndex={0}
      role="button"
      aria-label={`${SKILLS[r]} in ${byId[MATRIX_COLS[k]].name}: ${v.toFixed(2)}`}
      onMouseEnter={onPick}
      onFocus={onPick}
      onClick={onPick}
    >
      <svg ref={svg} aria-hidden="true" />
      <span>{v.toFixed(2)}</span>
    </div>
  );
}

export function Matrix() {
  const version = useRunVersion(4);
  const [pick, setPick] = useState<[number, number]>([0, 0]);
  const [r, k] = pick;
  const v = MATRIX[r][k];
  const p = byId[MATRIX_COLS[k]];
  return (
    <>
      <div className="mx">
        <div />
        {MATRIX_COLS.map((c) => (
          <div key={c} className="h">
            {shortName[c]}
          </div>
        ))}
        {SKILLS.map((s, ri) => (
          <div key={s} style={{ display: "contents" }}>
            <div className="r">{s}</div>
            {MATRIX_COLS.map((c, ki) => (
              <MatrixCell key={c} r={ri} k={ki} v={MATRIX[ri][ki]} seed={ri * 6 + ki + 1} version={version} on={ri === r && ki === k} onPick={() => setPick([ri, ki])} />
            ))}
          </div>
        ))}
      </div>
      <p className="why" aria-live="polite">
        <b>
          {SKILLS[r]} × {p.name}
        </b>{" "}
        · {v.toFixed(2)}
        <br />
        {WHY[`${r},${k}`] || (v > 0.5 ? p.result : "A smaller part of this project.")}
      </p>
    </>
  );
}

export function RagPlot() {
  const version = useRunVersion(5);
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const cols = 26, s = 20, gap = 5, x0 = 20, y0 = 62;
    const W = x0 * 2 + cols * (s + gap);
    const H = y0 + 4 * (s + gap) + 50;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const rc = sketch(svg);
    text(svg, x0, 26, "National Level RAG Challenge · NCIIPC and Startup India", "t-sans", { "font-size": 17, "font-weight": 600, fill: INK });
    text(svg, x0, 46, "103 teams, ordered by result", "t-mono", { "font-size": 12, fill: "#868e96" });
    for (let i = 0; i < 103; i++) {
      const x = x0 + (i % cols) * (s + gap);
      const y = y0 + Math.floor(i / cols) * (s + gap);
      svg.appendChild(rc.rectangle(x, y, s, s, ro({ stroke: i < 15 ? INK : "#adb5bd", strokeWidth: 1.2, fill: i < 15 ? "#ffd43b" : undefined, fillStyle: "solid", seed: i + 1 })));
    }
    const bw = 15 * (s + gap);
    svg.appendChild(rc.ellipse(x0 + bw / 2 - 2, y0 + s / 2, bw + 28, s + 30, { stroke: RED, strokeWidth: 2.6, roughness: 1, seed: 77 }));
    text(svg, x0 + bw + 30, y0 + 52, "← we made the top 15!", "t-kalam", { "font-size": 19, "font-weight": 700, fill: RED });
  }, [version]);
  return (
    <div className="plot">
      <svg ref={ref} role="img" aria-label="103 teams in the National Level RAG Challenge. Gaurav's team placed in the top 15." />
    </div>
  );
}

export function Timeline() {
  const version = useRunVersion(6);
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const W = 900, H = 250, Y = 120;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const rc = sketch(svg);
    const X = (y: number) => 50 + ((y - 2021.5) / (2027 - 2021.5)) * (W - 100);
    svg.appendChild(rc.line(30, Y, W - 30, Y, ro({ stroke: INK, strokeWidth: 2, seed: 3 })));
    svg.appendChild(arrowHead(rc, [W - 60, Y], [W - 30, Y], ro({ stroke: INK, strokeWidth: 2, seed: 4 })));
    [2022, 2023, 2024, 2025, 2026].forEach((y, i) => {
      svg.appendChild(rc.line(X(y), Y - 6, X(y), Y + 6, ro({ stroke: INK, seed: i })));
      text(svg, X(y), Y + 28, y, "t-mono", { "text-anchor": "middle", "font-size": 12, fill: "#868e96" });
    });
    const bar = (a: number, b: number, fill: string, seed: number) =>
      svg.appendChild(rc.rectangle(X(a), Y - 46, X(b) - X(a), 26, ro({ fill, fillStyle: "solid", stroke: INK, seed })));
    bar(2021.84, 2022.37, "#e9ecef", 8);
    text(svg, X(2021.84), Y - 56, "ML intern · multilingual chatbot", "t-sans", { "font-size": 15, "font-weight": 700, fill: INK });
    bar(2022.42, 2026.95, "#a5d8ff", 9);
    text(svg, X(2023.6), Y - 28, "Senior AI Engineer · Santa Fe Research", "t-sans", { "font-size": 17, "font-weight": 700, fill: INK });
    (
      [
        ["DeepResearchAI", 2025.3, "#d0bfff"],
        ["TripPlanAI", 2025.75, "#b2f2bb"],
        ["Live RAG", 2026.5, "#ffc9c9"],
      ] as const
    ).forEach(([n, y, c], i) => {
      svg.appendChild(rc.circle(X(y), Y + 62, 16, ro({ fill: c, fillStyle: "solid", stroke: INK, seed: 20 + i })));
      text(svg, X(y), Y + (i % 2 ? 112 : 92), n, "t-sans", { "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: INK });
    });
    text(svg, 52, Y + 66, "side projects →", "t-kalam", { "font-size": 15, "font-weight": 700, fill: RED });
    text(svg, X(2024.4), 30, "top 15 / 103 · national RAG challenge", "t-kalam", { "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: RED });
  }, [version]);
  return (
    <div className="plot">
      <svg
        ref={ref}
        role="img"
        aria-label="Timeline: ML intern at Santa Fe Research from November 2021, Senior AI Engineer there since June 2022. Side projects DeepResearchAI and TripPlanAI in 2025, Live RAG in 2026."
      />
    </div>
  );
}
