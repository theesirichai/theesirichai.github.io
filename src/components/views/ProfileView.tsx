"use client";

import React from "react";
import { BrandMark } from "@/components/icons/OsIcons";
import { ABOUT_SECTIONS } from "@/data/profile";

export function ProfileView({
  onOpenProjects,
  onOpenContact,
}: {
  onOpenProjects: () => void;
  onOpenContact: () => void;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[190px_1fr] md:grid-rows-[minmax(0,1fr)] flex-1 min-h-0 md:h-full">
      <aside className="p-5 border-b md:border-b-0 md:border-r border-[var(--border-soft)] flex flex-col justify-between gap-6">
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
            <BrandMark className="w-3.5 h-3.5" />
            <span>Dossier</span>
          </div>
          <h2 className="font-display text-[26px] font-bold leading-[1.05] tracking-[-0.03em]">
            Profile
          </h2>
          <p className="text-[12px] leading-[1.65] text-[var(--muted)]">
            นักพัฒนาที่มองโค้ดกับงานออกแบบเป็นเนื้อเดียวกัน ชอบความเรียบที่ผ่านการคิดมาแล้ว
          </p>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={onOpenContact}
            className="swiss-btn w-full px-3.5 py-2 bg-[var(--ink)] text-[var(--win)] font-mono text-[10.5px] font-bold uppercase tracking-[0.06em]"
          >
            Work with us
          </button>
          <button
            type="button"
            onClick={onOpenProjects}
            className="swiss-btn w-full px-3.5 py-2 border border-[var(--border-soft)] hover:border-[var(--ink)] font-mono text-[10.5px] font-bold uppercase tracking-[0.06em]"
          >
            See my work
          </button>
        </div>
      </aside>

      <div className="p-4 space-y-3 md:h-full md:overflow-y-auto swiss-scroll">
        {ABOUT_SECTIONS.map((sec) => (
          <div
            key={sec.index}
            className="border border-[var(--border-soft)] p-4 space-y-2"
          >
            <div className="font-mono text-[9.5px] font-bold tracking-[0.08em] text-[var(--muted)] uppercase">
              {sec.index} · {sec.heading}
            </div>
            <ul className="space-y-1.5 text-[12.5px] leading-[1.6]">
              {sec.items.map((item) => (
                <li key={item} className="font-medium text-[var(--ink)]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
