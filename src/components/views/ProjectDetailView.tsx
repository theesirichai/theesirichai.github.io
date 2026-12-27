"use client";

import React from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Instagram,
} from "lucide-react";
import { ProjectArtwork } from "@/components/icons/OsIcons";
import { MOCK_PROJECTS } from "@/data/projects";
import type { MockProject } from "@/types/lab";

export function ProjectDetailView({
  project,
  onSelectProject,
}: {
  project: MockProject;
  onSelectProject?: (next: MockProject) => void;
}) {
  const idx = MOCK_PROJECTS.findIndex((p) => p.id === project.id);
  const prev =
    idx >= 0
      ? MOCK_PROJECTS[(idx - 1 + MOCK_PROJECTS.length) % MOCK_PROJECTS.length]
      : null;
  const next =
    idx >= 0 ? MOCK_PROJECTS[(idx + 1) % MOCK_PROJECTS.length] : null;
  const hostLabel = project.url
    ? project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : project.github
    ? project.github.replace(/^https?:\/\//, "")
    : "local // prototype";

  return (
    <div className="flex flex-col md:h-full md:overflow-hidden bg-[var(--win)]">
      {/* Top Per-Project Accent Hairline */}
      <div
        className="h-1.5 w-full shrink-0"
        style={{ backgroundColor: project.accent }}
      />

      {/* Scrollable Case Study Body */}
      <div className="flex-1 min-h-0 md:overflow-y-auto swiss-scroll p-5 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="font-mono text-[10px] font-bold tracking-[0.09em] uppercase flex items-center gap-2">
              <span
                className="w-2 h-2 inline-block shrink-0"
                style={{ backgroundColor: project.accent }}
              />
              <span className="text-[var(--muted)]">{project.code}</span>
              <span className="text-[var(--muted)]/50">·</span>
              <span className="text-[var(--ink)]">{project.category}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-[30px] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--ink)]">
              {project.title}
            </h2>
          </div>

          <span
            className="font-mono text-[9.5px] font-bold uppercase tracking-[0.07em] px-2.5 py-1 text-white shrink-0 tabular-nums"
            style={{ backgroundColor: project.accent }}
          >
            {project.status}
          </span>
        </div>

        {(project.url || project.github || project.instagram) && (
          <div className="flex flex-wrap gap-2">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="swiss-btn px-3.5 py-1.5 bg-[var(--ink)] text-[var(--win)] font-mono text-[10px] font-bold uppercase tracking-[0.05em] inline-flex items-center gap-1.5"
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
                className="swiss-btn px-3 py-1.5 border border-[var(--border)] bg-[var(--win)] text-[var(--ink)] font-mono text-[10px] font-bold uppercase tracking-[0.05em] inline-flex items-center gap-1.5"
              >
                Source
                <Github className="w-3 h-3" />
              </a>
            )}
            {project.instagram && (
              <a
                href={project.instagram}
                target="_blank"
                rel="noreferrer"
                className="swiss-btn px-3 py-1.5 border border-[var(--border)] bg-[var(--win)] text-[var(--ink)] font-mono text-[10px] font-bold uppercase tracking-[0.05em] inline-flex items-center gap-1.5"
              >
                Instagram
                <Instagram className="w-3 h-3" />
              </a>
            )}
          </div>
        )}

        {/* Mini Browser-Framed Preview */}
        <div className="swiss-spec-frame">
          <div className="border-[1.5px] border-[var(--ink)] bg-[var(--win)] overflow-hidden">
            <div className="h-6 px-2.5 border-b border-[var(--border-soft)] bg-[var(--win-alt)] flex items-center justify-between gap-2 font-mono text-[9.5px] text-[var(--muted)]">
              <div className="flex items-center gap-1 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink)]/25" />
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink)]/25" />
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
              </div>
              <span className="truncate tabular-nums">{hostLabel}</span>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--ink)] shrink-0 font-bold"
                  aria-label="Open live site"
                >
                  ↗
                </a>
              ) : (
                <span className="w-3 shrink-0" />
              )}
            </div>
            <div className="aspect-[16/9] bg-[var(--win-alt)]">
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
        </div>

        {/* 4-Cell Spec Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border border-[var(--border-soft)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-soft)] bg-[var(--win-alt)] font-mono">
          <div className="p-2.5 space-y-0.5">
            <div className="text-[8.5px] font-bold tracking-[0.09em] uppercase text-[var(--muted)]">
              Year
            </div>
            <div className="text-[12px] font-bold text-[var(--ink)] tabular-nums">
              {project.year}
            </div>
          </div>
          <div className="p-2.5 space-y-0.5">
            <div className="text-[8.5px] font-bold tracking-[0.09em] uppercase text-[var(--muted)]">
              Status
            </div>
            <div className="text-[11px] font-bold text-[var(--ink)]">
              {project.status}
            </div>
          </div>
          <div className="p-2.5 space-y-0.5">
            <div className="text-[8.5px] font-bold tracking-[0.09em] uppercase text-[var(--muted)]">
              Role
            </div>
            <div className="text-[11px] font-bold text-[var(--ink)] truncate">
              {project.role}
            </div>
          </div>
          <div className="p-2.5 space-y-1">
            <div className="flex items-center justify-between text-[8.5px] font-bold tracking-[0.09em] uppercase text-[var(--muted)]">
              <span>Build</span>
              <span className="tabular-nums text-[var(--ink)]">
                {project.progress}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-[var(--win)] border border-[var(--border-soft)] overflow-hidden">
              <div
                className="h-full"
                style={{
                  width: `${project.progress}%`,
                  backgroundColor: project.accent,
                }}
              />
            </div>
          </div>
        </div>

        <p className="text-[13.5px] leading-[1.75] text-[var(--ink)]">
          {project.summary}
        </p>

        <div className="space-y-2 border-t border-[var(--border-soft)] pt-4">
          <div className="font-mono text-[9.5px] font-bold tracking-[0.09em] uppercase text-[var(--muted)]">
            01 // What’s Inside
          </div>
          <ul className="space-y-2 text-[12.5px] leading-[1.68] text-[var(--ink)]">
            {project.details.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  className="font-mono font-bold mt-[1px]"
                  style={{ color: project.accent }}
                >
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <blockquote
            className="border-l-[3px] pl-3.5 py-2.5 pr-3 bg-[var(--win-alt)] space-y-1"
            style={{ borderLeftColor: project.accent }}
          >
            <div
              className="font-mono text-[9px] font-bold tracking-[0.09em] uppercase"
              style={{ color: project.accent }}
            >
              Margin Note
            </div>
            <p className="text-[12px] leading-[1.68] text-[var(--ink)]">
              “{project.honestNote}”
            </p>
          </blockquote>

          <div className="border border-[var(--border-soft)] p-3 bg-[var(--win)] space-y-1">
            <div className="font-mono text-[9px] font-bold tracking-[0.09em] uppercase text-[var(--muted)]">
              Takeaway
            </div>
            <p className="text-[12px] leading-[1.68] text-[var(--ink)]">
              {project.lesson}
            </p>
          </div>
        </div>

        <div className="space-y-2 border-t border-[var(--border-soft)] pt-4">
          <div className="font-mono text-[9.5px] font-bold tracking-[0.09em] uppercase text-[var(--muted)]">
            02 // Stack
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] font-medium px-2 py-0.5 border border-[var(--border-soft)] bg-[var(--win-alt)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {onSelectProject && prev && next && (
        <div className="h-10 px-3 border-t-[1.5px] border-[var(--border)] bg-[var(--win-alt)] flex items-center justify-between gap-2 shrink-0 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => onSelectProject(prev)}
            className="swiss-btn inline-flex items-center gap-1 font-bold text-[var(--ink)] hover:text-[var(--accent)] min-w-0"
          >
            <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{prev.title}</span>
          </button>
          <span className="text-[var(--muted)] tabular-nums shrink-0 text-[9.5px]">
            {String(idx + 1).padStart(2, "0")} /{" "}
            {String(MOCK_PROJECTS.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => onSelectProject(next)}
            className="swiss-btn inline-flex items-center gap-1 font-bold text-[var(--ink)] hover:text-[var(--accent)] min-w-0"
          >
            <span className="truncate">{next.title}</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      )}
    </div>
  );
}
