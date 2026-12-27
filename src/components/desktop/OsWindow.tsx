"use client";

import React, { useRef } from "react";
import { Minus, X } from "lucide-react";

interface OsWindowProps {
  code: string;
  title: string;
  zIndex: number;
  isActive: boolean;
  x: number;
  y: number;
  width: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  maxHeight?: number;
  onFocus: () => void;
  onMinimize: () => void;
  onClose: () => void;
  onMove: (x: number, y: number) => void;
  onResize?: (width: number, height: number) => void;
  children: React.ReactNode;
}

export function OsWindow({
  code,
  title,
  zIndex,
  isActive,
  x,
  y,
  width,
  height,
  minWidth = 320,
  minHeight = 180,
  maxHeight,
  onFocus,
  onMinimize,
  onClose,
  onMove,
  onResize,
  children,
}: OsWindowProps) {
  const dragState = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const resizeState = useRef<{
    startX: number;
    startY: number;
    originW: number;
    originH: number;
  } | null>(null);

  const windowRef = useRef<HTMLElement>(null);

  const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    onFocus();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: x,
      originY: y,
    };
  };

  const handleDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    const maxX = Math.max(0, window.innerWidth - 160);
    const maxY = Math.max(36, window.innerHeight - 76);
    onMove(
      Math.min(maxX, Math.max(0, dragState.current.originX + dx)),
      Math.min(maxY, Math.max(36, dragState.current.originY + dy))
    );
  };

  const handleDragEnd = () => {
    dragState.current = null;
  };

  const handleResizeStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!onResize) return;
    e.stopPropagation();
    onFocus();
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = windowRef.current?.getBoundingClientRect();
    resizeState.current = {
      startX: e.clientX,
      startY: e.clientY,
      originW: width,
      originH: height ?? rect?.height ?? 320,
    };
  };

  const handleResizeMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!resizeState.current || !onResize) return;
    const dw = e.clientX - resizeState.current.startX;
    const dh = e.clientY - resizeState.current.startY;
    const nextW = Math.min(window.innerWidth - 40, Math.max(minWidth, resizeState.current.originW + dw));
    const nextH = Math.min(window.innerHeight - 88, Math.max(minHeight, resizeState.current.originH + dh));
    onResize(nextW, nextH);
  };

  const handleResizeEnd = () => {
    resizeState.current = null;
  };

  return (
    <section
      ref={windowRef}
      onMouseDown={onFocus}
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: height ? `${height}px` : undefined,
        zIndex,
        maxHeight: !height && maxHeight ? `${maxHeight}px` : undefined,
      }}
      className={`hidden md:flex flex-col absolute bg-[var(--win)] border-[1.75px] border-[var(--border)] select-none ${
        isActive ? "swiss-window-active" : "swiss-window opacity-[0.97]"
      }`}
      aria-label={title}
    >
      {/* Classic Striped Drag Title Bar with Minimize & Close */}
      <div
        onPointerDown={handleDragStart}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragEnd}
        onPointerCancel={handleDragEnd}
        className="h-8 px-1.5 border-b-[1.75px] border-[var(--border)] bg-[var(--win)] flex items-center gap-1.5 cursor-grab active:cursor-grabbing shrink-0"
      >
        <div
          className={`flex-1 h-4 ${isActive ? "os-stripes" : "opacity-25 os-stripes"}`}
        />
        <span className="font-mono text-[10.5px] font-bold tracking-[0.06em] text-[var(--ink)] px-2 bg-[var(--win)] whitespace-nowrap uppercase">
          {code} · {title}
        </span>
        <div
          className={`flex-1 h-4 ${isActive ? "os-stripes" : "opacity-25 os-stripes"}`}
        />

        <button
          type="button"
          onClick={onMinimize}
          title={`Minimize ${title}`}
          aria-label={`Minimize ${title}`}
          className="swiss-btn w-4 h-4 border-[1.5px] border-[var(--border)] bg-[var(--win)] hover:bg-[var(--ink)] hover:text-[var(--win)] flex items-center justify-center shrink-0"
        >
          <Minus className="w-2.5 h-2.5 stroke-[2.5]" />
        </button>

        <button
          type="button"
          onClick={onClose}
          title={`Close ${title}`}
          aria-label={`Close ${title}`}
          className="swiss-btn w-4 h-4 border-[1.5px] border-[var(--border)] bg-[var(--win)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-white flex items-center justify-center shrink-0"
        >
          <X className="w-3 h-3 stroke-[2.5]" />
        </button>
      </div>

      {/* Scrollable Interior */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden select-text">
        {children}
      </div>

      {/* Bottom-Right Resize Corner Grip */}
      {onResize && (
        <div
          onPointerDown={handleResizeStart}
          onPointerMove={handleResizeMove}
          onPointerUp={handleResizeEnd}
          onPointerCancel={handleResizeEnd}
          title="Drag to resize window"
          className="absolute right-0 bottom-0 w-4 h-4 cursor-nwse-resize flex items-end justify-end p-[2px] opacity-60 hover:opacity-100"
        >
          <svg viewBox="0 0 12 12" className="w-3 h-3 stroke-[var(--ink)]" strokeWidth="1.5">
            <line x1="11" y1="3" x2="3" y2="11" />
            <line x1="11" y1="7" x2="7" y2="11" />
          </svg>
        </div>
      )}
    </section>
  );
}

/* Mobile stacked card */
export function MobileWindowCard({
  code,
  title,
  children,
}: {
  code: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="md:hidden bg-[var(--win)] border-[1.75px] border-[var(--border)] swiss-window overflow-hidden">
      <div className="h-7 px-2 border-b-[1.75px] border-[var(--border)] bg-[var(--win)] flex items-center gap-2">
        <div className="flex-1 h-3.5 os-stripes" />
        <span className="font-mono text-[10px] font-bold tracking-[0.06em] text-[var(--ink)] px-2 bg-[var(--win)] whitespace-nowrap uppercase">
          {code} · {title}
        </span>
        <div className="flex-1 h-3.5 os-stripes" />
      </div>
      <div>{children}</div>
    </section>
  );
}
