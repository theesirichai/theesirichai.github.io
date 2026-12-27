"use client";

import React, { useState } from "react";
import { ARCHIVE_SCRAPS } from "@/data/profile";

export function ArchiveView() {
  const [activeFile, setActiveFile] = useState(ARCHIVE_SCRAPS[0].file);
  const current =
    ARCHIVE_SCRAPS.find((s) => s.file === activeFile) || ARCHIVE_SCRAPS[0];

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-[var(--border-soft)] bg-[var(--win-alt)] flex items-center gap-1.5 font-mono text-[10px] shrink-0">
        {ARCHIVE_SCRAPS.map((scrap) => {
          const active = scrap.file === current.file;
          return (
            <button
              key={scrap.file}
              type="button"
              onClick={() => setActiveFile(scrap.file)}
              className={`swiss-btn px-2 py-0.5 border font-bold ${
                active
                  ? "bg-[var(--ink)] text-[var(--win)] border-[var(--border)]"
                  : "bg-[var(--win)] text-[var(--muted)] border-[var(--border-soft)] hover:text-[var(--ink)]"
              }`}
            >
              {scrap.file}
            </button>
          );
        })}
        <span className="ml-auto text-[var(--muted)] tabular-nums">
          {current.size}
        </span>
      </div>

      <div className="p-5 font-mono text-[12px] leading-[1.75] text-[var(--ink)] whitespace-pre-line overflow-y-auto swiss-scroll flex-1">
        <div className="text-[9.5px] text-[var(--muted)] uppercase tracking-[0.08em] mb-3 border-b border-[var(--border-soft)] pb-2 flex justify-between">
          <span>FILE // {current.file}</span>
          <span>{current.date}</span>
        </div>
        {current.content}
      </div>
    </div>
  );
}
