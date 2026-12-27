"use client";

import React from "react";
import type { NavItem, WindowId, WindowState } from "@/types/lab";

export function Taskbar({
  items,
  windows,
  activeId,
  isAdmin,
  onToggleWindow,
  onOpenAdmin,
}: {
  items: NavItem[];
  windows: Record<WindowId, WindowState>;
  activeId: WindowId;
  isAdmin: boolean;
  onToggleWindow: (id: WindowId) => void;
  onOpenAdmin: () => void;
}) {
  return (
    <footer className="hidden md:flex fixed bottom-0 left-0 right-0 h-9 bg-[var(--win)] border-t-[1.75px] border-[var(--border)] px-3 items-center justify-between z-[900] font-mono text-[10px]">
      <div className="flex items-center gap-1.5 overflow-x-auto">
        <span className="text-[var(--muted)] uppercase tracking-[0.06em] pr-1 font-bold">
          Windows:
        </span>
        {items.length === 0 ? (
          <span className="text-[var(--muted)]">
            All closed — click an icon on the right to open
          </span>
        ) : (
          items.map((item) => {
            const win = windows[item.id];
            const isFocused = !win.minimized && activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleWindow(item.id)}
                className={`swiss-btn px-2.5 py-0.5 border-[1.5px] border-[var(--border)] font-bold uppercase tracking-[0.04em] ${
                  isFocused
                    ? "bg-[var(--ink)] text-[var(--win)]"
                    : win.minimized
                    ? "bg-[var(--win-alt)] text-[var(--muted)] border-dashed"
                    : "bg-[var(--win)] text-[var(--ink)]"
                }`}
              >
                {item.code} {item.label}
              </button>
            );
          })
        )}
      </div>

      <div className="flex items-center gap-3 text-[var(--muted)] tabular-nums shrink-0 pl-3">
        <span>DRAG · RESIZE · ESC</span>
        <button
          type="button"
          onClick={onOpenAdmin}
          className="swiss-btn px-1.5 py-0.5 border border-[var(--border-soft)] hover:border-[var(--ink)] font-bold uppercase text-[9.5px] text-[var(--ink)]"
        >
          {isAdmin ? "ADMIN ON" : "ADMIN"}
        </button>
      </div>
    </footer>
  );
}
