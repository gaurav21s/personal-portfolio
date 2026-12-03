"use client";

// The notebook shell: shared run state, the sticky header bar and the cell frame.
// Running a cell bumps its version; each output redraws when its version changes.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { FILE_NAME } from "@/lib/notebook";
import { sleep } from "@/lib/sketch";
import { BrandIcon } from "./BrandIcon";
import { socials } from "@/lib/content";

export const CELL_COUNT = 8;

type Kernel = "sleepy" | "warm";

type Nb = {
  counts: number[];
  runs: number[];
  running: number | null;
  kernel: Kernel;
  setKernel: (k: Kernel) => void;
  warmTag: boolean;
  setWarmTag: (w: boolean) => void;
  temperature: number;
  setTemperature: (t: number) => void;
  diagram: string;
  setDiagram: (id: string) => void;
  menuOpen: boolean;
  setMenuOpen: (o: boolean) => void;
  runCell: (c: number, quick?: boolean) => Promise<void>;
  runAll: () => Promise<void>;
};

const Ctx = createContext<Nb | null>(null);

export function useNb() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useNb outside NotebookProvider");
  return v;
}

export function NotebookProvider({ children }: { children: React.ReactNode }) {
  // Prompts start at In [1] .. In [8], as if the notebook was saved after one clean run.
  const [counts, setCounts] = useState(() => Array.from({ length: CELL_COUNT + 1 }, (_, i) => i));
  const [runs, setRuns] = useState(() => Array(CELL_COUNT + 1).fill(0));
  const [running, setRunning] = useState<number | null>(null);
  const [kernel, setKernel] = useState<Kernel>("sleepy");
  const [warmTag, setWarmTag] = useState(false);
  const [temperature, setTemperature] = useState(0.7);
  const [diagram, setDiagram] = useState("enterprise-rag");
  const [menuOpen, setMenuOpen] = useState(false);
  const counter = useRef(CELL_COUNT);
  const token = useRef(0);

  const runCell = useCallback(async (c: number, quick = false) => {
    setRunning(c);
    await sleep(quick ? 140 : 360);
    const n = ++counter.current;
    setCounts((p) => p.map((v, i) => (i === c ? n : v)));
    setRuns((p) => p.map((v, i) => (i === c ? v + 1 : v)));
    setRunning(null);
  }, []);

  const runAll = useCallback(async () => {
    const me = ++token.current;
    for (let c = 1; c <= CELL_COUNT; c++) {
      if (me !== token.current) return;
      await runCell(c, true);
    }
  }, [runCell]);

  const value = useMemo(
    () => ({ counts, runs, running, kernel, setKernel, warmTag, setWarmTag, temperature, setTemperature, diagram, setDiagram, menuOpen, setMenuOpen, runCell, runAll }),
    [counts, runs, running, kernel, warmTag, temperature, diagram, menuOpen, runCell, runAll]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

const PROFILES = socials.filter((s) => s.icon === "linkedin" || s.icon === "github" || s.icon === "medium");

export function Bar() {
  const { runAll, running, kernel, setMenuOpen } = useNb();
  const state = running !== null ? "busy" : kernel;
  return (
    <header className="bar">
      <div className="bar-in">
        <span className="file">
          <i aria-hidden="true" />
          {FILE_NAME} <small>· saved just now</small>
        </span>
        <div className="tools">
          <nav className="soc" aria-label="Profiles">
            {PROFILES.map((s) => (
              <a key={s.icon} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} data-k={s.icon}>
                <BrandIcon name={s.icon} />
              </a>
            ))}
          </nav>
          <button className="btn p" type="button" onClick={runAll}>
            ▶▶ Run all
          </button>
          <button
            className={`kernel ${state}`}
            type="button"
            aria-label="Kernel status, open the chai menu"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(true);
            }}
          >
            <b />
            <span>Python 3 (chai) · {state}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

// One code cell: prompt, source with a run button, then the output.
export function Cell({ n, src, children, note }: { n: number; src: React.ReactNode; children: React.ReactNode; note?: React.ReactNode }) {
  const { counts, runs, running, runCell } = useNb();
  const out = useRef<HTMLDivElement>(null);
  const isRunning = running === n;

  useEffect(() => {
    const o = out.current;
    if (!runs[n] || !o) return;
    o.classList.remove("flash");
    void o.offsetWidth;
    o.classList.add("flash");
  }, [runs, n]);

  return (
    <section className={`cell${isRunning ? " running" : ""}`} aria-label={`Cell ${n}`}>
      <span className="pr">{isRunning ? "In [*]:" : `In [${counts[n]}]:`}</span>
      <div className="src">
        <code>{src}</code>
        <button className="run" type="button" aria-label="Run cell" onClick={() => runCell(n)}>
          ▶
        </button>
      </div>
      <span className="pr o">Out[{counts[n]}]:</span>
      <div className="out" ref={out}>
        {children}
        {note}
      </div>
    </section>
  );
}

// Syntax-colored bits for cell sources.
export const Fn = ({ children }: { children: React.ReactNode }) => <span className="fn">{children}</span>;
export const Str = ({ children }: { children: React.ReactNode }) => <span className="st">{children}</span>;
export const Num = ({ children }: { children: React.ReactNode }) => <span className="nu">{children}</span>;
export const Cm = ({ children }: { children: React.ReactNode }) => <span className="cm">{children}</span>;

export function useRunVersion(n: number) {
  return useNb().runs[n];
}
