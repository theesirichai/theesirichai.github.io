import React from "react";
import type { MockProject } from "@/types/lab";

export function BrandMark({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="2" />
      <line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
      <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
      <rect x="14" y="6" width="4" height="4" fill="var(--accent)" />
    </svg>
  );
}

export function DiskIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M8 6h20l6 6v22a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="var(--win)" />
      <rect x="12" y="6" width="14" height="10" fill="var(--win-alt)" />
      <rect x="20" y="8" width="3" height="6" fill="currentColor" stroke="none" />
      <rect x="10" y="21" width="20" height="15" fill="var(--win)" />
      <line x1="14" y1="26" x2="26" y2="26" strokeWidth="1.5" />
      <line x1="14" y1="30" x2="22" y2="30" strokeWidth="1.5" />
    </svg>
  );
}

export function FolderIcon({ pulse = false }: { pulse?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 10h11l3 4h16v19H5V10z" fill="var(--win)" />
      <line x1="5" y1="17" x2="35" y2="17" strokeWidth="1.5" />
      {pulse && (
        <circle cx="28" cy="25" r="3.5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.2" className="swiss-pulse" />
      )}
    </svg>
  );
}

export function DocIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M9 5h15l7 7v23H9V5z" fill="var(--win)" />
      <path d="M24 5v7h7" />
      <line x1="14" y1="18" x2="26" y2="18" strokeWidth="1.5" />
      <line x1="14" y1="23" x2="26" y2="23" strokeWidth="1.5" />
      <line x1="14" y1="28" x2="21" y2="28" strokeWidth="1.5" />
    </svg>
  );
}

export function NoteIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="7" y="6" width="26" height="28" fill="var(--win)" />
      <line x1="7" y1="13" x2="33" y2="13" strokeWidth="1.6" />
      <line x1="12" y1="20" x2="28" y2="20" strokeWidth="1.4" />
      <line x1="12" y1="25" x2="24" y2="25" strokeWidth="1.4" />
      <rect x="12" y="8.5" width="3" height="2.5" fill="var(--accent)" stroke="none" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="5" y="10" width="30" height="21" fill="var(--win)" />
      <path d="M5 10l15 12 15-12" />
      <line x1="5" y1="31" x2="15" y2="20" strokeWidth="1.2" opacity="0.5" />
      <line x1="35" y1="31" x2="25" y2="20" strokeWidth="1.2" opacity="0.5" />
    </svg>
  );
}

export function TrashIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <line x1="9" y1="11" x2="31" y2="11" />
      <path d="M15 11V7h10v4" />
      <path d="M11 11l2 24h14l2-24" fill="var(--win)" />
      <line x1="17" y1="16" x2="17.5" y2="30" strokeWidth="1.4" />
      <line x1="20" y1="16" x2="20" y2="30" strokeWidth="1.4" />
      <line x1="23" y1="16" x2="22.5" y2="30" strokeWidth="1.4" />
    </svg>
  );
}

export function ManifestoBadgeIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="6" y="6" width="28" height="28" fill="var(--accent)" />
      <text x="20" y="24" textAnchor="middle" fill="#FFFFFF" stroke="none" fontFamily="monospace" fontSize="11" fontWeight="700">
        00
      </text>
    </svg>
  );
}

export function DiscDeckIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="5" y="5" width="30" height="30" fill="var(--win)" />
      <circle cx="20" cy="20" r="10.5" fill="var(--win-alt)" />
      <circle cx="20" cy="20" r="3.5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.2" />
    </svg>
  );
}

/* Fallback artwork shown if a project image isn't provided */
export function ProjectArtwork({ kind }: { kind: MockProject["artwork"] }) {
  return (
    <svg viewBox="0 0 400 176" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="176" fill="#F2F1FA" />
      <text x="200" y="94" textAnchor="middle" fill="#1E1830" fontFamily="monospace" fontSize="13" fontWeight="700">
        {kind.toUpperCase()}
      </text>
    </svg>
  );
}
