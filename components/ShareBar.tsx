"use client";

import { useState } from "react";
import { Icon } from "./Icons";

export default function ShareBar({ url, text }: { url: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const linkedin = `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`;
  const x = `https://x.com/intent/post?text=${enc(text)}&url=${enc(url)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  const btn = "inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 transition-colors hover:border-gray-400 hover:text-gray-950";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs tracking-[0.16em] text-gray-400 uppercase">Share</span>
      <a href={linkedin} target="_blank" rel="noreferrer" className={btn}>
        <Icon.linkedin className="h-3.5 w-3.5" /> LinkedIn
      </a>
      <a href={x} target="_blank" rel="noreferrer" className={btn}>
        <Icon.x className="h-3.5 w-3.5" /> X
      </a>
      <button type="button" onClick={copy} className={btn} aria-live="polite">
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
