"use client";

import React, { useState } from "react";
import { Check, Copy, Loader2, Send } from "lucide-react";
import { sendContactMessage } from "@/lib/firebase";
import { usePortfolio } from "./PortfolioContext";

export function QuickContactSection() {
  const { homeData, notify } = usePortfolio();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sentOk, setSentOk] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const directEmail = homeData.contactEmail || "thee3938@gmail.com";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSentOk(false);
    setSending(true);
    try {
      await sendContactMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      setName("");
      setEmail("");
      setMessage("");
      setSentOk(true);
      notify("ส่งข้อความเข้า Inbox เรียบร้อยแล้ว ✓");
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "ส่งข้อความไม่สำเร็จ กรุณาลองอีกครั้งหรือติดต่อทางอีเมลโดยตรง"
      );
    } finally {
      setSending(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(directEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      notify(`Email: ${directEmail}`);
    }
  };

  return (
    <section className="border border-raw-border bg-raw-panel">
      <div className="px-4 py-2.5 border-b border-raw-border bg-raw-bg flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-wider">
        <span className="font-bold text-raw-paper flex items-center gap-2">
          <span className="w-2 h-2 bg-raw-accent inline-block" />
          02 // QUICK CONTACT
        </span>
        <span className="text-raw-muted">FIRESTORE INBOX</span>
      </div>

      <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4">
        <p className="text-xs sm:text-sm text-raw-muted">
          สนใจร่วมงาน เสนอโปรเจกต์ พูดคุย หรืออยากทักทาย
          ส่งข้อความหาผมเข้ากล่อง Inbox ได้โดยตรงเลยครับ
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1"
            >
              YOUR NAME
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name / Company"
              className="w-full px-3 py-2 border border-raw-border bg-raw-bg text-raw-paper text-sm focus:outline-none focus:border-raw-paper"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1"
            >
              REPLY EMAIL
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-3 py-2 border border-raw-border bg-raw-bg text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1"
          >
            MESSAGE
          </label>
          <textarea
            id="contact-message"
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="สวัสดีครับคุณธีร์ สนใจพูดคุยเรื่อง..."
            className="w-full px-3 py-2 border border-raw-border bg-raw-bg text-raw-paper text-sm focus:outline-none focus:border-raw-paper"
          />
        </div>

        {errorMsg && (
          <div className="px-3 py-2 border border-raw-accent bg-raw-accent/10 font-mono text-xs text-raw-accent">
            {errorMsg}
          </div>
        )}

        {sentOk && (
          <div className="px-3 py-2 border border-raw-paper bg-raw-bg font-mono text-xs text-raw-paper inline-flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-raw-accent" />
            ขอบคุณครับ! ข้อความถูกส่งเข้า Inbox เรียบร้อยแล้ว
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            disabled={sending}
            className="btn-tactile px-4 py-2.5 bg-raw-paper text-raw-bg font-mono text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 disabled:opacity-60"
          >
            {sending ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Send className="w-3.5 h-3.5" />
            )}
            SEND MESSAGE
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="btn-tactile px-3 py-2 border border-raw-border bg-raw-bg hover:border-raw-paper font-mono text-[11px] text-raw-muted hover:text-raw-paper inline-flex items-center gap-1.5"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-raw-accent" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{directEmail}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
