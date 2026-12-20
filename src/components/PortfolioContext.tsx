"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { User } from "firebase/auth";
import type {
  AboutData,
  AppThemeId,
  ContactMessage,
  HomeData,
  ProjectItem,
} from "@/types/portfolio";
import {
  DEFAULT_ABOUT,
  DEFAULT_HOME,
  DEFAULT_PROJECTS,
} from "@/lib/defaults";
import {
  isAdminEmail,
  isFirebaseConfigured,
  logoutAdmin,
  subscribeAuth,
  subscribeMessages,
  subscribeSiteConfigs,
  subscribeProjects,
} from "@/lib/firebase";

interface PortfolioContextValue {
  theme: AppThemeId;
  toggleTheme: () => void;
  currentUser: User | null;
  isAdmin: boolean;
  isAuthReady: boolean;
  firebaseReady: boolean;
  homeData: HomeData;
  aboutData: AboutData;
  projects: ProjectItem[];
  messages: ContactMessage[];
  isLoadingData: boolean;
  toast: string | null;
  notify: (msg: string) => void;
  // Modal controls
  isLoginOpen: boolean;
  openLogin: () => void;
  closeLogin: () => void;
  isEditHomeOpen: boolean;
  openEditHome: () => void;
  closeEditHome: () => void;
  isEditAboutOpen: boolean;
  openEditAbout: () => void;
  closeEditAbout: () => void;
  isInboxOpen: boolean;
  openInbox: () => void;
  closeInbox: () => void;
  projectModalTarget: ProjectItem | "new" | null;
  openProjectModal: (target: ProjectItem | "new") => void;
  closeProjectModal: () => void;
  logout: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<AppThemeId>("newsprint");
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  const [homeData, setHomeData] = useState<HomeData>(DEFAULT_HOME);
  const [aboutData, setAboutData] = useState<AboutData>(DEFAULT_ABOUT);
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const [toast, setToast] = useState<string | null>(null);

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isEditHomeOpen, setIsEditHomeOpen] = useState(false);
  const [isEditAboutOpen, setIsEditAboutOpen] = useState(false);
  const [isInboxOpen, setIsInboxOpen] = useState(false);
  const [projectModalTarget, setProjectModalTarget] = useState<
    ProjectItem | "new" | null
  >(null);

  const isAdmin = isAdminEmail(currentUser?.email);
  const firebaseReady = isFirebaseConfigured();

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portweb_theme_v3");
      const next: AppThemeId = saved === "carbon" ? "carbon" : "newsprint";
      setTheme(next);
      document.documentElement.setAttribute("data-theme", next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: AppThemeId = prev === "carbon" ? "newsprint" : "carbon";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portweb_theme_v3", next);
      } catch {
        // ignore
      }
      notify(next === "carbon" ? "ธีม CARBON (DARK)" : "ธีม NEWSPRINT (LIGHT)");
      return next;
    });
  }, [notify]);

  useEffect(() => {
    const unsubAuth = subscribeAuth((user) => {
      setCurrentUser(user);
      setIsAuthReady(true);
    });

    const unsubProjects = subscribeProjects((items) => {
      setProjects(items);
    });

    const unsubConfigs = subscribeSiteConfigs({
      onHome: (h) => {
        setHomeData(h);
        setIsLoadingData(false);
      },
      onAbout: setAboutData,
    });

    return () => {
      unsubAuth();
      unsubProjects();
      unsubConfigs();
    };
  }, []);

  useEffect(() => {
    if (!isAdmin) {
      setMessages([]);
      return;
    }
    const unsubMessages = subscribeMessages(setMessages);
    return () => unsubMessages();
  }, [isAdmin]);

  const logout = useCallback(async () => {
    await logoutAdmin();
    setIsInboxOpen(false);
    setIsEditHomeOpen(false);
    setIsEditAboutOpen(false);
    setProjectModalTarget(null);
    notify("ออกจากระบบเรียบร้อยแล้ว");
  }, [notify]);

  return (
    <PortfolioContext.Provider
      value={{
        theme,
        toggleTheme,
        currentUser,
        isAdmin,
        isAuthReady,
        firebaseReady,
        homeData,
        aboutData,
        projects,
        messages,
        isLoadingData,
        toast,
        notify,
        isLoginOpen,
        openLogin: () => setIsLoginOpen(true),
        closeLogin: () => setIsLoginOpen(false),
        isEditHomeOpen,
        openEditHome: () => setIsEditHomeOpen(true),
        closeEditHome: () => setIsEditHomeOpen(false),
        isEditAboutOpen,
        openEditAbout: () => setIsEditAboutOpen(true),
        closeEditAbout: () => setIsEditAboutOpen(false),
        isInboxOpen,
        openInbox: () => setIsInboxOpen(true),
        closeInbox: () => setIsInboxOpen(false),
        projectModalTarget,
        openProjectModal: (t) => setProjectModalTarget(t),
        closeProjectModal: () => setProjectModalTarget(null),
        logout,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return ctx;
}
