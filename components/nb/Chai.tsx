"use client";

// The chai cup in the corner. Pour a virtual chai (wakes the kernel and re-runs every cell),
// buy a real coffee, or share the page. The pour count lives in this browser only.
import { useCallback, useEffect, useRef, useState } from "react";
import { profile, socials } from "@/lib/content";
import { INK, NS, sketch, sleep } from "@/lib/sketch";
import { useNb } from "./Notebook";

const COFFEE = socials.find((s) => s.icon === "coffee")!.href;
const SITE = profile.site;
const SHARE_TEXT = "An AI engineer's portfolio that is a live notebook (and runs on chai)";
const CUP = "M22 38 L28 82 Q30 88 36 88 L62 88 Q68 88 70 82 L76 38 Z";

type Msg = { title: string; small: string } | null;

export default function Chai() {
  const { menuOpen, setMenuOpen, setKernel, setWarmTag, runAll } = useNb();
  const cupSvg = useRef<SVGSVGElement>(null);
  const cupBtn = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const pourBtn = useRef<HTMLButtonElement>(null);
  const sleepT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const quietT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [count, setCount] = useState(0);
  const [warm, setWarm] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; delay: number }[]>([]);

  const show = useCallback((title: string, small: string, ms?: number) => {
    setMsg({ title, small });
    setQuiet(false);
    clearTimeout(quietT.current);
    const t = ms ?? (window.matchMedia("(max-width: 760px)").matches ? 6000 : 12000);
    if (t) quietT.current = setTimeout(() => setQuiet(true), t);
  }, []);

  const sleepy = useCallback(
    (n: number) => {
      setWarm(false);
      setKernel("sleepy");
      if (n) show("kernel's dozing off again…", "one more cup?");
      else show("psst… my kernel runs on chai.", "pour it a cup, or buy me a real one?");
    },
    [setKernel, show]
  );

  useEffect(() => {
    let n = 0;
    try {
      n = Number(localStorage.getItem("chai")) || 0;
    } catch {}
    setCount(n);
    sleepy(n);
  }, [sleepy]);

  // The cup: a rough outline with chai that rises when warm.
  useEffect(() => {
    const svg = cupSvg.current;
    if (!svg) return;
    const rc = sketch(svg);
    const o = (seed: number, extra = {}) => ({ stroke: INK, strokeWidth: 2.4, roughness: 0.5, seed, ...extra });
    const clip = document.createElementNS(NS, "clipPath");
    clip.id = "cupclip";
    const cp = document.createElementNS(NS, "path");
    cp.setAttribute("d", CUP);
    clip.appendChild(cp);
    svg.appendChild(clip);
    const lg = document.createElementNS(NS, "g");
    lg.setAttribute("clip-path", "url(#cupclip)");
    const lr = document.createElementNS(NS, "rect");
    Object.entries({ x: 18, y: 38, width: 64, height: 54, fill: "#c08a4b", class: "liquid" }).forEach(([k, v]) => lr.setAttribute(k, String(v)));
    lg.appendChild(lr);
    svg.appendChild(lg);
    svg.appendChild(rc.path(CUP, o(5)));
    svg.appendChild(rc.path("M75 48 Q92 48 90 60 Q88 72 72 70", o(6)));
    svg.appendChild(rc.ellipse(49, 92, 76, 10, o(7, { strokeWidth: 2, fill: "#fff", fillStyle: "solid" })));
    const st = document.createElementNS(NS, "g");
    st.setAttribute("class", "steam");
    ["M38 30 q-5 -8 0 -14 q5 -6 0 -12", "M50 28 q-5 -8 0 -14 q5 -6 0 -12", "M62 30 q-5 -8 0 -14 q5 -6 0 -12"].forEach((d) => {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", d);
      st.appendChild(p);
    });
    svg.appendChild(st);
  }, []);

  // Menu: focus the first option, close on Escape or an outside click.
  useEffect(() => {
    if (!menuOpen) return;
    setShareOpen(false);
    setCopied(false);
    setQuiet(true);
    pourBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        cupBtn.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (menu.current && !menu.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [menuOpen, setMenuOpen]);

  useEffect(() => () => (clearTimeout(sleepT.current), clearTimeout(quietT.current)), []);

  const burst = () => {
    const r = cupBtn.current?.getBoundingClientRect();
    if (!r) return;
    const base = Date.now();
    const hs = [0, 1, 2].map((i) => ({ id: base + i, x: r.left + r.width / 2 + (i - 1) * 18, y: r.top + 6, delay: i * 160 }));
    setHearts((h) => [...h, ...hs]);
    setTimeout(() => setHearts((h) => h.filter((x) => !hs.includes(x))), 2200);
  };

  const pour = async () => {
    setMenuOpen(false);
    clearTimeout(sleepT.current);
    const n = count + 1;
    setCount(n);
    try {
      localStorage.setItem("chai", String(n));
    } catch {}
    setWarm(true);
    show("pouring…", "☕");
    await sleep(900);
    setKernel("warm");
    burst();
    show("ahh, thank you! ♥", `${n === 1 ? "that's your first cup for me" : `that's cup #${n} from you`}. re-running…`);
    setWarmTag(true);
    await runAll();
    show("all cells ran fresh.", "see cell [1], it noticed the chai");
    sleepT.current = setTimeout(() => sleepy(n), 45000);
  };

  const share = async () => {
    const data = { title: `${profile.name} · ${profile.title}`, text: SHARE_TEXT, url: SITE };
    if (navigator.share) {
      try {
        await navigator.share(data);
        setMenuOpen(false);
        return;
      } catch {}
    }
    setShareOpen((o) => !o);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE);
      setCopied(true);
    } catch {
      window.prompt("Copy this link", SITE);
    }
  };

  const enc = encodeURIComponent;
  return (
    <>
      <aside className={`chai${warm ? " warm" : " sleepy"}${quiet ? " quiet" : ""}`} aria-live="polite">
        {msg && (
          <div className="msg">
            {msg.title}
            <small>{msg.small}</small>
          </div>
        )}
        <button
          ref={cupBtn}
          className="cup"
          type="button"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          aria-label="Chai options: pour a chai, buy me a coffee, or share"
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen(!menuOpen);
          }}
        >
          <span className="zz" aria-hidden="true">
            z z
          </span>
          <svg ref={cupSvg} viewBox="0 0 100 100" aria-hidden="true" />
        </button>
      </aside>

      {menuOpen && (
        <div className="menu" ref={menu} role="dialog" aria-label="Chai options">
          <button className="close" type="button" aria-label="Close" onClick={() => setMenuOpen(false)}>
            ×
          </button>
          <h4>Thanks for stopping by ☕</h4>
          <button ref={pourBtn} className="opt" type="button" onClick={pour}>
            <span className="ic" style={{ background: "#fff3bf" }} aria-hidden="true">
              🫖
            </span>
            <span>
              <b>Pour a virtual chai</b>
              <small>Wakes the kernel and re-runs every cell</small>
            </span>
          </button>
          <a
            className="opt"
            href={COFFEE}
            target="_blank"
            rel="noreferrer"
            onClick={() => {
              setMenuOpen(false);
              show("you're the best ♥", "a real coffee! it's going into the next post");
              burst();
            }}
          >
            <span className="ic" style={{ background: "#ffe8cc" }} aria-hidden="true">
              ☕
            </span>
            <span>
              <b>Buy me a real coffee</b>
              <small>Opens my Buy Me a Coffee page</small>
            </span>
          </a>
          <button className="opt" type="button" aria-expanded={shareOpen} onClick={share}>
            <span className="ic" style={{ background: "#d0ebff" }} aria-hidden="true">
              ↗
            </span>
            <span>
              <b>Share this notebook</b>
              <small>Send it to someone who&apos;d enjoy it</small>
            </span>
          </button>
          {shareOpen && (
            <div className="share">
              <a href={`https://x.com/intent/post?text=${enc(SHARE_TEXT)}&url=${enc(SITE)}`} target="_blank" rel="noreferrer">
                X
              </a>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(SITE)}`} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <button type="button" onClick={copy}>
                {copied ? "Copied ✓" : "Copy link"}
              </button>
            </div>
          )}
        </div>
      )}

      {hearts.map((h) => (
        <span key={h.id} className="heart" style={{ left: h.x, top: h.y, animationDelay: `${h.delay}ms` }} aria-hidden="true">
          ♥
        </span>
      ))}
    </>
  );
}
