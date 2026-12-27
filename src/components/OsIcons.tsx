import React from "react";
import type { MockProject } from "@/data/mock";

/* Original geometric coordinate mark (keeps your brand completely distinct) */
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

export function ProjectArtwork({ kind }: { kind: MockProject["artwork"] }) {
  if (kind === "feverpitch") {
    return (
      <svg viewBox="0 0 400 176" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="176" fill="#171719" />
        <g opacity="0.14" stroke="#FFFFFF" strokeWidth="1">
          <line x1="0" y1="44" x2="400" y2="44" />
          <line x1="0" y1="88" x2="400" y2="88" />
          <line x1="0" y1="132" x2="400" y2="132" />
        </g>
        <circle cx="126" cy="88" r="60" fill="#0B0B0C" stroke="#3F3F46" strokeWidth="1.4" />
        <circle cx="126" cy="88" r="48" fill="none" stroke="#27272A" strokeWidth="1" />
        <circle cx="126" cy="88" r="36" fill="none" stroke="#27272A" strokeWidth="1" />
        <circle cx="126" cy="88" r="20" fill="#D4381C" />
        <circle cx="126" cy="88" r="4.5" fill="#171719" />
        <text x="214" y="70" fill="#E4E4E7" fontFamily="monospace" fontSize="10.5" letterSpacing="2">
          SPEC // ZH-0
        </text>
        <text x="214" y="100" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="700" fontSize="27" letterSpacing="-0.5">
          FEVER PITCH
        </text>
        <rect x="214" y="112" width="110" height="2" fill="#D4381C" />
        <text x="214" y="132" fill="#A1A1AA" fontFamily="monospace" fontSize="9.5" letterSpacing="1.2">
          33⅓ RPM · FULL ALBUM
        </text>
      </svg>
    );
  }

  if (kind === "monograph") {
    return (
      <svg viewBox="0 0 400 176" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="176" fill="#E6E7E9" />
        <defs>
          <pattern id="swissDraft" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#CFD2D7" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="400" height="176" fill="url(#swissDraft)" />
        <rect x="44" y="34" width="312" height="108" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
        <line x1="44" y1="56" x2="356" y2="56" stroke="#18181B" strokeWidth="1" />
        <circle cx="58" cy="45" r="3" fill="#D4381C" />
        <text x="68" y="48.5" fill="#18181B" fontFamily="monospace" fontSize="9.5" fontWeight="700" letterSpacing="1.4">
          03 / TACTILE DESK
        </text>
        <text x="64" y="100" fill="#18181B" fontFamily="sans-serif" fontWeight="700" fontSize="28" letterSpacing="-0.8">
          THEE LABS
        </text>
        <text x="64" y="122" fill="#52525B" fontFamily="monospace" fontSize="10" letterSpacing="1.4">
          DRAG · RESIZE · PERSIST
        </text>
      </svg>
    );
  }

  if (kind === "phuthana") {
    return (
      <svg viewBox="0 0 400 176" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="176" fill="#E9F0FA" />
        <defs>
          <pattern id="phuGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#C8D6EA" strokeWidth="0.9" />
          </pattern>
        </defs>
        <rect width="400" height="176" fill="url(#phuGrid)" />
        <rect x="44" y="34" width="312" height="108" fill="#FFFFFF" stroke="#1E1830" strokeWidth="1.5" />
        <text x="64" y="72" fill="#4A8FD9" fontFamily="monospace" fontSize="10" fontWeight="700" letterSpacing="1.6">
          03 // FIRST WEB · SHELVED
        </text>
        <text x="64" y="106" fill="#1E1830" fontFamily="sans-serif" fontWeight="700" fontSize="25" letterSpacing="-0.5">
          TEAM PHUTHANA
        </text>
        <line x1="64" y1="120" x2="180" y2="120" stroke="#7A58E8" strokeWidth="2" />
      </svg>
    );
  }

  if (kind === "zeza") {
    return (
      <svg viewBox="0 0 400 176" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="176" fill="#F9E5EE" />
        <rect x="36" y="28" width="328" height="120" fill="#1E1830" />
        <rect x="46" y="38" width="308" height="100" fill="none" stroke="#F7D6E8" strokeWidth="1" opacity="0.55" />
        <text x="200" y="74" textAnchor="middle" fill="#F7D6E8" fontFamily="monospace" fontSize="10" letterSpacing="2">
          @ZEZA_BRANDN
        </text>
        <text x="200" y="106" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="700" fontSize="27" letterSpacing="1">
          ZEZA CLOTHING
        </text>
        <text x="200" y="126" textAnchor="middle" fill="#CFC6E8" fontFamily="monospace" fontSize="9.5" letterSpacing="1.5">
          APPAREL · STOREFRONT
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 176" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="176" fill="#ECE6FA" />
      {/* Split-bill flow nodes */}
      <g stroke="#1E1830" strokeWidth="1.5" fill="#FFFFFF">
        <rect x="48" y="64" width="68" height="44" />
        <rect x="166" y="42" width="68" height="36" />
        <rect x="166" y="96" width="68" height="36" />
        <rect x="284" y="64" width="68" height="44" fill="#1E1830" />
      </g>
      <g stroke="#7A58E8" strokeWidth="1.5" fill="none">
        <path d="M116 86 L166 60" />
        <path d="M116 86 L166 114" />
        <path d="M234 60 L284 86" />
        <path d="M234 114 L284 86" />
      </g>
      <text x="82" y="90" textAnchor="middle" fill="#1E1830" fontFamily="monospace" fontSize="9.5" fontWeight="700">
        TRIP
      </text>
      <text x="200" y="64" textAnchor="middle" fill="#1E1830" fontFamily="monospace" fontSize="9">
        ÷ ฿
      </text>
      <text x="200" y="118" textAnchor="middle" fill="#1E1830" fontFamily="monospace" fontSize="9">
        SPLIT
      </text>
      <text x="318" y="90" textAnchor="middle" fill="#FFFFFF" fontFamily="monospace" fontSize="9.5" fontWeight="700">
        FLOW
      </text>
      <text x="200" y="156" textAnchor="middle" fill="#62587A" fontFamily="monospace" fontSize="9.5" letterSpacing="1.4">
        PHU PHA MAN // ONE-TIME FIELD TEST
      </text>
    </svg>
  );
}
