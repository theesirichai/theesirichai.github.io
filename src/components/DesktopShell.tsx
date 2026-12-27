"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { User } from "firebase/auth";
import {
  isAdminEmail,
  loginWithEmail,
  loginWithGoogle,
  logoutUser,
  removeContactMessage,
  saveNotesConfig,
  saveNowConfig,
  sendContactMessage,
  subscribeAuth,
  subscribeMessages,
  subscribeNotesConfig,
  subscribeNowConfig,
} from "@/lib/firebase";
import {
  INITIAL_NOTES,
  INITIAL_NOW,
  MOCK_PROJECTS,
  type FieldNote,
  type MockProject,
  type NowState,
  type SavedMessage,
  type WindowId,
} from "@/data/mock";
import {
  BrandMark,
  DiscDeckIcon,
  DiskIcon,
  DocIcon,
  FolderIcon,
  MailIcon,
  ManifestoBadgeIcon,
  NoteIcon,
  TrashIcon,
} from "./OsIcons";
import { MobileWindowCard, OsWindow } from "./OsWindow";
import { TapeDeckView } from "./TapeDeckView";
import {
  AboutView,
  ArchiveView,
  ContactView,
  ManifestoView,
  NotesView,
  NowView,
  ProjectDetailView,
  ProjectsView,
  WelcomeView,
} from "./WindowViews";

interface WindowState {
  open: boolean;
  minimized: boolean;
  x: number;
  y: number;
  w: number;
  h?: number;
  z: number;
}

const NAV_ITEMS: { id: WindowId; code: string; label: string }[] = [
  { id: "welcome", code: "00", label: "Overview" },
  { id: "projects", code: "01", label: "Projects" },
  { id: "now", code: "02", label: "Now" },
  { id: "about", code: "03", label: "Profile" },
  { id: "notes", code: "04", label: "Notes" },
  { id: "contact", code: "05", label: "Connect" },
  { id: "archive", code: "06", label: "Archive" },
  { id: "music", code: "07", label: "Tape Deck" },
  { id: "manifesto", code: "D0", label: "Draft 00" },
];

const STORAGE_KEYS = {
  now: "thee-index-now-v3",
  notes: "thee-index-notes-v3",
  messages: "thee-index-messages-v3",
};

const INITIAL_WINDOWS: Record<WindowId, WindowState> = {
  welcome: { open: false, minimized: false, x: 48, y: 64, w: 440, z: 2 },
  projects: { open: true, minimized: false, x: 28, y: 58, w: 630, h: 520, z: 5 },
  now: { open: true, minimized: false, x: 690, y: 58, w: 385, z: 4 },
  notes: { open: true, minimized: false, x: 690, y: 318, w: 385, h: 330, z: 6 },
  about: { open: false, minimized: false, x: 220, y: 120, w: 580, h: 470, z: 3 },
  contact: { open: false, minimized: false, x: 290, y: 138, w: 440, z: 3 },
  archive: { open: false, minimized: false, x: 180, y: 110, w: 460, h: 340, z: 3 },
  music: { open: false, minimized: false, x: 210, y: 92, w: 420, h: 430, z: 7 },
  manifesto: { open: false, minimized: false, x: 250, y: 100, w: 430, h: 410, z: 7 },
  projectDetail: { open: false, minimized: false, x: 250, y: 88, w: 500, h: 520, z: 7 },
};

export function DesktopShell() {
  const [windows, setWindows] = useState<Record<WindowId, WindowState>>(INITIAL_WINDOWS);
  const [topZ, setTopZ] = useState(10);
  const [activeId, setActiveId] = useState<WindowId>("projects");
  const [selectedProject, setSelectedProject] = useState<MockProject>(MOCK_PROJECTS[0]);
  const [nowState, setNowState] = useState<NowState>(INITIAL_NOW);
  const [notes, setNotes] = useState<FieldNote[]>(INITIAL_NOTES);
  const [messages, setMessages] = useState<SavedMessage[]>([]);
  const [clock, setClock] = useState("2026-12-27 · 17:33 ICT");
  const [hashReady, setHashReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const isAdmin = Boolean(user && isAdminEmail(user.email));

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
              projectDetail: { ...prev.projectDetail, open: true, minimized: false, z: nz },
            }));
            return nz;
          });
          if (window.innerWidth < 768) {
            setTimeout(() => {
              document.getElementById("m-detail")?.scrollIntoView({ behavior: "smooth", block: "start" });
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
            document.getElementById(`m-${wid}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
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

  // Sync active window -> URL hash & browser title (only AFTER initial hash hydration!)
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

  // Subscribe to Firebase Auth & public live Now / Field Notes
  useEffect(() => {
    const unsubAuth = subscribeAuth((u) => setUser(u));
    const unsubNow = subscribeNowConfig((data) => setNowState(data));
    const unsubNotes = subscribeNotesConfig((data) => setNotes(data));
    return () => {
      unsubAuth();
      unsubNow();
      unsubNotes();
    };
  }, []);

  // Subscribe to real Firestore Inbox only when signed in as Admin
  useEffect(() => {
    if (!isAdmin) {
      setMessages([]);
      return;
    }
    const unsubMsgs = subscribeMessages((list) => setMessages(list));
    return () => unsubMsgs();
  }, [isAdmin]);

  // Live Bangkok ICT clock
  useEffect(() => {
    const tick = () => {
      try {
        const now = new Date();
        const d = new Intl.DateTimeFormat("en-CA", {
          timeZone: "Asia/Bangkok",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).format(now);
        const t = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Bangkok",
          hour: "2-digit",
          minute: "2-digit",
        }).format(now);
        setClock(`${d} · ${t} ICT`);
      } catch {
        setClock("2026-12-27 · 17:33 ICT");
      }
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  // Smart initial placement based on viewport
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
        return { ...prev, [activeId]: { ...prev[activeId], open: false, minimized: false } };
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

  const handleSaveNow = async (next: NowState) => {
    setNowState(next);
    await saveNowConfig(next);
  };

  const handleAddNote = async (
    input: Omit<FieldNote, "id" | "date" | "custom">
  ) => {
    const entry: FieldNote = {
      id: `note-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      custom: true,
      ...input,
    };
    const next = [entry, ...notes];
    setNotes(next);
    await saveNotesConfig(next);
  };

  const handleDeleteNote = async (id: string) => {
    const next = notes.filter((n) => n.id !== id);
    setNotes(next);
    await saveNotesConfig(next);
  };

  const handleSendMessage = async (
    input: Omit<SavedMessage, "id" | "createdAt">
  ) => {
    await sendContactMessage(input);
  };

  const handleDeleteMessage = async (id: string) => {
    await removeContactMessage(id);
  };

  const resetDesk = () => {
    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    setWindows({
      ...INITIAL_WINDOWS,
      projects: { ...INITIAL_WINDOWS.projects, x: 26, y: 56, open: true, minimized: false },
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

  const desktopIcons: { id: WindowId; label: string; icon: React.ReactNode }[] = [
    { id: "welcome", label: "Overview", icon: <DiskIcon /> },
    { id: "projects", label: "Projects", icon: <FolderIcon /> },
    { id: "now", label: "Now Index", icon: <FolderIcon pulse /> },
    { id: "about", label: "Profile", icon: <DocIcon /> },
    { id: "notes", label: "Field Notes", icon: <NoteIcon /> },
    { id: "contact", label: "Connect", icon: <MailIcon /> },
    { id: "music", label: "Tape Deck", icon: <DiscDeckIcon /> },
    { id: "manifesto", label: "Draft 00", icon: <ManifestoBadgeIcon /> },
    { id: "archive", label: "Archive", icon: <TrashIcon /> },
  ];

  const taskbarItems: { id: WindowId; code: string; label: string }[] = [
    ...NAV_ITEMS,
    { id: "projectDetail", code: "IN", label: selectedProject.title },
  ];
  const openList = taskbarItems.filter((n) => windows[n.id].open);

  return (
    <div className="min-h-screen md:h-screen w-full swiss-desk-bg relative md:overflow-hidden flex flex-col">
      {/* Top Classic Menu Bar */}
      <header className="sticky md:fixed top-0 left-0 right-0 h-9 bg-[var(--win)] border-b-[1.75px] border-[var(--border)] px-3 flex items-center justify-between gap-2 z-[900] font-mono text-[11px]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => focusWindow("welcome")}
            className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.06em] text-[var(--ink)]"
          >
            <BrandMark className="w-4 h-4" />
            <span>THEE LABS</span>
          </button>

          <span className="hidden sm:inline-block h-4 w-[1.5px] bg-[var(--border-soft)]" />

          <span className="hidden sm:inline font-mono text-[10px] text-[var(--muted)] uppercase tracking-[0.06em]">
            KHON KAEN, TH
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={resetDesk}
            className="hidden md:inline-flex swiss-btn items-center gap-1 px-2 py-0.5 border-[1.5px] border-[var(--border)] bg-[var(--win)] text-[10px] font-bold uppercase"
          >
            <RotateCcw className="w-2.5 h-2.5" />
            Reset
          </button>
          <span className="text-[10.5px] font-bold tabular-nums text-[var(--ink)]">
            {clock}
          </span>
        </div>
      </header>

      {/* Right-Side Classic Tactile Desktop Icons (Desktop) */}
      <nav
        aria-label="Desktop shortcuts"
        className="hidden md:flex flex-col items-center gap-3.5 fixed right-4 top-14 z-[10]"
      >
        {desktopIcons.map((item) => {
          const w = windows[item.id];
          const isFocused = w.open && !w.minimized && activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => focusWindow(item.id)}
              className="swiss-btn group flex flex-col items-center gap-1 w-20 text-[var(--ink)]"
            >
              <div className="p-0.5">{item.icon}</div>
              <span
                className={`font-mono text-[9.5px] font-bold px-1.5 py-0.5 leading-none border-[1.5px] ${
                  isFocused
                    ? "bg-[var(--ink)] text-[var(--win)] border-[var(--border)]"
                    : "bg-[var(--win)] text-[var(--ink)] border-[var(--border)] group-hover:bg-[var(--ink)] group-hover:text-[var(--win)]"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Desktop Draggable & Resizable Windows */}
      <main className="hidden md:block flex-1 relative">
        {windows.welcome.open && !windows.welcome.minimized && (
          <OsWindow
            code="00"
            title="Overview"
            x={windows.welcome.x}
            y={windows.welcome.y}
            width={windows.welcome.w}
            height={windows.welcome.h}
            zIndex={windows.welcome.z}
            isActive={activeId === "welcome"}
            onFocus={() => focusWindow("welcome")}
            onMinimize={() => minimizeWindow("welcome")}
            onClose={() => closeWindow("welcome")}
            onMove={(x, y) => moveWindow("welcome", x, y)}
            onResize={(w, h) => resizeWindow("welcome", w, h)}
          >
            <WelcomeView nowStatus={nowState.status} onOpenWindow={focusWindow} />
          </OsWindow>
        )}

        {windows.projects.open && !windows.projects.minimized && (
          <OsWindow
            code="01"
            title="Projects"
            x={windows.projects.x}
            y={windows.projects.y}
            width={windows.projects.w}
            height={windows.projects.h}
            minWidth={460}
            minHeight={280}
            zIndex={windows.projects.z}
            isActive={activeId === "projects"}
            onFocus={() => focusWindow("projects")}
            onMinimize={() => minimizeWindow("projects")}
            onClose={() => closeWindow("projects")}
            onMove={(x, y) => moveWindow("projects", x, y)}
            onResize={(w, h) => resizeWindow("projects", w, h)}
          >
            <ProjectsView
              onSelectProject={openProjectDetail}
              onOpenContact={() => focusWindow("contact")}
            />
          </OsWindow>
        )}

        {windows.now.open && !windows.now.minimized && (
          <OsWindow
            code="02"
            title="Now — Live Index"
            x={windows.now.x}
            y={windows.now.y}
            width={windows.now.w}
            height={windows.now.h}
            zIndex={windows.now.z}
            isActive={activeId === "now"}
            onFocus={() => focusWindow("now")}
            onMinimize={() => minimizeWindow("now")}
            onClose={() => closeWindow("now")}
            onMove={(x, y) => moveWindow("now", x, y)}
            onResize={(w, h) => resizeWindow("now", w, h)}
          >
            <NowView
              nowState={nowState}
              isAdmin={isAdmin}
              onSaveNow={handleSaveNow}
            />
          </OsWindow>
        )}

        {windows.about.open && !windows.about.minimized && (
          <OsWindow
            code="03"
            title="Profile"
            x={windows.about.x}
            y={windows.about.y}
            width={windows.about.w}
            height={windows.about.h}
            minWidth={420}
            zIndex={windows.about.z}
            isActive={activeId === "about"}
            onFocus={() => focusWindow("about")}
            onMinimize={() => minimizeWindow("about")}
            onClose={() => closeWindow("about")}
            onMove={(x, y) => moveWindow("about", x, y)}
            onResize={(w, h) => resizeWindow("about", w, h)}
          >
            <AboutView
              onOpenProjects={() => focusWindow("projects")}
              onOpenContact={() => focusWindow("contact")}
            />
          </OsWindow>
        )}

        {windows.notes.open && !windows.notes.minimized && (
          <OsWindow
            code="04"
            title="Field Notes"
            x={windows.notes.x}
            y={windows.notes.y}
            width={windows.notes.w}
            height={windows.notes.h}
            zIndex={windows.notes.z}
            isActive={activeId === "notes"}
            onFocus={() => focusWindow("notes")}
            onMinimize={() => minimizeWindow("notes")}
            onClose={() => closeWindow("notes")}
            onMove={(x, y) => moveWindow("notes", x, y)}
            onResize={(w, h) => resizeWindow("notes", w, h)}
          >
            <NotesView
              notes={notes}
              isAdmin={isAdmin}
              onAddNote={handleAddNote}
              onDeleteNote={handleDeleteNote}
            />
          </OsWindow>
        )}

        {windows.contact.open && !windows.contact.minimized && (
          <OsWindow
            code="05"
            title="Connect & Inbox"
            x={windows.contact.x}
            y={windows.contact.y}
            width={windows.contact.w}
            height={windows.contact.h}
            zIndex={windows.contact.z}
            isActive={activeId === "contact"}
            onFocus={() => focusWindow("contact")}
            onMinimize={() => minimizeWindow("contact")}
            onClose={() => closeWindow("contact")}
            onMove={(x, y) => moveWindow("contact", x, y)}
            onResize={(w, h) => resizeWindow("contact", w, h)}
          >
            <ContactView
              messages={messages}
              isAdmin={isAdmin}
              adminEmail={user?.email}
              onSendMessage={handleSendMessage}
              onDeleteMessage={handleDeleteMessage}
              onLoginGoogle={async () => {
                await loginWithGoogle();
              }}
              onLoginEmail={async (e, p) => {
                await loginWithEmail(e, p);
              }}
              onLogout={logoutUser}
            />
          </OsWindow>
        )}

        {windows.archive.open && !windows.archive.minimized && (
          <OsWindow
            code="06"
            title="Archive"
            x={windows.archive.x}
            y={windows.archive.y}
            width={windows.archive.w}
            height={windows.archive.h}
            zIndex={windows.archive.z}
            isActive={activeId === "archive"}
            onFocus={() => focusWindow("archive")}
            onMinimize={() => minimizeWindow("archive")}
            onClose={() => closeWindow("archive")}
            onMove={(x, y) => moveWindow("archive", x, y)}
            onResize={(w, h) => resizeWindow("archive", w, h)}
          >
            <ArchiveView />
          </OsWindow>
        )}

        {windows.music.open && !windows.music.minimized && (
          <OsWindow
            code="07"
            title="Tape Deck"
            x={windows.music.x}
            y={windows.music.y}
            width={windows.music.w}
            height={windows.music.h}
            minWidth={340}
            minHeight={280}
            zIndex={windows.music.z}
            isActive={activeId === "music"}
            onFocus={() => focusWindow("music")}
            onMinimize={() => minimizeWindow("music")}
            onClose={() => closeWindow("music")}
            onMove={(x, y) => moveWindow("music", x, y)}
            onResize={(w, h) => resizeWindow("music", w, h)}
          >
            <TapeDeckView />
          </OsWindow>
        )}

        {windows.manifesto.open && !windows.manifesto.minimized && (
          <OsWindow
            code="D0"
            title="Draft 00 — Manifesto"
            x={windows.manifesto.x}
            y={windows.manifesto.y}
            width={windows.manifesto.w}
            height={windows.manifesto.h}
            zIndex={windows.manifesto.z}
            isActive={activeId === "manifesto"}
            onFocus={() => focusWindow("manifesto")}
            onMinimize={() => minimizeWindow("manifesto")}
            onClose={() => closeWindow("manifesto")}
            onMove={(x, y) => moveWindow("manifesto", x, y)}
            onResize={(w, h) => resizeWindow("manifesto", w, h)}
          >
            <ManifestoView />
          </OsWindow>
        )}

        {windows.projectDetail.open && !windows.projectDetail.minimized && (
          <OsWindow
            code="IN"
            title={selectedProject.title}
            x={windows.projectDetail.x}
            y={windows.projectDetail.y}
            width={windows.projectDetail.w}
            height={windows.projectDetail.h}
            zIndex={windows.projectDetail.z}
            isActive={activeId === "projectDetail"}
            onFocus={() => focusWindow("projectDetail")}
            onMinimize={() => minimizeWindow("projectDetail")}
            onClose={() => closeWindow("projectDetail")}
            onMove={(x, y) => moveWindow("projectDetail", x, y)}
            onResize={(w, h) => resizeWindow("projectDetail", w, h)}
          >
            <ProjectDetailView project={selectedProject} />
          </OsWindow>
        )}
      </main>

      {/* Mobile Stacked View (subtle dithered frame peeks around cards) */}
      <main className="md:hidden px-2.5 py-3 space-y-3.5">
        <MobileWindowCard code="00" title="Overview">
          <WelcomeView
            nowStatus={nowState.status}
            onOpenWindow={(id) => {
              document
                .getElementById(`m-${id}`)
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          />
        </MobileWindowCard>

        <div id="m-now">
          <MobileWindowCard code="02" title="Now — Live Index">
            <NowView
              nowState={nowState}
              isAdmin={isAdmin}
              onSaveNow={handleSaveNow}
            />
          </MobileWindowCard>
        </div>

        <div id="m-projects">
          <MobileWindowCard code="01" title="Projects">
            <ProjectsView
              onSelectProject={(p) => {
                setSelectedProject(p);
                document
                  .getElementById("m-detail")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              onOpenContact={() => {
                document
                  .getElementById("m-contact")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            />
          </MobileWindowCard>
        </div>

        <div id="m-detail">
          <MobileWindowCard code="IN" title={selectedProject.title}>
            <ProjectDetailView project={selectedProject} />
          </MobileWindowCard>
        </div>

        <div id="m-notes">
          <MobileWindowCard code="04" title="Field Notes">
            <NotesView
              notes={notes}
              isAdmin={isAdmin}
              onAddNote={handleAddNote}
              onDeleteNote={handleDeleteNote}
            />
          </MobileWindowCard>
        </div>

        <MobileWindowCard code="03" title="Profile">
          <AboutView
            onOpenProjects={() => {
              document
                .getElementById("m-projects")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            onOpenContact={() => {
              document
                .getElementById("m-contact")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          />
        </MobileWindowCard>

        <div id="m-contact">
          <MobileWindowCard code="05" title="Connect & Inbox">
            <ContactView
              messages={messages}
              isAdmin={isAdmin}
              adminEmail={user?.email}
              onSendMessage={handleSendMessage}
              onDeleteMessage={handleDeleteMessage}
              onLoginGoogle={async () => {
                await loginWithGoogle();
              }}
              onLoginEmail={async (e, p) => {
                await loginWithEmail(e, p);
              }}
              onLogout={logoutUser}
            />
          </MobileWindowCard>
        </div>

        <div id="m-music">
          <MobileWindowCard code="07" title="Tape Deck">
            <TapeDeckView />
          </MobileWindowCard>
        </div>

        <div id="m-manifesto">
          <MobileWindowCard code="D0" title="Draft 00 — Manifesto">
            <ManifestoView />
          </MobileWindowCard>
        </div>

        <div id="m-archive">
          <MobileWindowCard code="06" title="Archive">
            <ArchiveView />
          </MobileWindowCard>
        </div>
      </main>

      {/* Bottom Taskbar (Open / Minimize / Restore windows) */}
      <footer className="hidden md:flex fixed bottom-0 left-0 right-0 h-9 bg-[var(--win)] border-t-[1.75px] border-[var(--border)] px-3 items-center justify-between z-[900] font-mono text-[10px]">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <span className="text-[var(--muted)] uppercase tracking-[0.06em] pr-1 font-bold">
            Windows:
          </span>
          {openList.length === 0 ? (
            <span className="text-[var(--muted)]">
              All closed — click an icon on the right to open
            </span>
          ) : (
            openList.map((item) => {
              const win = windows[item.id];
              const isFocused = !win.minimized && activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleFromBar(item.id)}
                  className={`swiss-btn px-2.5 py-0.5 border-[1.5px] border-[var(--border)] font-bold uppercase tracking-[0.04em] ${
                    isFocused
                      ? "bg-[var(--ink)] text-[var(--win)]"
                      : win.minimized
                      ? "bg-[var(--win-alt)] text-[var(--muted)] border-dashed"
                      : "bg-[var(--win)] text-[var(--ink)]"
                  }`}
                >
                  {item.code} {item.label}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center gap-3 text-[var(--muted)] tabular-nums shrink-0 pl-3">
          <span>DRAG · RESIZE · ESC</span>
          <button
            type="button"
            onClick={() => focusWindow("contact")}
            className="swiss-btn px-1.5 py-0.5 border border-[var(--border-soft)] hover:border-[var(--ink)] font-bold uppercase text-[9.5px] text-[var(--ink)]"
          >
            {isAdmin ? "ADMIN ON" : "ADMIN"}
          </button>
        </div>
      </footer>
    </div>
  );
}
