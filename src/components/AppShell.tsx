"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Check,
  Facebook,
  Github,
  Inbox,
  Instagram,
  Lock,
  LogOut,
  Menu,
  Moon,
  PenSquare,
  Sun,
  X,
  Youtube,
} from "lucide-react";
import { usePortfolio } from "./PortfolioContext";
import { BrandLogo } from "./BrandLogo";
import { DEFAULT_AVATAR_PATH } from "@/lib/defaults";
import { AuthModal } from "./modals/AuthModal";
import { EditHomeModal } from "./modals/EditHomeModal";
import { EditAboutModal } from "./modals/EditAboutModal";
import { ProjectModal } from "./modals/ProjectModal";
import { InboxModal } from "./modals/InboxModal";

const NAV_ITEMS = [
  { href: "/", label: "HOME", code: "01" },
  { href: "/about", label: "ABOUT", code: "02" },
  { href: "/projects", label: "PROJECTS", code: "03" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    theme,
    toggleTheme,
    isAdmin,
    homeData,
    projects,
    messages,
    toast,
    openLogin,
    openEditHome,
    openInbox,
    logout,
  } = usePortfolio();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const socials = [
    homeData.ghUrl
      ? { href: homeData.ghUrl, label: "GitHub", Icon: Github, external: true }
      : null,
    homeData.fbUrl
      ? {
          href: homeData.fbUrl,
          label: "Facebook",
          Icon: Facebook,
          external: true,
        }
      : null,
    homeData.igUrl
      ? {
          href: homeData.igUrl,
          label: "Instagram",
          Icon: Instagram,
          external: true,
        }
      : null,
    homeData.ytUrl
      ? {
          href: homeData.ytUrl,
          label: "YouTube",
          Icon: Youtube,
          external: true,
        }
      : null,
  ].filter(Boolean) as Array<{
    href: string;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
    external: boolean;
  }>;

  return (
    <div className="min-h-screen flex flex-col bg-raw-bg text-raw-paper pb-[max(3rem,env(safe-area-inset-bottom))] transition-colors duration-200">
      {/* Brutalist Toast */}
      {toast && (
        <div
          key={toast}
          className="animate-toast-in fixed bottom-4 left-3 right-3 sm:left-auto sm:right-5 z-[60] px-4 py-3 bg-raw-paper text-raw-bg border border-raw-bg font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center sm:justify-start gap-2 shadow-lg"
        >
          <Check className="w-4 h-4 shrink-0" />
          <span className="truncate">{toast}</span>
        </div>
      )}

      {/* FeverPitch-style Sticky Brutalist Header */}
      <header className="sticky top-0 z-40 bg-raw-bg/85 backdrop-blur-md border-b border-raw-border">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Brand */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2 btn-tactile"
              aria-label="THEESIRICHAI Home"
            >
              <BrandLogo className="w-7 h-7 shrink-0" />
              <span className="px-2.5 py-1 bg-raw-paper text-raw-bg font-mono text-[11px] sm:text-xs font-black tracking-widest uppercase whitespace-nowrap">
                THEESIRICHAI
              </span>
            </Link>
            <span className="hidden lg:inline-block px-2 py-0.5 border border-raw-border bg-raw-panel font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider">
              REFRESH
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 font-mono text-[11px]">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`btn-tactile px-3 py-1.5 border font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                    active
                      ? "bg-raw-paper text-raw-bg border-raw-paper"
                      : "bg-raw-panel text-raw-muted border-raw-border hover:text-raw-paper hover:border-raw-paper"
                  }`}
                >
                  <span className="opacity-60 text-[10px]">{item.code}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 font-mono text-[11px] shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              title={
                theme === "carbon"
                  ? "สลับเป็นธีม Newsprint (Light)"
                  : "สลับเป็นธีม Carbon (Dark)"
              }
              className="btn-tactile px-2.5 py-1.5 border border-raw-border bg-raw-panel hover:border-raw-paper text-raw-paper font-bold uppercase tracking-wider flex items-center gap-1.5"
            >
              {theme === "carbon" ? (
                <Sun className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
              <span className="hidden xl:inline">
                {theme === "carbon" ? "LIGHT" : "DARK"}
              </span>
            </button>

            {isAdmin ? (
              <>
                <button
                  type="button"
                  onClick={openInbox}
                  className="btn-tactile px-2.5 py-1.5 border border-raw-border bg-raw-panel hover:border-raw-paper text-raw-paper font-bold uppercase tracking-wider flex items-center gap-1.5"
                  title="ข้อความติดต่อ (Inbox)"
                >
                  <Inbox className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">INBOX</span>
                  {messages.length > 0 && (
                    <span className="px-1.5 py-0.2 bg-raw-accent text-white text-[10px] font-black leading-tight">
                      {messages.length}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={logout}
                  className="hidden sm:flex btn-tactile px-2.5 py-1.5 border border-raw-border bg-raw-panel hover:border-raw-accent hover:text-raw-accent text-raw-muted font-bold uppercase tracking-wider items-center gap-1"
                  title="ออกจากระบบ"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden lg:inline">EXIT</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={openLogin}
                title="Edit Mode Login"
                className="btn-tactile px-2.5 py-1.5 border border-raw-border bg-raw-panel hover:border-raw-paper text-raw-muted hover:text-raw-paper font-bold uppercase tracking-wider flex items-center gap-1"
              >
                <Lock className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">EDIT</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden btn-tactile px-2 py-1.5 border border-raw-border bg-raw-panel text-raw-paper"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-raw-border bg-raw-bg px-3 py-3 space-y-1.5 font-mono text-xs animate-panel-in">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-3 py-2.5 border font-bold uppercase tracking-wider ${
                    active
                      ? "bg-raw-paper text-raw-bg border-raw-paper"
                      : "bg-raw-panel text-raw-paper border-raw-border"
                  }`}
                >
                  <span>
                    <span className="opacity-60 mr-2">{item.code}</span>
                    {item.label}
                  </span>
                  <span>→</span>
                </Link>
              );
            })}
            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                }}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 border border-raw-border bg-raw-panel text-raw-accent font-bold uppercase tracking-wider mt-2"
              >
                <LogOut className="w-3.5 h-3.5" />
                EXIT EDIT MODE
              </button>
            )}
          </div>
        )}
      </header>

      {/* Main Studio Frame: Sticky Left Profile Column + Right Content */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 pt-5 sm:pt-7">
        <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-5 sm:gap-6 items-start">
          {/* Left Profile Card (FeverPitch Spec Sheet Style) */}
          <aside className="lg:sticky lg:top-[76px] border border-raw-border bg-raw-panel">
            <div className="px-4 py-2 border-b border-raw-border bg-raw-bg flex items-center justify-between font-mono text-[10px] text-raw-muted uppercase tracking-wider">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-raw-accent inline-block" />
                OPERATOR
              </span>
              <span>TU-8505-CS</span>
            </div>

            <div className="p-5 flex flex-row lg:flex-col items-center lg:items-stretch gap-4">
              <div className="w-20 h-20 lg:w-full lg:aspect-square lg:h-auto border border-raw-border bg-raw-surface overflow-hidden shrink-0">
                <img
                  src={homeData.photo || DEFAULT_AVATAR_PATH}
                  alt={homeData.sidebarName || "Profile"}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-2 lg:text-left">
                <h1 className="text-lg lg:text-xl font-black tracking-tight uppercase text-raw-paper leading-tight">
                  {homeData.sidebarName || "THEE D."}
                </h1>
                <p className="font-mono text-[11px] text-raw-muted leading-relaxed">
                  {homeData.sidebarBio || "Developer & Creator | TU-8505-CS"}
                </p>

                {socials.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {socials.map(({ href, label, Icon, external }) => (
                      <a
                        key={label}
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        title={label}
                        aria-label={label}
                        className="btn-tactile w-8 h-8 border border-raw-border bg-raw-bg hover:border-raw-paper hover:text-raw-accent text-raw-paper flex items-center justify-center"
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Quick Telemetry Strip */}
            <div className="grid grid-cols-2 border-t border-raw-border font-mono text-[10px]">
              <div className="px-4 py-2.5 border-r border-raw-border bg-raw-bg/50">
                <span className="block text-raw-muted uppercase tracking-wider">
                  PROJECTS
                </span>
                <span className="text-sm font-black text-raw-paper tabular-nums">
                  {projects.length}
                </span>
              </div>
              <div className="px-4 py-2.5 bg-raw-bg/50">
                <span className="block text-raw-muted uppercase tracking-wider">
                  SHIPPED
                </span>
                <span className="text-sm font-black text-raw-paper tabular-nums">
                  {projects.filter((p) => Number(p.progress) === 100).length}
                </span>
              </div>
            </div>

            {isAdmin && (
              <div className="p-3 border-t border-raw-border bg-raw-bg">
                <button
                  type="button"
                  onClick={openEditHome}
                  className="btn-tactile w-full px-3 py-2 border border-raw-border bg-raw-panel hover:border-raw-paper text-raw-paper font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <PenSquare className="w-3.5 h-3.5 text-raw-accent" />
                  แก้ไขโปรไฟล์ / HOME
                </button>
              </div>
            )}
          </aside>

          {/* Main Content Area */}
          <main className="min-w-0 animate-panel-in">{children}</main>
        </div>
      </div>

      {/* Minimal Brutalist Footer */}
      <footer className="max-w-7xl w-full mx-auto px-3 sm:px-6 mt-12 pt-4 border-t border-raw-border flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-raw-muted uppercase tracking-wider">
        <span>
          © {new Date().getFullYear()} THEESIRICHAI // BUILT WITH NEXT.JS &amp;
          FIREBASE
        </span>
        <span>{isAdmin ? "EDIT MODE: ACTIVE" : "MODE: PUBLIC READ"}</span>
      </footer>

      {/* Admin Modals */}
      <AuthModal />
      <EditHomeModal />
      <EditAboutModal />
      <ProjectModal />
      <InboxModal />
    </div>
  );
}
