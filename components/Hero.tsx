"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Icon } from "./Icons";
import { profile, socials } from "@/lib/content";

const NeuralField = dynamic(() => import("./NeuralField"), { ssr: false });

const GREETING = "Hi, the name's Gaurav";
const NAV = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#writing", label: "Writing" },
];

const RINGS = [180, 320, 460, 600, 740, 880];

export default function Hero() {
  const [typed, setTyped] = useState("");
  const ringsRef = useRef<HTMLDivElement>(null);

  // Typewriter. The h1 also carries the full sentence as sr-only text, so search
  // engines and screen readers get the whole name without waiting for the animation.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(GREETING);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTyped(GREETING.slice(0, i));
      if (i >= GREETING.length) window.clearInterval(id);
    }, 70);
    return () => window.clearInterval(id);
  }, []);

  // Rings drift toward the pointer, each at its own depth.
  useEffect(() => {
    const el = ringsRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let tx = 0, ty = 0, x = 0, y = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(step);
    };
    const step = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--px", x.toFixed(4));
      el.style.setProperty("--py", y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(step) : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#fbfbfc]">
      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8 sm:px-10">
        <ul className="flex items-center gap-3.5 sm:gap-5">
          {socials.map((s) => {
            const I = Icon[s.icon];
            return (
              <li key={s.name} className={s.icon === "coffee" ? "hidden sm:list-item" : undefined}>
                <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} className="text-gray-400 transition-colors hover:text-gray-800">
                  <I className="h-[18px] w-[18px]" />
                </a>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-3 sm:gap-6">
          <a
            href={profile.resume}
            download
            className="flex items-center gap-1.5 rounded-full border border-gray-300 bg-white/70 px-3 py-1.5 text-xs tracking-[0.1em] sm:gap-2 sm:px-3.5 sm:text-sm sm:tracking-[0.14em] text-gray-800 uppercase backdrop-blur transition-colors hover:border-gray-800 hover:text-gray-950"
          >
            <Icon.download className="h-4 w-4" />
            Resume
          </a>
          <a href="#contact" aria-label="Get in touch" className="flex items-center gap-2 text-sm tracking-[0.14em] text-gray-700 uppercase transition-colors hover:text-gray-950">
            <Icon.mail className="h-4 w-4" />
            <span className="hidden sm:inline">Get in touch</span>
          </a>
        </div>
      </header>

      <div ref={ringsRef} className="rings pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {RINGS.map((d, i) => (
          <span
            key={d}
            className="orbit"
            style={{ width: d, height: d, ["--depth" as string]: (i + 1) * 4 }}
          />
        ))}
      </div>

      <NeuralField className="neural absolute inset-0 -z-10" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_42%_26%_at_50%_58%,rgb(251_251_252/0.92),rgb(251_251_252/0))]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-16 text-center">
        <div className="photo-ring mb-9">
          <Image
            src="/profile-2026.jpg"
            alt="Gaurav Shrivastav"
            width={136}
            height={136}
            priority
            className="h-[120px] w-[120px] rounded-full object-cover sm:h-[136px] sm:w-[136px]"
          />
        </div>

        <p className="role-pill mb-7 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-gray-200 bg-white/85 px-5 py-2.5 text-[11px] leading-5 uppercase shadow-[0_8px_30px_-12px_rgb(17_24_39/0.25)] backdrop-blur sm:px-6 sm:text-[13px]">
          <span className="role-dot" aria-hidden="true" />
          <span className="font-medium tracking-[0.28em] text-gray-900 sm:tracking-[0.34em]">{profile.roles[0]}</span>
          <span className="hidden h-3.5 w-px bg-gray-300 sm:inline-block" aria-hidden="true" />
          <span className="font-medium tracking-[0.28em] text-blue-700 sm:tracking-[0.34em]">{profile.roles[1]}</span>
        </p>

        <h1 className="text-[2.35rem] leading-[1.08] font-light tracking-tight text-gray-950 sm:text-6xl md:text-7xl">
          <span className="sr-only">{GREETING}. Gaurav Shrivastav, Senior AI Engineer.</span>
          <span aria-hidden="true" className="inline-grid">
            <span className="invisible col-start-1 row-start-1">{GREETING}</span>
            <span className="col-start-1 row-start-1 text-left">
              {typed}
              <span className="caret" />
            </span>
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed font-light text-gray-500 sm:text-lg">
          I build agentic RAG systems and LLM pipelines that companies run every day, and I write about what I learn along the way.
        </p>

        <nav aria-label="Sections" className="mt-12">
          <ul className="flex flex-wrap justify-center gap-x-10 gap-y-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="navlink text-sm tracking-[0.12em] text-gray-500 uppercase transition-colors hover:text-gray-950">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#about"
          aria-label="Scroll to About"
          className="mt-14 flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 bg-white/70 text-gray-600 backdrop-blur transition hover:border-gray-500 hover:text-gray-900"
        >
          <Icon.chevronDown className="bob h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
