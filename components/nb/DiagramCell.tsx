"use client";

// Cell 3: pick a project and draw its architecture.
import Link from "next/link";
import { rows } from "@/lib/notebook";
import DiagramBoard from "./DiagramBoard";
import { Cm, Fn, Str, useNb, useRunVersion } from "./Notebook";

export function DiagramSrc() {
  const { diagram } = useNb();
  return (
    <>
      g.<Fn>draw</Fn>(<Str>&quot;{diagram.replace(/-/g, "_")}&quot;</Str>) <Cm># how it actually works</Cm>
    </>
  );
}

export default function DiagramCell() {
  const { diagram, setDiagram, runCell } = useNb();
  const run = useRunVersion(3);
  const row = rows.find((r) => r.id === diagram)!;
  return (
    <>
      <div className="pick" role="group" aria-label="Choose a project">
        {rows.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={r.id === diagram}
            onClick={() => {
              setDiagram(r.id);
              runCell(3);
            }}
          >
            {r.short}
          </button>
        ))}
      </div>
      <DiagramBoard id={diagram} version={run} title={row.name} />
      <p className="more">
        <Link href={`/projects/${diagram}`}>Read the full write-up of {row.name} →</Link>
      </p>
    </>
  );
}
