"use client";

import React, { useEffect, useState } from "react";
import { ImagePlus, Loader2, Save, Trash2 } from "lucide-react";
import { ModalFrame } from "./ModalFrame";
import { usePortfolio } from "../PortfolioContext";
import { saveProject } from "@/lib/firebase";
import { compressImageFile } from "@/lib/image";

export function ProjectModal() {
  const { projectModalTarget, closeProjectModal, projects, notify } =
    usePortfolio();
  const isOpen = projectModalTarget !== null;
  const editing =
    projectModalTarget && projectModalTarget !== "new"
      ? projectModalTarget
      : null;

  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("");
  const [description, setDescription] = useState("");
  const [link, setLink] = useState("");
  const [github, setGithub] = useState("");
  const [progress, setProgress] = useState(0);
  const [image, setImage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (editing) {
      setTitle(editing.title || "");
      setTag(editing.tag || "");
      setDescription(editing.description || "");
      setLink(editing.link || "");
      setGithub(editing.github || "");
      setProgress(Number(editing.progress) || 0);
      setImage(editing.image || "");
    } else {
      setTitle("");
      setTag("");
      setDescription("");
      setLink("");
      setGithub("");
      setProgress(0);
      setImage("");
    }
  }, [isOpen, editing]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setImage(compressed);
    } catch {
      notify("ไม่สามารถอ่านไฟล์รูปได้");
    }
    e.target.value = "";
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveProject({
        id: editing ? editing.id : `proj-${Date.now()}`,
        title: title.trim(),
        tag: tag.trim(),
        description: description.trim(),
        link: link.trim(),
        github: github.trim(),
        image,
        progress: Math.max(0, Math.min(100, Number(progress) || 0)),
        order: editing ? editing.order : projects.length + 1,
      });
      closeProjectModal();
      notify(editing ? "อัปเดตโปรเจกต์แล้ว ✓" : "เพิ่มโปรเจกต์ใหม่แล้ว ✓");
    } catch (err) {
      notify(
        "บันทึกไม่สำเร็จ: " + (err instanceof Error ? err.message : "Error")
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalFrame
      isOpen={isOpen}
      onClose={closeProjectModal}
      title={editing ? "EDIT PROJECT" : "NEW PROJECT"}
      tag="PROJ"
    >
      <form onSubmit={handleSave} className="space-y-3.5">
        <div>
          <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
            PROJECT NAME
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="เช่น HomeLab Server"
            className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper text-sm focus:outline-none focus:border-raw-paper"
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
            TAGS (คั่นด้วย ,)
          </label>
          <input
            type="text"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="Next.js, Docker, Linux"
            className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
            DESCRIPTION
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper text-sm focus:outline-none focus:border-raw-paper"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              LIVE DEMO URL
            </label>
            <input
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              GITHUB URL
            </label>
            <input
              type="url"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              placeholder="https://github.com/..."
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
            <span>PROGRESS</span>
            <span className="text-raw-paper">{progress}%</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="flex-1"
            />
            <input
              type="number"
              min={0}
              max={100}
              value={progress}
              onChange={(e) =>
                setProgress(Math.max(0, Math.min(100, Number(e.target.value) || 0)))
              }
              className="w-16 px-2 py-1 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs text-center"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider">
            COVER IMAGE (AUTO-COMPRESSED WEBP)
          </label>
          <div className="flex items-center gap-3 flex-wrap">
            <label className="btn-tactile cursor-pointer px-3 py-2 border border-raw-border bg-raw-panel hover:border-raw-paper font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2">
              <ImagePlus className="w-3.5 h-3.5" />
              เลือกรูปโปรเจกต์
              <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
              />
            </label>
            {image && (
              <div className="relative w-28 aspect-video border border-raw-border bg-raw-surface overflow-hidden">
                <img
                  src={image}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setImage("")}
                  className="absolute top-0.5 right-0.5 p-1 bg-raw-bg/85 text-raw-accent hover:bg-raw-accent hover:text-white"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="btn-tactile w-full px-4 py-2.5 bg-raw-paper text-raw-bg font-mono text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Save className="w-3.5 h-3.5" />
          )}
          SAVE PROJECT
        </button>
      </form>
    </ModalFrame>
  );
}
