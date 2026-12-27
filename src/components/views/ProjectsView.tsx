"use client";

import React, { useMemo, useState } from "react";
import { Github, Instagram, Search, Youtube } from "lucide-react";
import { BrandMark, ProjectArtwork } from "@/components/icons/OsIcons";
import { PROFILE } from "@/data/profile";
import { MOCK_PROJECTS } from "@/data/projects";
import type { MockProject } from "@/types/lab";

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
            <div
              className="grid grid-cols-1 gap-3.5 items-start"
              style={{
                gridTemplateColumns:
                  "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
              }}
            >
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
