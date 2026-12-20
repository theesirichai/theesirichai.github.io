"use client";

import React, { useState } from "react";
import { Loader2, LogIn } from "lucide-react";
import { ModalFrame } from "./ModalFrame";
import { usePortfolio } from "../PortfolioContext";
import { loginWithEmail, loginWithGoogle } from "@/lib/firebase";

export function AuthModal() {
  const { isLoginOpen, closeLogin, notify } = usePortfolio();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await loginWithEmail(email.trim(), password);
      setEmail("");
      setPassword("");
      closeLogin();
      notify("เข้าสู่ระบบผู้ดูแลสำเร็จ ✓");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "อีเมลหรือรหัสผ่านไม่ถูกต้อง"
      );
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);
    setBusy(true);
    try {
      await loginWithGoogle();
      closeLogin();
      notify("เข้าสู่ระบบด้วย Google สำเร็จ ✓");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "ไม่สามารถล็อกอินด้วย Google ได้"
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <ModalFrame
      isOpen={isLoginOpen}
      onClose={closeLogin}
      title="EDIT LOGIN"
      tag="AUTH"
    >
      <div className="space-y-4">
        {error && (
          <div className="px-3 py-2 border border-raw-accent bg-raw-accent/10 font-mono text-xs text-raw-accent">
            {error}
          </div>
        )}

        <form onSubmit={handleEmailLogin} className="space-y-3">
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              PASSWORD
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="btn-tactile w-full px-4 py-2.5 bg-raw-paper text-raw-bg font-mono text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {busy ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <LogIn className="w-3.5 h-3.5" />
            )}
            SIGN IN WITH EMAIL
          </button>
        </form>

        <div className="flex items-center gap-3 font-mono text-[10px] text-raw-muted uppercase">
          <div className="flex-1 h-px bg-raw-border" />
          <span>OR</span>
          <div className="flex-1 h-px bg-raw-border" />
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={handleGoogleLogin}
          className="btn-tactile w-full px-4 py-2.5 border border-raw-border bg-raw-panel hover:border-raw-paper text-raw-paper font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-60"
        >
          SIGN IN WITH GOOGLE
        </button>
      </div>
    </ModalFrame>
  );
}
