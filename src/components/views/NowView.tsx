"use client";

import React, { useState } from "react";
import { Check, Edit3, Loader2 } from "lucide-react";
import type { NowState } from "@/types/lab";

export function NowView({
  nowState,
  isAdmin,
  onSaveNow,
}: {
  nowState: NowState;
  isAdmin: boolean;
  onSaveNow: (next: NowState) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [draftStatus, setDraftStatus] = useState(nowState.status);
  const [draftRows, setDraftRows] = useState(nowState.rows);

  const startEdit = () => {
    setDraftStatus(nowState.status);
    setDraftRows(nowState.rows.map((r) => ({ ...r })));
    setEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const now = new Date();
      const stamp = `${now.toISOString().slice(0, 10)} · ${now.toLocaleTimeString(
        "en-GB",
        { hour: "2-digit", minute: "2-digit" }
      )} ICT`;
      await onSaveNow({
        updatedAt: stamp,
        status: draftStatus.trim().toUpperCase() || "ACTIVE",
        rows: draftRows.map((r) => ({ ...r, value: r.value.trim() || "—" })),
      });
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto swiss-scroll">
      <div className="px-4 py-2 border-b border-[var(--border-soft)] bg-[var(--win-alt)] flex items-center justify-between gap-2 font-mono text-[10px] shrink-0">
        <span className="font-bold tracking-[0.08em] uppercase inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[var(--accent)] swiss-pulse" />
          {nowState.status}
        </span>
        <div className="flex items-center gap-2.5">
          <span className="text-[var(--muted)] tabular-nums">
            {nowState.updatedAt}
          </span>
          {isAdmin && !editing && (
            <button
              type="button"
              onClick={startEdit}
              className="swiss-btn inline-flex items-center gap-1 px-1.5 py-0.5 border border-[var(--border-soft)] hover:border-[var(--ink)] bg-[var(--win)] text-[var(--ink)] font-bold uppercase"
            >
              <Edit3 className="w-2.5 h-2.5" />
              Edit
            </button>
          )}
        </div>
      </div>

      {editing ? (
        <form onSubmit={handleSave} className="p-4 space-y-2.5">
          <label className="grid grid-cols-[78px_1fr] items-center gap-2">
            <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
              STATUS
            </span>
            <input
              type="text"
              value={draftStatus}
              onChange={(e) => setDraftStatus(e.target.value)}
              className="w-full px-2 py-1 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] font-mono text-[11px] focus:outline-none"
            />
          </label>
          {draftRows.map((row, i) => (
            <label
              key={row.label}
              className="grid grid-cols-[78px_1fr] items-center gap-2"
            >
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
                {row.label}
              </span>
              <input
                type="text"
                value={row.value}
                onChange={(e) => {
                  const copy = [...draftRows];
                  copy[i] = { ...copy[i], value: e.target.value };
                  setDraftRows(copy);
                }}
                className="w-full px-2 py-1 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] text-[12px] focus:outline-none"
              />
            </label>
          ))}
          <div className="flex items-center gap-2 pt-1.5">
            <button
              type="submit"
              disabled={saving}
              className="swiss-btn px-3 py-1.5 bg-[var(--ink)] text-[var(--win)] font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1 disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Check className="w-3 h-3" />
              )}
              Save live
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="swiss-btn px-3 py-1.5 border border-[var(--border-soft)] hover:border-[var(--ink)] font-mono text-[10px] font-bold uppercase"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="divide-y divide-[var(--border-soft)]">
          {nowState.rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[84px_1fr] gap-3 px-4 py-2.5 text-[12.5px] leading-[1.6]"
            >
              <span className="font-mono text-[9.5px] font-bold tracking-[0.09em] text-[var(--muted)] uppercase pt-1">
                {row.label}
              </span>
              <span className="text-[var(--ink)]">{row.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
