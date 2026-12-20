"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

interface ModalFrameProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  tag?: string;
  wide?: boolean;
  children: React.ReactNode;
}

export function ModalFrame({
  isOpen,
  onClose,
  title,
  tag,
  wide = false,
  children,
}: ModalFrameProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`animate-modal-pop w-full ${
          wide ? "max-w-2xl" : "max-w-md"
        } max-h-[90vh] flex flex-col border border-raw-border bg-raw-bg text-raw-paper shadow-2xl`}
      >
        <div className="px-4 py-3 border-b border-raw-border bg-raw-panel flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            {tag && (
              <span className="px-1.5 py-0.5 bg-raw-paper text-raw-bg font-mono text-[10px] font-black uppercase tracking-wider shrink-0">
                {tag}
              </span>
            )}
            <h2 className="font-mono text-xs sm:text-sm font-black uppercase tracking-wider truncate">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn-tactile w-7 h-7 border border-raw-border bg-raw-bg hover:border-raw-paper flex items-center justify-center shrink-0"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
