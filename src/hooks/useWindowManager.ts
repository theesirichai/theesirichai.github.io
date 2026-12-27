"use client";

import { useEffect, useState } from "react";
import { INITIAL_WINDOWS, NAV_ITEMS } from "@/data/defaults";
import { MOCK_PROJECTS } from "@/data/projects";
import type { MockProject, WindowId, WindowState } from "@/types/lab";

export function useWindowManager() {
  const [windows, setWindows] = useState<Record<WindowId, WindowState>>(INITIAL_WINDOWS);
  const [topZ, setTopZ] = useState(10);
  const [activeId, setActiveId] = useState<WindowId>("projects");
  const [selectedProject, setSelectedProject] = useState<MockProject>(MOCK_PROJECTS[0]);
  const [hashReady, setHashReady] = useState(false);

  // Open deep-linked window from URL hash on initial load / back-forward
  useEffect(() => {
    const applyHash = (isInitial: boolean) => {
      const raw = window.location.hash.replace(/^#/, "");
      if (!raw) {
        if (isInitial) setHashReady(true);
        return;
      }

      if (raw.startsWith("project/")) {
        const pid = raw.slice(8);
        const found = MOCK_PROJECTS.find((p) => p.id === pid);
        if (found) {
          setSelectedProject(found);
          setActiveId("projectDetail");
          setTopZ((z) => {
            const nz = z + 1;
            setWindows((prev) => ({
              ...prev,
              projectDetail: {
                ...prev.projectDetail,
                open: true,
                minimized: false,
                z: nz,
              },
            }));
            return nz;
          });
          if (window.innerWidth < 768) {
            setTimeout(() => {
              document
                .getElementById("m-detail")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 80);
          }
        }
        if (isInitial) setHashReady(true);
        return;
      }

      if (raw in INITIAL_WINDOWS) {
        const wid = raw as WindowId;
        setActiveId(wid);
        setTopZ((z) => {
          const nz = z + 1;
          setWindows((prev) => ({
            ...prev,
            [wid]: { ...prev[wid], open: true, minimized: false, z: nz },
          }));
          return nz;
        });
        if (window.innerWidth < 768) {
          setTimeout(() => {
            document
              .getElementById(`m-${wid}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 80);
        }
      }

      if (isInitial) setHashReady(true);
    };

    applyHash(true);
    const onHashChange = () => applyHash(false);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Sync active window -> URL hash & browser title (after initial hash hydration)
  useEffect(() => {
    if (!hashReady) return;
    const win = windows[activeId];
    if (!win?.open || win?.minimized) return;
    const hash =
      activeId === "projectDetail"
        ? `#project/${selectedProject.id}`
        : `#${activeId}`;
    const label =
      activeId === "projectDetail"
        ? selectedProject.title
        : NAV_ITEMS.find((n) => n.id === activeId)?.label || "Desk";
    document.title = `${label} — THEE LABS`;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash);
    }
  }, [hashReady, activeId, windows, selectedProject]);

  // Responsive initial tile placement
  useEffect(() => {
    const vw = window.innerWidth;
    if (vw < 768) return;
    setWindows((prev) => ({
      ...prev,
      projects: { ...prev.projects, x: 26, y: 56, open: true, minimized: false },
      now: {
        ...prev.now,
        x: Math.max(26, Math.min(vw - 505, 682)),
        y: 56,
        open: vw >= 1024,
        minimized: false,
      },
      notes: {
        ...prev.notes,
        x: Math.max(26, Math.min(vw - 505, 682)),
        y: 318,
        open: vw >= 1160,
        minimized: false,
      },
    }));
  }, []);

  // Escape closes active window
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement
      ) {
        return;
      }
      setWindows((prev) => {
        if (!prev[activeId]?.open || prev[activeId]?.minimized) return prev;
        return {
          ...prev,
          [activeId]: { ...prev[activeId], open: false, minimized: false },
        };
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId]);

  const focusWindow = (id: WindowId) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setActiveId(id);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: true, minimized: false, z: nextZ },
    }));
  };

  const minimizeWindow = (id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], minimized: true },
    }));
  };

  const closeWindow = (id: WindowId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], open: false, minimized: false },
    }));
  };

  const moveWindow = (id: WindowId, x: number, y: number) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], x, y },
    }));
  };

  const resizeWindow = (id: WindowId, w: number, h: number) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], w, h },
    }));
  };

  const toggleFromBar = (id: WindowId) => {
    const win = windows[id];
    if (win.open && !win.minimized && activeId === id) {
      minimizeWindow(id);
    } else {
      focusWindow(id);
    }
  };

  const openProjectDetail = (project: MockProject) => {
    setSelectedProject(project);
    focusWindow("projectDetail");
  };

  const resetDesk = () => {
    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    setWindows({
      ...INITIAL_WINDOWS,
      projects: {
        ...INITIAL_WINDOWS.projects,
        x: 26,
        y: 56,
        open: true,
        minimized: false,
      },
      now: {
        ...INITIAL_WINDOWS.now,
        x: Math.max(26, Math.min(vw - 505, 682)),
        y: 56,
        open: vw >= 1024,
        minimized: false,
      },
      notes: {
        ...INITIAL_WINDOWS.notes,
        x: Math.max(26, Math.min(vw - 505, 682)),
        y: 318,
        open: vw >= 1160,
        minimized: false,
      },
    });
    setActiveId("projects");
  };

  return {
    windows,
    activeId,
    selectedProject,
    setSelectedProject,
    focusWindow,
    minimizeWindow,
    closeWindow,
    moveWindow,
    resizeWindow,
    toggleFromBar,
    openProjectDetail,
    resetDesk,
  };
}
