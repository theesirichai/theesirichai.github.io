"use client";

import React from "react";
import { Github, Instagram, Youtube } from "lucide-react";
import { BrandMark } from "@/components/icons/OsIcons";
import { PROFILE } from "@/data/profile";
import type { WindowId } from "@/types/lab";

export function OverviewView({
  nowStatus,
  onOpenWindow,
}: {
  nowStatus: string;
  onOpenWindow: (id: WindowId) => void;
}) {
  return (
    <div className="p-6 space-y-5 h-full overflow-y-auto swiss-scroll">
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold tracking-[0.08em] uppercase">
          <BrandMark className="w-4 h-4" />
          <span>{PROFILE.handle}</span>
          <span className="text-[var(--muted)] font-normal">/ {PROFILE.code}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold tracking-[0.08em] uppercase border border-[var(--border)] px-2 py-0.5">
          <span className="w-1.5 h-1.5 bg-[var(--accent)] swiss-pulse" />
          {nowStatus}
        </span>
      </div>

      <div className="space-y-2.5">
        <h1 className="font-display text-3xl sm:text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
          {PROFILE.fullName}
        </h1>
        <p className="text-[14px] leading-[1.7] text-[var(--ink)] max-w-[52ch]">
          {PROFILE.tagline}
        </p>
        <p className="text-[12.5px] leading-[1.7] text-[var(--muted)] max-w-[52ch]">
          {PROFILE.intro}
        </p>
      </div>

      <div className="pt-1 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenWindow("projects")}
          className="swiss-btn px-4 py-2 bg-[var(--ink)] text-[var(--win)] font-mono text-[10.5px] font-bold uppercase tracking-[0.06em]"
        >
          Open Projects
        </button>
        <button
          type="button"
          onClick={() => onOpenWindow("now")}
          className="swiss-btn px-4 py-2 border border-[var(--border)] bg-[var(--win)] text-[var(--ink)] font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] hover:border-[var(--ink)]"
        >
          Live Index
        </button>
        <a
          href={PROFILE.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="swiss-btn p-2 border border-[var(--border-soft)] hover:border-[var(--ink)] text-[var(--ink)]"
        >
          <Instagram className="w-3.5 h-3.5" />
        </a>
        <a
          href={PROFILE.youtube}
          target="_blank"
          rel="noreferrer"
          aria-label="YouTube"
          className="swiss-btn p-2 border border-[var(--border-soft)] hover:border-[var(--ink)] text-[var(--ink)]"
        >
          <Youtube className="w-3.5 h-3.5" />
        </a>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="swiss-btn p-2 border border-[var(--border-soft)] hover:border-[var(--ink)] text-[var(--ink)]"
        >
          <Github className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
