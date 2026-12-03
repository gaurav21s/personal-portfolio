"use client";

// Cell 1: the tagline as tokens. Each token draws attention arcs to the projects it relates to.
import { useCallback, useEffect, useRef, useState } from "react";
import { ALTS, ATT, CHIPS, LINES, WARM } from "@/lib/notebook";
import { RED, sketch } from "@/lib/sketch";
import { Fn, Num, useNb, useRunVersion } from "./Notebook";

export function TaglineSrc() {
  const { temperature } = useNb();
  return (
    <>
      g.<Fn>tagline</Fn>(temperature=<Num>{temperature.toFixed(1)}</Num>)
    </>
  );
}

type Tip = { x: number; y: number; w: string; p: number };

export default function Tagline() {
  const { temperature, setTemperature, warmTag, setWarmTag } = useNb();
  const run = useRunVersion(1);
  const line = warmTag ? WARM : LINES.find((l) => temperature <= l.max)!.toks;
  const lineKey = line.map((t) => t[0]).join(" ");

  const box = useRef<HTMLDivElement>(null);
  const arcs = useRef<SVGSVGElement>(null);
  const toks = useRef<(HTMLSpanElement | null)[]>([]);
  const chips = useRef<Record<string, HTMLDivElement | null>>({});
  const focusRef = useRef<number | null>(null);
  const hovering = useRef(false);
  const [focus, setFocus] = useState<number | null>(null);
  const [weights, setWeights] = useState<Record<string, number>>({});
  const [tip, setTip] = useState<Tip | null>(null);

  const content = line.map((t, i) => (ATT[t[0]] ? i : -1)).filter((i) => i >= 0);

  const draw = useCallback(
    (i: number) => {
      const tok = toks.current[i];
      const b = box.current;
      const svg = arcs.current;
      if (!tok || !b || !svg) return;
      const [w, p] = line[i];
      const a = ATT[w] || {};
      const R = b.getBoundingClientRect();
      const tr = tok.getBoundingClientRect();
      const sx = tr.left + tr.width / 2 - R.left;
      const sy = tr.bottom - R.top;
      svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`);
      const rc = sketch(svg);
      Object.entries(a)
        .sort((x, y) => x[1] - y[1])
        .forEach(([id, v], k) => {
          const n = chips.current[id];
          if (!n) return;
          const nr = n.getBoundingClientRect();
          const ex = nr.left + nr.width / 2 - R.left;
          const ey = nr.top - R.top - 2;
          const my = (sy + ey) / 2;
          const g = rc.curve(
            [
              [sx, sy + 2],
              [sx + (ex - sx) * 0.15, my],
              [ex - (ex - sx) * 0.15, my + 8],
              [ex, ey],
            ],
            { stroke: RED, strokeWidth: 0.8 + v * 3.2, roughness: 0.35, bowing: 1.2, seed: k + 3 }
          );
          g.style.opacity = (0.25 + v * 0.75).toFixed(2);
          svg.appendChild(g);
          svg.appendChild(rc.linearPath([[ex - 6, ey - 8], [ex, ey], [ex + 6, ey - 8]], { stroke: RED, strokeWidth: 1.6, roughness: 0.6, seed: k }));
        });
      focusRef.current = i;
      setFocus(i);
      setWeights(a);
      setTip({ x: sx, y: tr.top - R.top, w, p });
    },
    [line]
  );

  // New line or a re-run: tokens animate in, then the first content token takes focus.
  useEffect(() => {
    arcs.current?.replaceChildren();
    setFocus(null);
    setWeights({});
    setTip(null);
    const first = line.findIndex((t) => ATT[t[0]]);
    const t = setTimeout(() => draw(first), line.length * 40 + 220);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lineKey, run]);

  // Walk through the content tokens on a timer unless the visitor is hovering one.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let walk = 0;
    const t = setInterval(() => {
      if (hovering.current || document.hidden || !content.length) return;
      walk = (walk + 1) % content.length;
      draw(content[walk]);
    }, 2400);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lineKey, draw]);

  useEffect(() => {
    const redraw = () => focusRef.current !== null && draw(focusRef.current);
    window.addEventListener("resize", redraw);
    document.fonts?.ready.then(redraw);
    return () => window.removeEventListener("resize", redraw);
  }, [draw]);

  return (
    <div className="att" ref={box}>
      <label className="temp">
        temperature
        <input
          type="range"
          min="0"
          max="1.3"
          step="0.1"
          value={temperature}
          onChange={(e) => {
            setWarmTag(false);
            setTemperature(+e.target.value);
          }}
        />
      </label>
      <div className="sent" key={`${lineKey}-${run}`}>
        {line.map(([w, p], i) => (
          <span
            key={i}
            ref={(el) => {
              toks.current[i] = el;
            }}
            className={`tok${focus === i ? " on" : ""}`}
            style={{ "--p": `${p * 100}%`, animationDelay: `${i * 40}ms` } as React.CSSProperties}
            onMouseEnter={() => {
              hovering.current = true;
              if (ATT[w]) draw(i);
            }}
            onMouseLeave={() => (hovering.current = false)}
          >
            {w}
            <span className="pb" aria-hidden="true" />
          </span>
        ))}
      </div>
      <div className="chips">
        {CHIPS.map(([id, t, s]) => {
          const v = weights[id];
          return (
            <div
              key={id}
              className={`chip${v !== undefined && v >= 0.5 ? " hot" : ""}`}
              ref={(el) => {
                chips.current[id] = el;
              }}
            >
              <b>{t}</b>
              <small>{s}</small>
              <div className="w">{v !== undefined ? `attn ${v.toFixed(2)}` : ""}</div>
            </div>
          );
        })}
      </div>
      <svg className="arcs" ref={arcs} aria-hidden="true" />
      {tip && (
        <div className="tip" style={{ left: tip.x, top: tip.y }} aria-hidden="true">
          <div className="me">
            <span>{tip.w}</span>
            <span>p={tip.p.toFixed(2)}</span>
          </div>
          {(ALTS[tip.w] || []).map(([x, q]) => (
            <div key={x}>
              <span>{x}</span>
              <span>{q.toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
