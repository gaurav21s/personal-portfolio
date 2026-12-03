"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { profile, socials } from "@/lib/content";
import { RED, ro, sketch } from "@/lib/sketch";
import { BrandIcon } from "./BrandIcon";

const LINKS = socials.filter((s) => s.icon === "linkedin" || s.icon === "github" || s.icon === "medium");

export default function Hero() {
  const ring = useRef<SVGSVGElement>(null);
  const under = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (ring.current) {
      const rc = sketch(ring.current);
      ring.current.appendChild(rc.ellipse(78, 78, 150, 146, ro({ stroke: "#868e96", strokeWidth: 1.6, roughness: 0.8, seed: 4 })));
    }
    if (under.current) {
      const rc = sketch(under.current);
      under.current.appendChild(rc.curve([[2, 10], [60, 5], [130, 12], [198, 6]], { stroke: RED, strokeWidth: 2.4, roughness: 0.7, seed: 2 }));
    }
  }, []);

  return (
    <section className="cell hero-cell">
      <div className="hero">
        <div className="ph">
          <Image src="/profile-2026.jpg" alt={profile.name} width={264} height={264} priority />
          <svg ref={ring} viewBox="0 0 156 156" aria-hidden="true" />
        </div>
        <div>
          <h1>
            Hi, I&apos;m{" "}
            <span className="u">
              {profile.name}
              <svg ref={under} className="under" viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true" />
            </span>
          </h1>
          <p className="role">
            <span className="role-dot" aria-hidden="true" />
            {profile.roles[0]} <span className="sep">|</span> {profile.roles[1]}
          </p>
          <p className="lede">
            I work at Santa Fe Research, building agentic RAG systems and LLM pipelines that companies run every day. This notebook is my portfolio: run it, poke
            it, read the diagrams.
          </p>
          <div className="links">
            <a className="p" href={profile.bookingUrl} target="_blank" rel="noreferrer">
              Book a call
            </a>
            {LINKS.map((s) => (
              <a key={s.icon} className="has-ico" href={s.href} target="_blank" rel="noreferrer">
                <BrandIcon name={s.icon} />
                {s.name}
              </a>
            ))}
            <a href={profile.resume} target="_blank" rel="noreferrer" download>
              Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
