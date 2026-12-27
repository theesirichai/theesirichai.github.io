"use client";

import React, { useEffect, useState } from "react";
import type { User } from "firebase/auth";
import { NAV_ITEMS } from "@/data/defaults";
import { useBangkokClock } from "@/hooks/useBangkokClock";
import { useWindowManager } from "@/hooks/useWindowManager";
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
import { INITIAL_NOTES, INITIAL_NOW } from "@/data/defaults";
import type { FieldNote, NowState, SavedMessage } from "@/types/lab";
import { ArchiveView } from "@/components/views/ArchiveView";
import { ContactView } from "@/components/views/ContactView";
import { ManifestoView } from "@/components/views/ManifestoView";
import { NotesView } from "@/components/views/NotesView";
import { NowView } from "@/components/views/NowView";
import { OverviewView } from "@/components/views/OverviewView";
import { ProfileView } from "@/components/views/ProfileView";
import { ProjectDetailView } from "@/components/views/ProjectDetailView";
import { ProjectsView } from "@/components/views/ProjectsView";
import { TapeDeckView } from "@/components/views/TapeDeckView";
import { DesktopIcons } from "./DesktopIcons";
import { MobileWindowCard, OsWindow } from "./OsWindow";
import { Taskbar } from "./Taskbar";
import { TopMenuBar } from "./TopMenuBar";

export function DesktopShell() {
  const clock = useBangkokClock();
  const wm = useWindowManager();

  const [nowState, setNowState] = useState<NowState>(INITIAL_NOW);
  const [notes, setNotes] = useState<FieldNote[]>(INITIAL_NOTES);
  const [messages, setMessages] = useState<SavedMessage[]>([]);
  const [user, setUser] = useState<User | null>(null);

  const isAdmin = Boolean(user && isAdminEmail(user.email));

  useEffect(() => {
    const unsubAuth = subscribeAuth(setUser);
    const unsubNow = subscribeNowConfig(setNowState);
    const unsubNotes = subscribeNotesConfig(setNotes);
    return () => {
      unsubAuth();
      unsubNow();
      unsubNotes();
    };
  }, []);

  useEffect(() => {
    if (!isAdmin) {
      setMessages([]);
      return;
    }
    return subscribeMessages(setMessages);
  }, [isAdmin]);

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

  const scrollMobileTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openList = [
    ...NAV_ITEMS,
    { id: "projectDetail" as const, code: "IN", label: wm.selectedProject.title },
  ].filter((item) => wm.windows[item.id].open);

  const renderDesktopWindow = (
    id: keyof typeof wm.windows,
    code: string,
    title: string,
    children: React.ReactNode,
    opts?: { minWidth?: number; minHeight?: number }
  ) => {
    const win = wm.windows[id];
    if (!win.open || win.minimized) return null;
    return (
      <OsWindow
        code={code}
        title={title}
        x={win.x}
        y={win.y}
        width={win.w}
        height={win.h}
        minWidth={opts?.minWidth}
        minHeight={opts?.minHeight}
        zIndex={win.z}
        isActive={wm.activeId === id}
        onFocus={() => wm.focusWindow(id)}
        onMinimize={() => wm.minimizeWindow(id)}
        onClose={() => wm.closeWindow(id)}
        onMove={(x, y) => wm.moveWindow(id, x, y)}
        onResize={(w, h) => wm.resizeWindow(id, w, h)}
      >
        {children}
      </OsWindow>
    );
  };

  const sharedContactProps = {
    messages,
    isAdmin,
    adminEmail: user?.email,
    onSendMessage: handleSendMessage,
    onDeleteMessage: removeContactMessage,
    onLoginGoogle: async () => {
      await loginWithGoogle();
    },
    onLoginEmail: async (e: string, p: string) => {
      await loginWithEmail(e, p);
    },
    onLogout: logoutUser,
  };

  return (
    <div className="min-h-screen md:h-screen w-full swiss-desk-bg relative md:overflow-hidden flex flex-col">
      <TopMenuBar
        clock={clock}
        onOpenHome={() => wm.focusWindow("welcome")}
        onResetDesk={wm.resetDesk}
      />

      <DesktopIcons
        windows={wm.windows}
        activeId={wm.activeId}
        onOpen={wm.focusWindow}
      />

      {/* Desktop Draggable & Resizable Workspace */}
      <main className="hidden md:block flex-1 relative">
        {renderDesktopWindow(
          "welcome",
          "00",
          "Overview",
          <OverviewView
            nowStatus={nowState.status}
            onOpenWindow={wm.focusWindow}
          />
        )}

        {renderDesktopWindow(
          "projects",
          "01",
          "Projects",
          <ProjectsView
            onSelectProject={wm.openProjectDetail}
            onOpenContact={() => wm.focusWindow("contact")}
          />,
          { minWidth: 460, minHeight: 280 }
        )}

        {renderDesktopWindow(
          "now",
          "02",
          "Now — Live Index",
          <NowView
            nowState={nowState}
            isAdmin={isAdmin}
            onSaveNow={handleSaveNow}
          />
        )}

        {renderDesktopWindow(
          "about",
          "03",
          "Profile",
          <ProfileView
            onOpenProjects={() => wm.focusWindow("projects")}
            onOpenContact={() => wm.focusWindow("contact")}
          />,
          { minWidth: 420 }
        )}

        {renderDesktopWindow(
          "notes",
          "04",
          "Field Notes",
          <NotesView
            notes={notes}
            isAdmin={isAdmin}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
          />
        )}

        {renderDesktopWindow(
          "contact",
          "05",
          "Connect & Inbox",
          <ContactView {...sharedContactProps} />
        )}

        {renderDesktopWindow("archive", "06", "Archive", <ArchiveView />)}

        {renderDesktopWindow("music", "07", "Tape Deck", <TapeDeckView />, {
          minWidth: 340,
          minHeight: 280,
        })}

        {renderDesktopWindow(
          "manifesto",
          "D0",
          "Draft 00 — Manifesto",
          <ManifestoView />
        )}

        {renderDesktopWindow(
          "projectDetail",
          "IN",
          wm.selectedProject.title,
          <ProjectDetailView
            project={wm.selectedProject}
            onSelectProject={wm.openProjectDetail}
          />
        )}
      </main>

      {/* Mobile Stacked View */}
      <main className="md:hidden px-2.5 py-3 space-y-3.5">
        <MobileWindowCard code="00" title="Overview">
          <OverviewView
            nowStatus={nowState.status}
            onOpenWindow={(id) => scrollMobileTo(`m-${id}`)}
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
                wm.setSelectedProject(p);
                scrollMobileTo("m-detail");
              }}
              onOpenContact={() => scrollMobileTo("m-contact")}
            />
          </MobileWindowCard>
        </div>

        <div id="m-detail">
          <MobileWindowCard code="IN" title={wm.selectedProject.title}>
            <ProjectDetailView
              project={wm.selectedProject}
              onSelectProject={wm.setSelectedProject}
            />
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
          <ProfileView
            onOpenProjects={() => scrollMobileTo("m-projects")}
            onOpenContact={() => scrollMobileTo("m-contact")}
          />
        </MobileWindowCard>

        <div id="m-contact">
          <MobileWindowCard code="05" title="Connect & Inbox">
            <ContactView {...sharedContactProps} />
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

      <Taskbar
        items={openList}
        windows={wm.windows}
        activeId={wm.activeId}
        isAdmin={isAdmin}
        onToggleWindow={wm.toggleFromBar}
        onOpenAdmin={() => wm.focusWindow("contact")}
      />
    </div>
  );
}
