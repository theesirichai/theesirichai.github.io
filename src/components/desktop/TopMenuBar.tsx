"use client";

import React from "react";
import { RotateCcw } from "lucide-react";
import { BrandMark } from "@/components/icons/OsIcons";

export function TopMenuBar({
  clock,
  onOpenHome,
  onResetDesk,
}: {
  clock: string;
  onOpenHome: () => void;
  onResetDesk: () => void;
}) {
  return (
    <header className="sticky md:fixed top-0 left-0 right-0 h-9 bg-[var(--win)] border-b-[1.75px] border-[var(--border)] px-3 flex items-center justify-between gap-2 z-[900] font-mono text-[11px]">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenHome}
          className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.06em] text-[var(--ink)]"
        >
          <BrandMark className="w-4 h-4" />
          <span>THEE LABS</span>
        </button>

        <span className="hidden sm:inline-block h-4 w-[1.5px] bg-[var(--border-soft)]" />

        <span className="hidden sm:inline font-mono text-[10px] text-[var(--muted)] uppercase tracking-[0.06em]">
          KHON KAEN, TH
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onResetDesk}
          className="hidden md:inline-flex swiss-btn items-center gap-1 px-2 py-0.5 border-[1.5px] border-[var(--border)] bg-[var(--win)] text-[10px] font-bold uppercase"
        >
          <RotateCcw className="w-2.5 h-2.5" />
          Reset
        </button>
        <span className="text-[10.5px] font-bold tabular-nums text-[var(--ink)]">
          {clock}
        </span>
      </div>
    </header>
  );
}
