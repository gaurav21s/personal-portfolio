"use client";

import { useState } from "react";
import { skills } from "@/lib/content";

const RADII = [110, 185, 260]; // px at full size; scaled down on phones by the container
const SPEEDS = [38, 60, 90]; // seconds per turn

export default function SkillsOrbit() {
  const [hover, setHover] = useState<{ ring: number; logo?: string } | null>(null);

  return (
    <div className="orbit-wrap">
      <div className="orbit-stage">
        {skills.rings.map((ring, ri) => {
          const r = RADII[ri];
          const dim = hover && hover.ring !== ri;
          return (
            <div
              key={ring.name}
              className={`orbit-ring${dim ? " is-dim" : ""}${hover?.ring === ri ? " is-on" : ""}`}
              style={{
                width: `${((r * 2) / 600) * 100}%`,
                height: `${((r * 2) / 600) * 100}%`,
                ["--dur" as string]: `${SPEEDS[ri]}s`,
                ["--dir" as string]: ri % 2 ? "reverse" : "normal",
              }}
              onMouseEnter={() => setHover({ ring: ri })}
              onMouseLeave={() => setHover(null)}
            >
              <div className="orbit-spin">
                {ring.logos.map((s, i) => {
                  const a = (i / ring.logos.length) * Math.PI * 2;
                  return (
                    <span
                      key={s}
                      className="orbit-logo"
                      style={{ left: `${(50 + 50 * Math.cos(a)).toFixed(3)}%`, top: `${(50 + 50 * Math.sin(a)).toFixed(3)}%` }}
                      onMouseEnter={() => setHover({ ring: ri, logo: s })}
                      onMouseLeave={() => setHover(null)}
                      tabIndex={0}
                      onFocus={() => setHover({ ring: ri, logo: s })}
                      onBlur={() => setHover(null)}
                      aria-label={skills.names[s] ?? s}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`https://cdn.simpleicons.org/${s}`} alt="" width={22} height={22} loading="lazy" />
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
        <div className="orbit-core" aria-live="polite">
          <span className="orbit-core-k">{hover ? skills.rings[hover.ring].name : "My stack"}</span>
          <span className="orbit-core-v">{hover?.logo ? skills.names[hover.logo] : hover ? `${skills.rings[hover.ring].logos.length} tools` : "Hover a ring"}</span>
        </div>
      </div>
      <ul className="orbit-legend">
        {skills.rings.map((r, i) => (
          <li key={r.name} className={hover?.ring === i ? "is-on" : ""} onMouseEnter={() => setHover({ ring: i })} onMouseLeave={() => setHover(null)}>
            <span className="orbit-legend-dot" style={{ opacity: 1 - i * 0.25 }} />
            {r.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
