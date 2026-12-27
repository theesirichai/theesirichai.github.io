"use client";

import React, { useState } from "react";
import { Loader2, Plus, Trash2, X } from "lucide-react";
import type { FieldNote } from "@/types/lab";

export function NotesView({
  notes,
  isAdmin,
  onAddNote,
  onDeleteNote,
}: {
  notes: FieldNote[];
  isAdmin: boolean;
  onAddNote: (note: Omit<FieldNote, "id" | "date" | "custom">) => Promise<void>;
  onDeleteNote: (id: string) => Promise<void>;
}) {
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("THOUGHT");
  const [body, setBody] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    setSaving(true);
    try {
      await onAddNote({
        title: title.trim(),
        tag: tag.trim().toUpperCase() || "NOTE",
        body: body.trim(),
      });
      setTitle("");
      setBody("");
      setAdding(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="px-4 py-2 border-b border-[var(--border-soft)] bg-[var(--win-alt)] flex items-center justify-between gap-2 font-mono text-[10px] shrink-0">
        <span className="text-[var(--muted)] uppercase tracking-[0.08em] font-bold tabular-nums">
          {notes.length} Entries {isAdmin ? "· Admin" : "· Live"}
        </span>
        {isAdmin && (
          <button
            type="button"
            onClick={() => setAdding(!adding)}
            className="swiss-btn inline-flex items-center gap-1 px-2 py-0.5 bg-[var(--ink)] text-[var(--win)] font-bold uppercase"
          >
            {adding ? <X className="w-2.5 h-2.5" /> : <Plus className="w-2.5 h-2.5" />}
            {adding ? "Close" : "New Note"}
          </button>
        )}
      </div>

      {isAdmin && adding && (
        <form
          onSubmit={handleCreate}
          className="p-4 border-b border-[var(--border)] bg-[var(--win-alt)] space-y-2.5"
        >
          <div className="grid grid-cols-[1fr_96px] gap-2">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="หัวข้อสั้น ๆ..."
              className="px-2.5 py-1.5 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] text-[12.5px] focus:outline-none"
            />
            <input
              type="text"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="TAG"
              className="px-2 py-1.5 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] font-mono text-[10.5px] uppercase focus:outline-none"
            />
          </div>
          <textarea
            rows={2}
            required
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="จดความคิดที่แวบเข้ามา..."
            className="w-full px-2.5 py-1.5 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] text-[12.5px] leading-[1.6] focus:outline-none"
          />
          <button
            type="submit"
            disabled={saving}
            className="swiss-btn px-3 py-1.5 bg-[var(--ink)] text-[var(--win)] font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1 disabled:opacity-60"
          >
            {saving && <Loader2 className="w-3 h-3 animate-spin" />}
            Save Note
          </button>
        </form>
      )}

      <div className="divide-y divide-[var(--border-soft)] flex-1 min-h-0 overflow-y-auto swiss-scroll">
        {notes.map((note) => (
          <article key={note.id} className="p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] text-[var(--muted)]">
              <span className="font-bold tracking-[0.08em] uppercase text-[var(--accent)]">
                #{note.tag}
              </span>
              <div className="flex items-center gap-2">
                <span className="tabular-nums">{note.date}</span>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => onDeleteNote(note.id)}
                    title="Delete note"
                    className="text-[var(--muted)] hover:text-[var(--accent)]"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
            <h3 className="font-display text-[16px] font-bold tracking-[-0.02em] leading-[1.35]">
              {note.title}
            </h3>
            <p className="text-[12.5px] leading-[1.7] text-[var(--ink)]/90">
              {note.body}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
