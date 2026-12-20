"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, PenSquare } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioContext";
import { GitHubStatsSection } from "@/components/GitHubStatsSection";
import { QuickContactSection } from "@/components/QuickContactSection";

export default function HomePage() {
  const { homeData, projects, isAdmin, openEditHome } = usePortfolio();
  const completedProjects = projects.filter(
    (p) => Number(p.progress) === 100
  ).length;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="border border-raw-border bg-raw-panel">
        <div className="px-4 py-2.5 border-b border-raw-border bg-raw-bg flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider">
          <span className="font-bold text-raw-paper flex items-center gap-2">
            <span className="w-2 h-2 bg-raw-accent inline-block" />
            00 // OVERVIEW
          </span>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-raw-muted">
              {completedProjects}/{projects.length} SHIPPED
            </span>
            {isAdmin && (
              <button
                type="button"
                onClick={openEditHome}
                className="btn-tactile px-2 py-0.5 border border-raw-border bg-raw-panel hover:border-raw-paper text-raw-paper font-bold inline-flex items-center gap-1"
              >
                <PenSquare className="w-3 h-3" />
                EDIT
              </button>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-4">
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-raw-paper leading-tight">
            {homeData.title}
          </h2>
          <p className="text-sm sm:text-base text-raw-muted leading-relaxed whitespace-pre-line max-w-2xl">
            {homeData.intro}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2 font-mono text-[11px]">
            <Link
              href="/projects"
              className="btn-tactile px-4 py-2 bg-raw-paper text-raw-bg font-black uppercase tracking-wider inline-flex items-center gap-2"
            >
              VIEW PROJECTS
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/about"
              className="btn-tactile px-4 py-2 border border-raw-border bg-raw-bg hover:border-raw-paper text-raw-paper font-bold uppercase tracking-wider inline-flex items-center gap-2"
            >
              ABOUT ME
            </Link>
          </div>
        </div>
      </section>

      {/* GitHub Live Stats */}
      <GitHubStatsSection username={homeData.githubUsername || "theesirichai"} />

      {/* Quick Contact (Firestore Inbox) */}
      <QuickContactSection />
    </div>
  );
}
