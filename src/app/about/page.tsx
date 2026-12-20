"use client";

import React from "react";
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Layers,
  PenSquare,
  Server,
  Terminal,
} from "lucide-react";
import { usePortfolio } from "@/components/PortfolioContext";

function parseLines(text: string): string[] {
  return String(text || "")
    .split("\n")
    .map((l) => l.trim().replace(/^[•\-]\s*/, ""))
    .filter(Boolean);
}

function getCatIcon(cat: string) {
  const c = cat.toLowerCase();
  if (c.includes("front") || c.includes("ui") || c.includes("web"))
    return Code2;
  if (
    c.includes("back") ||
    c.includes("cloud") ||
    c.includes("api") ||
    c.includes("server")
  )
    return Server;
  if (
    c.includes("infra") ||
    c.includes("devops") ||
    c.includes("docker") ||
    c.includes("linux")
  )
    return Terminal;
  if (c.includes("data") || c.includes("db") || c.includes("sql"))
    return Database;
  if (c.includes("ai") || c.includes("ml")) return Brain;
  if (c.includes("system") || c.includes("tool") || c.includes("arch"))
    return Cpu;
  return Layers;
}

export default function AboutPage() {
  const { aboutData, isAdmin, openEditAbout } = usePortfolio();

  const eduItems = parseLines(aboutData.education);
  const hobbyItems = parseLines(aboutData.hobbies);
  const techLines = parseLines(aboutData.techStack);

  return (
    <div className="space-y-5">
      {/* Intro */}
      <section className="border border-raw-border bg-raw-panel">
        <div className="px-4 py-2.5 border-b border-raw-border bg-raw-bg flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider">
          <span className="font-bold text-raw-paper flex items-center gap-2">
            <span className="w-2 h-2 bg-raw-accent inline-block" />
            ABOUT // PROFILE
          </span>
          {isAdmin && (
            <button
              type="button"
              onClick={openEditAbout}
              className="btn-tactile px-2.5 py-1 bg-raw-paper text-raw-bg font-black inline-flex items-center gap-1"
            >
              <PenSquare className="w-3 h-3" />
              EDIT ABOUT
            </button>
          )}
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <h2 className="text-2xl font-black text-raw-paper tracking-tight">
            About Me
          </h2>
          <p className="text-sm sm:text-base text-raw-paper/90 leading-relaxed whitespace-pre-line">
            {aboutData.intro}
          </p>

          {aboutData.images && aboutData.images.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {aboutData.images.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`About ${idx + 1}`}
                  className="w-full max-h-[360px] object-cover border border-raw-border bg-raw-bg"
                  loading="lazy"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Education */}
      <section className="border border-raw-border bg-raw-panel">
        <div className="px-4 py-2 border-b border-raw-border bg-raw-bg font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-raw-paper">
          01 // EDUCATION
        </div>
        <ul className="divide-y divide-raw-border">
          {eduItems.map((item, idx) => (
            <li
              key={idx}
              className="px-5 py-3 text-sm text-raw-paper/90 flex items-baseline gap-3"
            >
              <span className="font-mono text-[10px] text-raw-accent font-bold">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Tech Stack Matrix */}
      <section className="border border-raw-border bg-raw-panel">
        <div className="px-4 py-2 border-b border-raw-border bg-raw-bg font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-raw-paper">
          02 // INTERESTS &amp; TECH STACK
        </div>
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          {techLines.map((line, idx) => {
            const colon = line.indexOf(":");
            if (colon === -1) {
              return (
                <div
                  key={idx}
                  className="md:col-span-2 border border-raw-border bg-raw-bg p-3.5 text-sm text-raw-paper"
                >
                  {line}
                </div>
              );
            }
            const cat = line.slice(0, colon).trim();
            const items = line
              .slice(colon + 1)
              .split(",")
              .map((i) => i.trim())
              .filter(Boolean);
            const Icon = getCatIcon(cat);
            return (
              <div
                key={idx}
                className="border border-raw-border bg-raw-bg p-4 space-y-3"
              >
                <div className="flex items-center gap-2 pb-2 border-b border-raw-border font-mono text-[11px] font-black uppercase tracking-wider text-raw-paper">
                  <Icon className="w-3.5 h-3.5 text-raw-accent" />
                  <span>{cat}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-1 border border-raw-border bg-raw-panel font-mono text-[11px] text-raw-paper"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Hobbies */}
      <section className="border border-raw-border bg-raw-panel">
        <div className="px-4 py-2 border-b border-raw-border bg-raw-bg font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-raw-paper">
          03 // HOBBIES
        </div>
        <ul className="divide-y divide-raw-border">
          {hobbyItems.map((item, idx) => (
            <li
              key={idx}
              className="px-5 py-3 text-sm text-raw-paper/90 flex items-baseline gap-3"
            >
              <span className="font-mono text-[10px] text-raw-accent font-bold">
                —
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
