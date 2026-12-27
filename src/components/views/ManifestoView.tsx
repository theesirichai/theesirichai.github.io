"use client";

import React from "react";
import { MANIFESTO_LINES, PROFILE } from "@/data/profile";

export function ManifestoView() {
  return (
    <div className="p-6 space-y-5 manifesto-surface text-[var(--ink)] h-full overflow-y-auto swiss-scroll">
      <div className="flex items-center justify-between border-b border-[var(--ink)]/25 pb-3 font-mono text-[10px] font-bold tracking-[0.1em] uppercase">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 bg-[var(--accent)] inline-block" />
          DRAFT // 00
        </span>
        <span className="text-[var(--muted)]">ETHOS & COLOPHON</span>
      </div>

      <h2 className="font-display text-2xl sm:text-[26px] font-bold leading-[1.2] tracking-[-0.02em]">
        Future made me do it.
      </h2>

      <div className="space-y-4">
        {MANIFESTO_LINES.map((line) => (
          <div
            key={line.index}
            className="grid grid-cols-[28px_1fr] gap-2 border-t border-[var(--ink)]/20 pt-3"
          >
            <span className="font-mono text-[10.5px] font-bold text-[var(--accent)] pt-1">
              {line.index}
            </span>
            <p className="text-[13.5px] leading-[1.72] text-[var(--ink)]">
              {line.text}
            </p>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-[var(--ink)]/25 font-mono text-[10px] text-[var(--muted)] flex flex-wrap justify-between gap-2">
        <span>BUILT BY {PROFILE.handle}</span>
        <span>{PROFILE.location.toUpperCase()}</span>
      </div>
    </div>
  );
}
