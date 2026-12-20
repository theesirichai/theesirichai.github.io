"use client";

import React, { useEffect, useState } from "react";
import { ImagePlus, Loader2, Save, Trash2 } from "lucide-react";
import { ModalFrame } from "./ModalFrame";
import { usePortfolio } from "../PortfolioContext";
import { saveAboutConfig } from "@/lib/firebase";
import { compressImageFile } from "@/lib/image";

export function EditAboutModal() {
  const { isEditAboutOpen, closeEditAbout, aboutData, notify } =
    usePortfolio();

  const [intro, setIntro] = useState("");
  const [education, setEducation] = useState("");
  const [techStack, setTechStack] = useState("");
  const [hobbies, setHobbies] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEditAboutOpen) return;
    setIntro(aboutData.intro || "");
    setEducation(aboutData.education || "");
    setTechStack(aboutData.techStack || "");
    setHobbies(aboutData.hobbies || "");
    setImages(Array.isArray(aboutData.images) ? [...aboutData.images] : []);
  }, [isEditAboutOpen, aboutData]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      try {
        const compressed = await compressImageFile(file);
        setImages((prev) => [...prev, compressed]);
      } catch {
        notify("ไม่สามารถอ่านไฟล์รูปได้");
      }
    }
    e.target.value = "";
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveAboutConfig({
        id: "config_about_me",
        intro: intro.trim(),
        education: education.trim(),
        techStack: techStack.trim(),
        hobbies: hobbies.trim(),
        images,
        order: -1,
      });
      closeEditAbout();
      notify("บันทึกหน้า About Me ขึ้น Firebase แล้ว ✓");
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
      isOpen={isEditAboutOpen}
      onClose={closeEditAbout}
      title="EDIT ABOUT ME"
      tag="CMS"
      wide
    >
      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
            INTRO
          </label>
          <textarea
            rows={3}
            value={intro}
            onChange={(e) => setIntro(e.target.value)}
            className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper text-sm focus:outline-none focus:border-raw-paper"
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
            EDUCATION (บรรทัดละ 1 ข้อ)
          </label>
          <textarea
            rows={3}
            value={education}
            onChange={(e) => setEducation(e.target.value)}
            className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
            TECH STACK (รูปแบบ Category: Item1, Item2)
          </label>
          <textarea
            rows={5}
            value={techStack}
            onChange={(e) => setTechStack(e.target.value)}
            className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
            HOBBIES (บรรทัดละ 1 ข้อ)
          </label>
          <textarea
            rows={3}
            value={hobbies}
            onChange={(e) => setHobbies(e.target.value)}
            className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
          />
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider">
            IMAGES (AUTO-COMPRESSED WEBP)
          </label>
          <label className="btn-tactile cursor-pointer px-3 py-2 border border-raw-border bg-raw-panel hover:border-raw-paper font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2">
            <ImagePlus className="w-3.5 h-3.5" />
            เพิ่มรูปภาพ
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleUpload}
              className="hidden"
            />
          </label>
          {images.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 pt-2">
              {images.map((src, idx) => (
                <div
                  key={idx}
                  className="relative aspect-video border border-raw-border bg-raw-surface overflow-hidden"
                >
                  <img
                    src={src}
                    alt={`About ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setImages((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="absolute top-1 right-1 p-1 bg-raw-bg/85 text-raw-accent hover:bg-raw-accent hover:text-white"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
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
          SAVE ABOUT ME
        </button>
      </form>
    </ModalFrame>
  );
}
