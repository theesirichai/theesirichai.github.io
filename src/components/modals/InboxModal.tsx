"use client";

import React from "react";
import { Mail, Trash2 } from "lucide-react";
import { ModalFrame } from "./ModalFrame";
import { usePortfolio } from "../PortfolioContext";
import { removeContactMessage } from "@/lib/firebase";

export function InboxModal() {
  const { isInboxOpen, closeInbox, messages, notify } = usePortfolio();

  const handleDelete = async (id: string) => {
    if (!confirm("ต้องการลบข้อความนี้ใช่หรือไม่?")) return;
    try {
      await removeContactMessage(id);
      notify("ลบข้อความเรียบร้อยแล้ว");
    } catch (err) {
      notify(
        "ลบไม่สำเร็จ: " + (err instanceof Error ? err.message : "Error")
      );
    }
  };

  return (
    <ModalFrame
      isOpen={isInboxOpen}
      onClose={closeInbox}
      title={`MESSAGES INBOX (${messages.length})`}
      tag="INBOX"
      wide
    >
      {messages.length === 0 ? (
        <div className="py-10 text-center border border-dashed border-raw-border bg-raw-panel font-mono text-xs text-raw-muted uppercase tracking-wider">
          NO MESSAGES IN FIRESTORE
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((m) => (
            <div
              key={m.id}
              className="border border-raw-border bg-raw-panel p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-raw-border pb-2">
                <div className="flex flex-wrap items-baseline gap-2 min-w-0">
                  <span className="font-bold text-sm text-raw-paper">
                    {m.name}
                  </span>
                  <a
                    href={`mailto:${m.email}`}
                    className="font-mono text-[11px] text-raw-accent hover:underline inline-flex items-center gap-1"
                  >
                    <Mail className="w-3 h-3" />
                    {m.email}
                  </a>
                </div>
                <span className="font-mono text-[10px] text-raw-muted">
                  {m.createdAt}
                </span>
              </div>

              <p className="text-sm text-raw-paper/90 whitespace-pre-line leading-relaxed bg-raw-bg border border-raw-border p-3">
                {m.message}
              </p>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleDelete(m.id)}
                  className="btn-tactile px-2.5 py-1 border border-raw-border bg-raw-bg hover:border-raw-accent hover:text-raw-accent text-raw-muted font-mono text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  DELETE
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </ModalFrame>
  );
}
