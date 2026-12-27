"use client";

import React, { useState } from "react";
import { Check, Loader2, Lock, LogOut, Mail, Send, Trash2 } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { SavedMessage } from "@/types/lab";

export function ContactView({
  messages,
  isAdmin,
  adminEmail,
  onSendMessage,
  onDeleteMessage,
  onLoginGoogle,
  onLoginEmail,
  onLogout,
}: {
  messages: SavedMessage[];
  isAdmin: boolean;
  adminEmail?: string | null;
  onSendMessage: (msg: Omit<SavedMessage, "id" | "createdAt">) => Promise<void>;
  onDeleteMessage: (id: string) => Promise<void>;
  onLoginGoogle: () => Promise<void>;
  onLoginEmail: (email: string, password: string) => Promise<void>;
  onLogout: () => Promise<void>;
}) {
  const [tab, setTab] = useState<"write" | "inbox">("write");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [justSent, setJustSent] = useState(false);
  const [sendError, setSendError] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSending(true);
    setSendError("");
    try {
      await onSendMessage({
        name: name.trim(),
        email: email.trim() || "no-reply",
        message: message.trim(),
      });
      setName("");
      setEmail("");
      setMessage("");
      setJustSent(true);
      setTimeout(() => setJustSent(false), 4000);
    } catch (err) {
      setSendError(
        err instanceof Error ? err.message : "ส่งข้อความไม่สำเร็จ ลองใหม่อีกครั้ง"
      );
    } finally {
      setSending(false);
    }
  };

  const handleGoogleLogin = async () => {
    setAuthBusy(true);
    setAuthError("");
    try {
      await onLoginGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "เข้าสู่ระบบไม่สำเร็จ");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthBusy(true);
    setAuthError("");
    try {
      await onLoginEmail(loginEmail, loginPass);
      setLoginPass("");
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "เข้าสู่ระบบไม่สำเร็จ");
    } finally {
      setAuthBusy(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto swiss-scroll">
      <div className="px-4 py-2 border-b border-[var(--border-soft)] bg-[var(--win-alt)] flex items-center justify-between gap-2 font-mono text-[10px] shrink-0">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTab("write")}
            className={`px-2 py-0.5 font-bold uppercase border ${
              tab === "write"
                ? "bg-[var(--ink)] text-[var(--win)] border-[var(--ink)]"
                : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Write
          </button>
          <button
            type="button"
            onClick={() => setTab("inbox")}
            className={`px-2 py-0.5 font-bold uppercase border tabular-nums inline-flex items-center gap-1 ${
              tab === "inbox"
                ? "bg-[var(--ink)] text-[var(--win)] border-[var(--ink)]"
                : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            {!isAdmin && <Lock className="w-2.5 h-2.5" />}
            {isAdmin ? `Inbox (${messages.length})` : "Admin"}
          </button>
        </div>
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <Mail className="w-3 h-3" />
          <span className="hidden sm:inline">{PROFILE.email}</span>
        </a>
      </div>

      {tab === "inbox" ? (
        !isAdmin ? (
          <div className="p-5 space-y-4">
            <div className="space-y-1">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
                Admin Access
              </div>
              <p className="text-[12.5px] leading-[1.6] text-[var(--ink)]">
                เข้าสู่ระบบเพื่อดูกล่องข้อความจริง และเปิดสิทธิ์แก้ `Now` กับ `Field Notes`
              </p>
            </div>

            {authError && (
              <div className="px-3 py-2 border border-red-600/40 bg-red-50 text-red-700 font-mono text-[10.5px]">
                {authError}
              </div>
            )}

            <button
              type="button"
              disabled={authBusy}
              onClick={handleGoogleLogin}
              className="swiss-btn w-full px-4 py-2 bg-[var(--ink)] text-[var(--win)] font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {authBusy && <Loader2 className="w-3 h-3 animate-spin" />}
              Sign in with Google
            </button>

            <form
              onSubmit={handleEmailLogin}
              className="space-y-2.5 pt-2 border-t border-[var(--border-soft)]"
            >
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Admin email"
                className="w-full px-3 py-1.5 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] font-mono text-[11.5px] focus:outline-none"
              />
              <input
                type="password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Password"
                className="w-full px-3 py-1.5 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] font-mono text-[11.5px] focus:outline-none"
              />
              <button
                type="submit"
                disabled={authBusy}
                className="swiss-btn px-4 py-1.5 border border-[var(--border)] bg-[var(--win)] text-[var(--ink)] font-mono text-[10px] font-bold uppercase disabled:opacity-60"
              >
                Sign in with Email
              </button>
            </form>
          </div>
        ) : (
          <div className="flex flex-col">
            <div className="px-4 py-2 border-b border-[var(--border-soft)] bg-[var(--win-alt)]/60 flex items-center justify-between gap-2 font-mono text-[9.5px] text-[var(--muted)]">
              <span className="truncate">Signed in: {adminEmail}</span>
              <button
                type="button"
                onClick={onLogout}
                className="swiss-btn inline-flex items-center gap-1 px-1.5 py-0.5 border border-[var(--border-soft)] hover:border-[var(--ink)] text-[var(--ink)] font-bold uppercase shrink-0"
              >
                <LogOut className="w-2.5 h-2.5" />
                Sign out
              </button>
            </div>
            <div className="divide-y divide-[var(--border-soft)]">
              {messages.length === 0 ? (
                <div className="p-8 text-center font-mono text-[11px] text-[var(--muted)]">
                  No messages in Firestore yet.
                </div>
              ) : (
                messages.map((m) => (
                  <div key={m.id} className="p-4 space-y-1">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="font-bold text-[var(--ink)]">
                        {m.name}{" "}
                        <span className="font-normal text-[var(--muted)]">
                          ({m.email})
                        </span>
                      </span>
                      <div className="flex items-center gap-2 text-[var(--muted)]">
                        <span className="tabular-nums">{m.createdAt}</span>
                        <button
                          type="button"
                          onClick={() => onDeleteMessage(m.id)}
                          className="hover:text-[var(--accent)]"
                          title="Delete message"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <p className="text-[12.5px] leading-[1.6] text-[var(--ink)]/90 whitespace-pre-line">
                      {m.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )
      ) : (
        <form onSubmit={handleSubmit} className="p-5 space-y-3">
          {justSent && (
            <div className="px-3 py-2 border border-[var(--accent)] bg-[var(--win-alt)] font-mono text-[10.5px] font-bold text-[var(--accent)] inline-flex items-center gap-1.5 w-full">
              <Check className="w-3.5 h-3.5" />
              ส่งข้อความถึงทีเรียบร้อยแล้ว ขอบคุณครับ!
            </div>
          )}
          {sendError && (
            <div className="px-3 py-2 border border-red-600/40 bg-red-50 text-red-700 font-mono text-[10.5px]">
              {sendError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-[var(--muted)]">
                Name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ชื่อของคุณ"
                className="w-full px-3 py-2 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] text-[12.5px] focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-[var(--muted)]">
                Email (optional)
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full px-3 py-2 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] font-mono text-[11.5px] focus:outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-[var(--muted)]">
              Message
            </span>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="เขียนข้อความถึงที..."
              className="w-full px-3 py-2 border border-[var(--border-soft)] focus:border-[var(--ink)] bg-[var(--win)] text-[12.5px] leading-[1.6] focus:outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={sending}
            className="swiss-btn px-4 py-2 bg-[var(--ink)] text-[var(--win)] font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] inline-flex items-center gap-2 disabled:opacity-60"
          >
            {sending ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Send className="w-3 h-3" />
            )}
            {sending ? "Sending..." : "Send message"}
          </button>
        </form>
      )}
    </div>
  );
}
