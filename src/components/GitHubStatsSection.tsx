"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Folder, GitFork, Star } from "lucide-react";
import type { GitHubDataCache, GitHubRepoSummary } from "@/types/portfolio";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572a5",
  Shell: "#89e051",
  Rust: "#dea584",
  Go: "#00add8",
  C: "#555555",
  "C++": "#f34b7d",
};

export function GitHubStatsSection({ username }: { username: string }) {
  const [data, setData] = useState<GitHubDataCache | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const cleanUser = (username || "theesirichai").trim();
    const cacheKey = `portweb_gh_v2_${cleanUser}`;
    let cancelled = false;

    const load = async () => {
      try {
        const raw = sessionStorage.getItem(cacheKey);
        if (raw) {
          const parsed = JSON.parse(raw) as GitHubDataCache;
          if (Date.now() - parsed.timestamp < 15 * 60 * 1000) {
            if (!cancelled) setData(parsed);
            return;
          }
        }
      } catch {
        // ignore storage errors
      }

      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(
              cleanUser
            )}/repos?sort=updated&per_page=6`
          ),
        ]);
        if (!uRes.ok || !rRes.ok) throw new Error("GitHub API error");
        const userJson = (await uRes.json()) as { public_repos?: number };
        const reposJson = (await rRes.json()) as GitHubRepoSummary[];
        const totalStars = reposJson.reduce(
          (sum, r) => sum + (r.stargazers_count || 0),
          0
        );
        const next: GitHubDataCache = {
          publicRepos: userJson.public_repos ?? reposJson.length,
          totalStars,
          repos: reposJson.slice(0, 6),
          timestamp: Date.now(),
        };
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify(next));
        } catch {
          // ignore
        }
        if (!cancelled) {
          setData(next);
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  const cleanUser = (username || "theesirichai").trim();

  return (
    <section className="border border-raw-border bg-raw-panel">
      <div className="px-4 py-2.5 border-b border-raw-border bg-raw-bg flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider">
        <span className="font-bold text-raw-paper flex items-center gap-2">
          <span className="w-2 h-2 bg-raw-accent inline-block" />
          01 // GITHUB TELEMETRY
        </span>
        <a
          href={`https://github.com/${encodeURIComponent(cleanUser)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-raw-muted hover:text-raw-paper inline-flex items-center gap-1"
        >
          @{cleanUser}
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-3 border-b border-raw-border font-mono">
        <div className="p-3.5 border-r border-raw-border">
          <span className="block text-[10px] text-raw-muted uppercase tracking-wider">
            PUBLIC REPOS
          </span>
          <span className="text-lg sm:text-xl font-black text-raw-paper tabular-nums">
            {data ? data.publicRepos : failed ? "—" : "..."}
          </span>
        </div>
        <div className="p-3.5 border-r border-raw-border">
          <span className="block text-[10px] text-raw-muted uppercase tracking-wider">
            STARS
          </span>
          <span className="text-lg sm:text-xl font-black text-raw-paper tabular-nums">
            {data ? data.totalStars : failed ? "—" : "..."}
          </span>
        </div>
        <div className="p-3.5">
          <span className="block text-[10px] text-raw-muted uppercase tracking-wider">
            STATUS
          </span>
          <span className="text-xs sm:text-sm font-black text-raw-accent uppercase">
            ACTIVE
          </span>
        </div>
      </div>

      {/* Repo Grid */}
      <div className="p-4">
        {!data && !failed && (
          <p className="font-mono text-xs text-raw-muted">
            LOADING GITHUB REPOSITORIES...
          </p>
        )}

        {failed && (
          <p className="font-mono text-xs text-raw-muted">
            ไม่สามารถดึงข้อมูลจาก GitHub API ได้ชั่วคราว —{" "}
            <a
              href={`https://github.com/${encodeURIComponent(cleanUser)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-raw-accent underline"
            >
              เปิดดู @{cleanUser} ↗
            </a>
          </p>
        )}

        {data && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.repos.map((repo) => {
              const lang = repo.language || "Other";
              const dotColor = LANG_COLORS[lang] || "#848078";
              return (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile border border-raw-border bg-raw-bg hover:border-raw-paper p-3.5 flex flex-col justify-between gap-3 group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-raw-paper truncate inline-flex items-center gap-1.5">
                        <Folder className="w-3.5 h-3.5 text-raw-accent shrink-0" />
                        <span className="truncate">{repo.name}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-raw-muted group-hover:text-raw-accent shrink-0" />
                    </div>
                    <p className="text-xs text-raw-muted line-clamp-2 leading-relaxed">
                      {repo.description || "No description provided."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-raw-border/70 font-mono text-[10px] text-raw-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full inline-block"
                        style={{ backgroundColor: dotColor }}
                      />
                      {lang}
                    </span>
                    <span className="inline-flex items-center gap-3">
                      {repo.stargazers_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          {repo.stargazers_count}
                        </span>
                      )}
                      {repo.forks_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="w-3 h-3" />
                          {repo.forks_count}
                        </span>
                      )}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
