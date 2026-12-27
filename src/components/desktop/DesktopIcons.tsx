"use client";

import React from "react";
import {
  DiscDeckIcon,
  DiskIcon,
  DocIcon,
  FolderIcon,
  MailIcon,
  ManifestoBadgeIcon,
  NoteIcon,
  TrashIcon,
} from "@/components/icons/OsIcons";
import type { WindowId, WindowState } from "@/types/lab";

const SHORTCUTS: { id: WindowId; label: string; icon: React.ReactNode }[] = [
  { id: "welcome", label: "Overview", icon: <DiskIcon /> },
  { id: "projects", label: "Projects", icon: <FolderIcon /> },
  { id: "now", label: "Now Index", icon: <FolderIcon pulse /> },
  { id: "about", label: "Profile", icon: <DocIcon /> },
  { id: "notes", label: "Field Notes", icon: <NoteIcon /> },
  { id: "contact", label: "Connect", icon: <MailIcon /> },
  { id: "music", label: "Tape Deck", icon: <DiscDeckIcon /> },
  { id: "manifesto", label: "Draft 00", icon: <ManifestoBadgeIcon /> },
  { id: "archive", label: "Archive", icon: <TrashIcon /> },
];

export function DesktopIcons({
  windows,
  activeId,
  onOpen,
}: {
  windows: Record<WindowId, WindowState>;
  activeId: WindowId;
  onOpen: (id: WindowId) => void;
}) {
  return (
    <nav
      aria-label="Desktop shortcuts"
      className="hidden md:flex flex-col items-center gap-2 fixed right-3.5 top-11 bottom-11 overflow-y-auto z-[10] py-1"
    >
      {SHORTCUTS.map((item) => {
        const w = windows[item.id];
        const isFocused = w.open && !w.minimized && activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpen(item.id)}
            className="swiss-btn group flex flex-col items-center gap-0.5 w-20 text-[var(--ink)] shrink-0"
          >
            <div className="p-0.5 scale-[0.88]">{item.icon}</div>
            <span
              className={`font-mono text-[9.5px] font-bold px-1.5 py-0.5 leading-none border-[1.5px] ${
                isFocused
                  ? "bg-[var(--ink)] text-[var(--win)] border-[var(--border)]"
                  : "bg-[var(--win)] text-[var(--ink)] border-[var(--border)] group-hover:bg-[var(--ink)] group-hover:text-[var(--win)]"
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
