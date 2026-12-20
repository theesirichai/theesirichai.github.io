"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  Loader2,
  PenSquare,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { usePortfolio } from "@/components/PortfolioContext";
import { removeProject, updateProjectProgress } from "@/lib/firebase";

type StatusFilter = "all" | "completed" | "in-progress";

function splitTags(raw: string): string[] {
  return String(raw || "")
    .split(/[,/|]/)
    .map((t) => t.trim())
    .filter(Boolean);
}

export default function ProjectsPage() {
  const { projects, isAdmin, openProjectModal, notify } = usePortfolio();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [tagFilter, setTagFilter] = useState<string>("all");
  const [localProgress, setLocalProgress] = useState<Record<string, number>>({});
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const uniqueTags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => splitTags(p.tag).forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return projects.filter((p) => {
      const pct = Math.max(
        0,
        Math.min(100, localProgress[p.id] ?? Number(p.progress) ?? 0)
      );
      if (statusFilter === "completed" && pct !== 100) return false;
      if (statusFilter === "in-progress" && pct === 100) return false;

      if (tagFilter !== "all") {
        const lower = splitTags(p.tag).map((t) => t.toLowerCase());
        if (!lower.includes(tagFilter.toLowerCase())) return false;
      }

      if (q) {
        const hay = `${p.title} ${p.description} ${p.tag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, query, statusFilter, tagFilter, localProgress]);

  const handleProgressChange = (id: string, nextVal: number) => {
    const clamped = Math.max(0, Math.min(100, nextVal));
    setLocalProgress((prev) => ({ ...prev, [id]: clamped }));
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(async () => {
      try {
        await updateProjectProgress(id, clamped);
        notify(`บันทึกความคืบหน้า ${clamped}% แล้ว ✓`);
      } catch (err) {
        notify(
          "บันทึกไม่สำเร็จ: " + (err instanceof Error ? err.message : "Error")
        );
      }
    }, 300);
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`ต้องการลบโปรเจกต์ "${title}" ใช่หรือไม่?`)) return;
    try {
      await removeProject(id);
      notify("ลบโปรเจกต์เรียบร้อยแล้ว");
    } catch (err) {
      notify("ลบไม่สำเร็จ: " + (err instanceof Error ? err.message : "Error"));
    }
  };

  return (
    <div className="space-y-5">
      {/* Header + Filters */}
      <section className="border border-raw-border bg-raw-panel">
        <div className="px-4 py-2.5 border-b border-raw-border bg-raw-bg flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider">
          <span className="font-bold text-raw-paper flex items-center gap-2">
            <span className="w-2 h-2 bg-raw-accent inline-block" />
            PROJECTS // PROGRESS
          </span>
          <div className="flex items-center gap-2">
            <span className="text-raw-muted">
              {filtered.length}/{projects.length}
            </span>
            {isAdmin && (
              <button
                type="button"
                onClick={() => openProjectModal("new")}
                className="btn-tactile px-2.5 py-1 bg-raw-paper text-raw-bg font-black inline-flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                NEW PROJECT
              </button>
            )}
          </div>
        </div>

        <div className="p-4 space-y-3">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-raw-muted absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาโปรเจกต์จากชื่อ รายละเอียด หรือ tech stack..."
              className="w-full pl-9 pr-9 py-2.5 border border-raw-border bg-raw-bg text-raw-paper text-sm focus:outline-none focus:border-raw-paper"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 text-raw-muted hover:text-raw-paper p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 font-mono text-[10px]">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-raw-muted uppercase tracking-wider mr-1">
                STATUS:
              </span>
              {(["all", "completed", "in-progress"] as StatusFilter[]).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`btn-tactile px-2.5 py-1 border font-bold uppercase tracking-wider ${
                      statusFilter === st
                        ? "bg-raw-paper text-raw-bg border-raw-paper"
                        : "bg-raw-bg text-raw-muted border-raw-border hover:text-raw-paper hover:border-raw-paper"
                    }`}
                  >
                    {st}
                  </button>
                )
              )}
            </div>

            {uniqueTags.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-raw-muted uppercase tracking-wider mr-1">
                  TAGS:
                </span>
                <button
                  type="button"
                  onClick={() => setTagFilter("all")}
                  className={`btn-tactile px-2 py-1 border font-bold uppercase ${
                    tagFilter === "all"
                      ? "bg-raw-paper text-raw-bg border-raw-paper"
                      : "bg-raw-bg text-raw-muted border-raw-border hover:text-raw-paper"
                  }`}
                >
                  ALL
                </button>
                {uniqueTags.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTagFilter(t)}
                    className={`btn-tactile px-2 py-1 border font-bold ${
                      tagFilter.toLowerCase() === t.toLowerCase()
                        ? "bg-raw-accent text-white border-raw-accent"
                        : "bg-raw-bg text-raw-muted border-raw-border hover:text-raw-paper"
                    }`}
                  >
                    #{t}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Project Cards */}
      {filtered.length === 0 ? (
        <div className="border border-dashed border-raw-border bg-raw-panel p-10 text-center space-y-3">
          <p className="font-mono text-xs text-raw-muted uppercase tracking-wider">
            ไม่พบโปรเจกต์ที่ตรงกับเงื่อนไข
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setStatusFilter("all");
              setTagFilter("all");
            }}
            className="btn-tactile px-3 py-1.5 border border-raw-border bg-raw-bg hover:border-raw-paper font-mono text-[11px] font-bold uppercase"
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((proj) => {
            const pct = Math.max(
              0,
              Math.min(100, localProgress[proj.id] ?? Number(proj.progress) ?? 0)
            );
            const isDone = pct === 100;
            const tags = splitTags(proj.tag);
            const demoUrl =
              proj.link && !proj.link.includes("github.com")
                ? proj.link
                : "";
            const ghUrl =
              proj.github ||
              (proj.link && proj.link.includes("github.com") ? proj.link : "");

            return (
              <article
                key={proj.id}
                className="border border-raw-border bg-raw-panel"
              >
                <div className="px-4 py-2 border-b border-raw-border bg-raw-bg flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                  <span
                    className={`inline-flex items-center gap-1.5 font-bold ${
                      isDone
                        ? "text-raw-paper"
                        : pct > 0
                        ? "text-raw-accent"
                        : "text-raw-muted"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-raw-accent" />
                    ) : pct > 0 ? (
                      <Loader2 className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                    {isDone ? "COMPLETED" : pct > 0 ? "IN PROGRESS" : "PLANNED"}
                  </span>
                  <span className="font-black text-raw-paper tabular-nums">
                    {pct}%
                  </span>
                </div>

                <div className="p-4 sm:p-5 space-y-4">
                  <div className="space-y-2">
                    <h2 className="text-lg sm:text-xl font-black text-raw-paper tracking-tight">
                      {proj.title}
                    </h2>
                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {tags.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() =>
                              setTagFilter(
                                tagFilter.toLowerCase() === t.toLowerCase()
                                  ? "all"
                                  : t
                              )
                            }
                            className={`px-2 py-0.5 border font-mono text-[10px] transition-colors ${
                              tagFilter.toLowerCase() === t.toLowerCase()
                                ? "bg-raw-accent text-white border-raw-accent"
                                : "bg-raw-bg text-raw-muted border-raw-border hover:text-raw-paper"
                            }`}
                          >
                            #{t}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-raw-paper/85 leading-relaxed whitespace-pre-line">
                    {proj.description}
                  </p>

                  {proj.image && (
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full max-h-[420px] object-contain border border-raw-border bg-raw-bg"
                      loading="lazy"
                    />
                  )}

                  {(demoUrl || ghUrl) && (
                    <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                      {demoUrl && (
                        <a
                          href={demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-tactile px-3 py-1.5 bg-raw-paper text-raw-bg font-black uppercase inline-flex items-center gap-1.5"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          LIVE DEMO
                        </a>
                      )}
                      {ghUrl && (
                        <a
                          href={ghUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-tactile px-3 py-1.5 border border-raw-border bg-raw-bg hover:border-raw-paper text-raw-paper font-bold uppercase inline-flex items-center gap-1.5"
                        >
                          <Github className="w-3.5 h-3.5" />
                          SOURCE CODE
                        </a>
                      )}
                    </div>
                  )}

                  {/* Flat Brutalist Progress Bar */}
                  <div className="w-full h-2 bg-raw-surface border border-raw-border overflow-hidden">
                    <div
                      className={`h-full transition-all duration-200 ${
                        isDone ? "bg-raw-accent" : "bg-raw-paper"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  {/* Admin Controls */}
                  {isAdmin && (
                    <div className="pt-3 border-t border-dashed border-raw-border flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                        <span className="font-mono text-[10px] text-raw-muted uppercase">
                          %
                        </span>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={pct}
                          onChange={(e) =>
                            handleProgressChange(
                              proj.id,
                              Number(e.target.value)
                            )
                          }
                          className="flex-1"
                        />
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={pct}
                          onChange={(e) =>
                            handleProgressChange(
                              proj.id,
                              Number(e.target.value) || 0
                            )
                          }
                          className="w-14 px-1.5 py-1 border border-raw-border bg-raw-bg text-raw-paper font-mono text-xs text-center"
                        />
                      </div>

                      <div className="flex items-center gap-1.5 font-mono text-[10px]">
                        <button
                          type="button"
                          onClick={() => openProjectModal(proj)}
                          className="btn-tactile px-2.5 py-1.5 border border-raw-border bg-raw-bg hover:border-raw-paper text-raw-paper font-bold uppercase inline-flex items-center gap-1"
                        >
                          <PenSquare className="w-3 h-3" />
                          EDIT
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(proj.id, proj.title)}
                          className="btn-tactile px-2.5 py-1.5 border border-raw-border bg-raw-bg hover:border-raw-accent hover:text-raw-accent text-raw-muted font-bold uppercase inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
