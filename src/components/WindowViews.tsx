"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Edit3,
  Github,
  Instagram,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Plus,
  Search,
  Send,
  Trash2,
  X,
  Youtube,
} from "lucide-react";
import {
  ABOUT_SECTIONS,
  ARCHIVE_SCRAPS,
  MANIFESTO_LINES,
  MOCK_PROJECTS,
  PROFILE,
  type FieldNote,
  type MockProject,
  type NowState,
  type SavedMessage,
  type WindowId,
} from "@/data/mock";
import { BrandMark, ProjectArtwork } from "./OsIcons";

export function WelcomeView({
  nowStatus,
  onOpenWindow,
}: {
  nowStatus: string;
  onOpenWindow: (id: WindowId) => void;
}) {
  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold tracking-[0.08em] uppercase">
          <BrandMark className="w-4 h-4" />
          <span>{PROFILE.handle}</span>
          <span className="text-[var(--muted)] font-normal">/ {PROFILE.code}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold tracking-[0.08em] uppercase border border-[var(--border)] px-2 py-0.5">
          <span className="w-1.5 h-1.5 bg-[var(--accent)] swiss-pulse" />
          {nowStatus}
        </span>
      </div>

      <div className="space-y-2.5">
        <h1 className="font-display text-3xl sm:text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
          {PROFILE.fullName}
        </h1>
        <p className="text-[14px] leading-[1.7] text-[var(--ink)] max-w-[52ch]">
          {PROFILE.tagline}
        </p>
        <p className="text-[12.5px] leading-[1.7] text-[var(--muted)] max-w-[52ch]">
          {PROFILE.intro}
        </p>
      </div>

      <div className="pt-1 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenWindow("projects")}
          className="swiss-btn px-4 py-2 bg-[var(--ink)] text-[var(--win)] font-mono text-[10.5px] font-bold uppercase tracking-[0.06em]"
        >
          Open Projects
        </button>
        <button
          type="button"
          onClick={() => onOpenWindow("now")}
          className="swiss-btn px-4 py-2 border border-[var(--border)] bg-[var(--win)] text-[var(--ink)] font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] hover:border-[var(--ink)]"
        >
          Live Index
        </button>
        <a
          href={PROFILE.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="swiss-btn p-2 border border-[var(--border-soft)] hover:border-[var(--ink)] text-[var(--ink)]"
        >
          <Instagram className="w-3.5 h-3.5" />
        </a>
        <a
          href={PROFILE.youtube}
          target="_blank"
          rel="noreferrer"
          aria-label="YouTube"
          className="swiss-btn p-2 border border-[var(--border-soft)] hover:border-[var(--ink)] text-[var(--ink)]"
        >
          <Youtube className="w-3.5 h-3.5" />
        </a>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="swiss-btn p-2 border border-[var(--border-soft)] hover:border-[var(--ink)] text-[var(--ink)]"
        >
          <Github className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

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

const FILTER_OPTIONS: ("ALL" | MockProject["status"])[] = [
  "ALL",
  "SHIPPED",
  "IN PROGRESS",
  "PROTOTYPE",
  "SHELVED",
];

export function ProjectsView({
  onSelectProject,
  onOpenContact,
}: {
  onSelectProject: (project: MockProject) => void;
  onOpenContact: () => void;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | MockProject["status"]>("ALL");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOCK_PROJECTS.filter((p) => {
      if (statusFilter !== "ALL" && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [query, statusFilter]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[196px_1fr] md:grid-rows-[minmax(0,1fr)] flex-1 min-h-0 md:h-full">
      {/* Left Fixed Specification Rail */}
      <aside className="p-4 border-b md:border-b-0 md:border-r border-[var(--border-soft)] flex flex-col justify-between gap-5 bg-[var(--win)]">
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--muted)]">
            <BrandMark className="w-3.5 h-3.5" />
            <span>Archive</span>
          </div>
          <h2 className="font-display text-[26px] font-bold leading-[1.05] tracking-[-0.03em]">
            Projects
          </h2>
          <p className="text-[12px] leading-[1.65] text-[var(--muted)]">
            งานที่เก็บไว้ในแฟ้มดัชนี กดกรองตามสถานะหรือค้นหาสแตกได้ทันที
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 font-mono text-[10px] text-[var(--muted)] tabular-nums">
            <span>{filtered.length}</span>
            <span>/</span>
            <span>{MOCK_PROJECTS.length} SHOWN</span>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="swiss-btn w-full px-3 py-2 bg-[var(--ink)] text-[var(--win)] font-mono text-[10.5px] font-bold uppercase tracking-[0.06em]"
          >
            Work with us
          </button>
          <div className="flex items-center gap-1.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="swiss-btn flex-1 py-1.5 border border-[var(--border-soft)] hover:border-[var(--ink)] inline-flex items-center justify-center"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="swiss-btn flex-1 py-1.5 border border-[var(--border-soft)] hover:border-[var(--ink)] inline-flex items-center justify-center"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="swiss-btn flex-1 py-1.5 border border-[var(--border-soft)] hover:border-[var(--ink)] inline-flex items-center justify-center"
            >
              <Youtube className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </aside>

      {/* Right Scrollable Index with Search & Filter */}
      <div className="flex flex-col min-h-0 bg-[var(--win)]">
        <div className="p-3 border-b border-[var(--border-soft)] bg-[var(--win-alt)] space-y-2 shrink-0">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter title or stack..."
              className="w-full pl-8 pr-3 py-1.5 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] font-mono text-[11px] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1">
            {FILTER_OPTIONS.map((opt) => {
              const active = statusFilter === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setStatusFilter(opt)}
                  className={`swiss-btn px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.05em] border ${
                    active
                      ? "bg-[var(--ink)] text-[var(--win)] border-[var(--ink)]"
                      : "bg-[var(--win)] text-[var(--muted)] border-[var(--border-soft)] hover:text-[var(--ink)] hover:border-[var(--ink)]"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 min-h-0 p-3.5 md:overflow-y-auto swiss-scroll">
          {filtered.length === 0 ? (
            <div className="py-10 text-center font-mono text-[11px] text-[var(--muted)]">
              No projects match “{query}”.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 items-start" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))" }}>
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="border border-[var(--border-soft)] hover:border-[var(--ink)] transition-colors bg-[var(--win)] p-3 space-y-2.5"
                >
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2 min-w-0">
                    <span className="font-mono text-[10px] font-bold text-[var(--muted)] shrink-0 tabular-nums">
                      {project.code}
                    </span>
                    <h3 className="font-display text-[17px] font-bold tracking-[-0.02em] truncate">
                      {project.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[9px] font-bold tracking-[0.06em] uppercase px-1.5 py-0.5 border border-[var(--border-soft)] text-[var(--ink)] shrink-0 tabular-nums">
                    {project.progress}% · {project.status}
                  </span>
                </div>

                {/* Swiss Hairline Spec Frame */}
                <div className="swiss-spec-frame">
                  <div className="swiss-spec-inner aspect-[20/10]">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top block"
                        loading="lazy"
                      />
                    ) : (
                      <ProjectArtwork kind={project.artwork} />
                    )}
                  </div>
                </div>

                <div className="flex items-end justify-between gap-3 pt-0.5">
                  <p className="text-[12px] leading-[1.6] text-[var(--muted)]">
                    {project.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="swiss-btn shrink-0 px-3 py-1.5 bg-[var(--ink)] text-[var(--win)] font-mono text-[10px] font-bold uppercase tracking-[0.06em]"
                  >
                    Inspect
                  </button>
                </div>
              </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectDetailView({ project }: { project: MockProject }) {
  return (
    <div className="p-5 space-y-4 md:h-full md:overflow-y-auto swiss-scroll">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-soft)] pb-3">
        <div>
          <div className="font-mono text-[10px] font-bold tracking-[0.08em] text-[var(--muted)]">
            {project.code} · {project.category} · {project.year}
          </div>
          <h2 className="font-display text-2xl font-bold tracking-[-0.03em] mt-0.5">
            {project.title}
          </h2>
        </div>
        <span className="font-mono text-[10px] font-bold uppercase px-2 py-1 bg-[var(--ink)] text-[var(--win)] tabular-nums">
          {project.status} · {project.progress}%
        </span>
      </div>

      <div className="swiss-spec-frame">
        <div className="swiss-spec-inner aspect-[16/9]">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top block"
            />
          ) : (
            <ProjectArtwork kind={project.artwork} />
          )}
        </div>
      </div>

      <p className="text-[13px] leading-[1.7] text-[var(--ink)]">
        {project.summary}
      </p>

      <div className="space-y-1.5">
        <div className="font-mono text-[9.5px] font-bold tracking-[0.08em] uppercase text-[var(--muted)]">
          Specification
        </div>
        <ul className="space-y-1.5 text-[12.5px] leading-[1.65] text-[var(--ink)]">
          {project.details.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="font-mono text-[var(--accent)] font-bold">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <blockquote className="border-l-2 border-[var(--accent)] pl-3.5 py-2 bg-[var(--win-alt)] pr-3">
        <div className="font-mono text-[9.5px] font-bold tracking-[0.08em] uppercase text-[var(--accent)] mb-1">
          Margin Note
        </div>
        <p className="text-[12.5px] leading-[1.68] text-[var(--ink)]">
          “{project.honestNote}”
        </p>
      </blockquote>

      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="font-mono text-[10px] px-2 py-0.5 border border-[var(--border-soft)] bg-[var(--win-alt)]"
          >
            {tech}
          </span>
        ))}
      </div>

      {(project.url || project.github || project.instagram) && (
        <div className="flex flex-wrap gap-2 pt-1">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="swiss-btn px-4 py-1.5 bg-[var(--ink)] text-[var(--win)] font-mono text-[10.5px] font-bold uppercase inline-flex items-center gap-1.5"
            >
              Visit Site
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="swiss-btn px-4 py-1.5 border border-[var(--border)] bg-[var(--win)] text-[var(--ink)] font-mono text-[10.5px] font-bold uppercase inline-flex items-center gap-1.5"
            >
              Source
              <Github className="w-3.5 h-3.5" />
            </a>
          )}
          {project.instagram && (
            <a
              href={project.instagram}
              target="_blank"
              rel="noreferrer"
              className="swiss-btn px-4 py-1.5 border border-[var(--border)] bg-[var(--win)] text-[var(--ink)] font-mono text-[10.5px] font-bold uppercase inline-flex items-center gap-1.5"
            >
              Instagram
              <Instagram className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function AboutView({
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

export function ContactView({
  messages,
  isAdmin,
  adminEmail,
  onSendMessage,
  onDeleteMessage,
  onLoginGoogle,
  onLoginEmail,
  onLogout,
}: {
  messages: SavedMessage[];
  isAdmin: boolean;
  adminEmail?: string | null;
  onSendMessage: (msg: Omit<SavedMessage, "id" | "createdAt">) => Promise<void>;
  onDeleteMessage: (id: string) => Promise<void>;
  onLoginGoogle: () => Promise<void>;
  onLoginEmail: (email: string, password: string) => Promise<void>;
  onLogout: () => Promise<void>;
}) {
  const [tab, setTab] = useState<"write" | "inbox">("write");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [justSent, setJustSent] = useState(false);
  const [sendError, setSendError] = useState("");

  // Admin login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSending(true);
    setSendError("");
    try {
      await onSendMessage({
        name: name.trim(),
        email: email.trim() || "no-reply",
        message: message.trim(),
      });
      setName("");
      setEmail("");
      setMessage("");
      setJustSent(true);
      setTimeout(() => setJustSent(false), 4000);
    } catch (err) {
      setSendError(
        err instanceof Error ? err.message : "ส่งข้อความไม่สำเร็จ ลองใหม่อีกครั้ง"
      );
    } finally {
      setSending(false);
    }
  };

  const handleGoogleLogin = async () => {
    setAuthBusy(true);
    setAuthError("");
    try {
      await onLoginGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "เข้าสู่ระบบไม่สำเร็จ");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthBusy(true);
    setAuthError("");
    try {
      await onLoginEmail(loginEmail, loginPass);
      setLoginPass("");
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "เข้าสู่ระบบไม่สำเร็จ");
    } finally {
      setAuthBusy(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto swiss-scroll">
      <div className="px-4 py-2 border-b border-[var(--border-soft)] bg-[var(--win-alt)] flex items-center justify-between gap-2 font-mono text-[10px] shrink-0">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTab("write")}
            className={`px-2 py-0.5 font-bold uppercase border ${
              tab === "write"
                ? "bg-[var(--ink)] text-[var(--win)] border-[var(--ink)]"
                : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Write
          </button>
          <button
            type="button"
            onClick={() => setTab("inbox")}
            className={`px-2 py-0.5 font-bold uppercase border tabular-nums inline-flex items-center gap-1 ${
              tab === "inbox"
                ? "bg-[var(--ink)] text-[var(--win)] border-[var(--ink)]"
                : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            {!isAdmin && <Lock className="w-2.5 h-2.5" />}
            {isAdmin ? `Inbox (${messages.length})` : "Admin"}
          </button>
        </div>
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <Mail className="w-3 h-3" />
          <span className="hidden sm:inline">{PROFILE.email}</span>
        </a>
      </div>

      {tab === "inbox" ? (
        !isAdmin ? (
          <div className="p-5 space-y-4">
            <div className="space-y-1">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
                Admin Access
              </div>
              <p className="text-[12.5px] leading-[1.6] text-[var(--ink)]">
                เข้าสู่ระบบเพื่อดูกล่องข้อความจริง และเปิดสิทธิ์แก้ `Now` กับ `Field Notes`
              </p>
            </div>

            {authError && (
              <div className="px-3 py-2 border border-red-600/40 bg-red-50 text-red-700 font-mono text-[10.5px]">
                {authError}
              </div>
            )}

            <button
              type="button"
              disabled={authBusy}
              onClick={handleGoogleLogin}
              className="swiss-btn w-full px-4 py-2 bg-[var(--ink)] text-[var(--win)] font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {authBusy && <Loader2 className="w-3 h-3 animate-spin" />}
              Sign in with Google
            </button>

            <form
              onSubmit={handleEmailLogin}
              className="space-y-2.5 pt-2 border-t border-[var(--border-soft)]"
            >
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Admin email"
                className="w-full px-3 py-1.5 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] font-mono text-[11.5px] focus:outline-none"
              />
              <input
                type="password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Password"
                className="w-full px-3 py-1.5 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] font-mono text-[11.5px] focus:outline-none"
              />
              <button
                type="submit"
                disabled={authBusy}
                className="swiss-btn px-4 py-1.5 border border-[var(--border)] bg-[var(--win)] text-[var(--ink)] font-mono text-[10px] font-bold uppercase disabled:opacity-60"
              >
                Sign in with Email
              </button>
            </form>
          </div>
        ) : (
          <div className="flex flex-col">
            <div className="px-4 py-2 border-b border-[var(--border-soft)] bg-[var(--win-alt)]/60 flex items-center justify-between gap-2 font-mono text-[9.5px] text-[var(--muted)]">
              <span className="truncate">Signed in: {adminEmail}</span>
              <button
                type="button"
                onClick={onLogout}
                className="swiss-btn inline-flex items-center gap-1 px-1.5 py-0.5 border border-[var(--border-soft)] hover:border-[var(--ink)] text-[var(--ink)] font-bold uppercase shrink-0"
              >
                <LogOut className="w-2.5 h-2.5" />
                Sign out
              </button>
            </div>
            <div className="divide-y divide-[var(--border-soft)]">
              {messages.length === 0 ? (
                <div className="p-8 text-center font-mono text-[11px] text-[var(--muted)]">
                  No messages in Firestore yet.
                </div>
              ) : (
                messages.map((m) => (
                  <div key={m.id} className="p-4 space-y-1">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="font-bold text-[var(--ink)]">
                        {m.name}{" "}
                        <span className="font-normal text-[var(--muted)]">
                          ({m.email})
                        </span>
                      </span>
                      <div className="flex items-center gap-2 text-[var(--muted)]">
                        <span className="tabular-nums">{m.createdAt}</span>
                        <button
                          type="button"
                          onClick={() => onDeleteMessage(m.id)}
                          className="hover:text-[var(--accent)]"
                          title="Delete message"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <p className="text-[12.5px] leading-[1.6] text-[var(--ink)]/90 whitespace-pre-line">
                      {m.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )
      ) : (
        <form onSubmit={handleSubmit} className="p-5 space-y-3">
          {justSent && (
            <div className="px-3 py-2 border border-[var(--accent)] bg-[var(--win-alt)] font-mono text-[10.5px] font-bold text-[var(--accent)] inline-flex items-center gap-1.5 w-full">
              <Check className="w-3.5 h-3.5" />
              ส่งข้อความถึงทีเรียบร้อยแล้ว ขอบคุณครับ!
            </div>
          )}
          {sendError && (
            <div className="px-3 py-2 border border-red-600/40 bg-red-50 text-red-700 font-mono text-[10.5px]">
              {sendError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-[var(--muted)]">
                Name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ชื่อของคุณ"
                className="w-full px-3 py-2 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] text-[12.5px] focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-[var(--muted)]">
                Email (optional)
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full px-3 py-2 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] font-mono text-[11.5px] focus:outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-[var(--muted)]">
              Message
            </span>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="เขียนข้อความถึงที..."
              className="w-full px-3 py-2 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] text-[12.5px] leading-[1.6] focus:outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={sending}
            className="swiss-btn px-4 py-2 bg-[var(--ink)] text-[var(--win)] font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] inline-flex items-center gap-2 disabled:opacity-60"
          >
            {sending ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Send className="w-3 h-3" />
            )}
            {sending ? "Sending..." : "Send message"}
          </button>
        </form>
      )}
    </div>
  );
}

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

export function ManifestoView() {
  return (
    <div className="p-6 space-y-5 manifesto-surface text-[var(--ink)] h-full overflow-y-auto swiss-scroll">
      <div className="flex items-center justify-between border-b border-[var(--ink)]/25 pb-3 font-mono text-[10px] font-bold tracking-[0.1em] uppercase">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 bg-[var(--accent)] inline-block" />
          DRAFT // 00
        </span>
        <span className="text-[var(--muted)]">ETHOS & COLOPHON</span>
      </div>

      <h2 className="font-display text-2xl sm:text-[26px] font-bold leading-[1.2] tracking-[-0.02em]">
        Future made me do it.
      </h2>

      <div className="space-y-4">
        {MANIFESTO_LINES.map((line) => (
          <div
            key={line.index}
            className="grid grid-cols-[28px_1fr] gap-2 border-t border-[var(--ink)]/20 pt-3"
          >
            <span className="font-mono text-[10.5px] font-bold text-[var(--accent)] pt-1">
              {line.index}
            </span>
            <p className="text-[13.5px] leading-[1.72] text-[var(--ink)]">
              {line.text}
            </p>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-[var(--ink)]/25 font-mono text-[10px] text-[var(--muted)] flex flex-wrap justify-between gap-2">
        <span>BUILT BY {PROFILE.handle}</span>
        <span>{PROFILE.location.toUpperCase()}</span>
      </div>
    </div>
  );
}
