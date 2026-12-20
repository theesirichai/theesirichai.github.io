"use client";

import React, { useEffect, useState } from "react";
import { ImagePlus, Loader2, Save, Trash2 } from "lucide-react";
import { ModalFrame } from "./ModalFrame";
import { usePortfolio } from "../PortfolioContext";
import { saveHomeConfig } from "@/lib/firebase";
import { compressImageFile } from "@/lib/image";

export function EditHomeModal() {
  const { isEditHomeOpen, closeEditHome, homeData, notify } = usePortfolio();

  const [title, setTitle] = useState("");
  const [intro, setIntro] = useState("");
  const [sidebarName, setSidebarName] = useState("");
  const [sidebarBio, setSidebarBio] = useState("");
  const [githubUsername, setGithubUsername] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [ghUrl, setGhUrl] = useState("");
  const [fbUrl, setFbUrl] = useState("");
  const [igUrl, setIgUrl] = useState("");
  const [ytUrl, setYtUrl] = useState("");
  const [photo, setPhoto] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEditHomeOpen) return;
    setTitle(homeData.title || "");
    setIntro(homeData.intro || "");
    setSidebarName(homeData.sidebarName || "");
    setSidebarBio(homeData.sidebarBio || "");
    setGithubUsername(homeData.githubUsername || "theesirichai");
    setContactEmail(homeData.contactEmail || "");
    setGhUrl(homeData.ghUrl || "");
    setFbUrl(homeData.fbUrl || "");
    setIgUrl(homeData.igUrl || "");
    setYtUrl(homeData.ytUrl || "");
    setPhoto(homeData.photo || "");
  }, [isEditHomeOpen, homeData]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 600, 0.82);
      setPhoto(compressed);
    } catch {
      notify("ไม่สามารถอ่านไฟล์รูปได้");
    }
    e.target.value = "";
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveHomeConfig({
        ...homeData,
        id: "config_home_data",
        title: title.trim(),
        intro: intro.trim(),
        sidebarName: sidebarName.trim(),
        sidebarBio: sidebarBio.trim(),
        githubUsername: githubUsername.trim() || "theesirichai",
        contactEmail: contactEmail.trim(),
        ghUrl: ghUrl.trim(),
        fbUrl: fbUrl.trim(),
        igUrl: igUrl.trim(),
        ytUrl: ytUrl.trim(),
        photo,
        order: -2,
      });
      closeEditHome();
      notify("บันทึกหน้า Home & โปรไฟล์ขึ้น Firebase แล้ว ✓");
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
      isOpen={isEditHomeOpen}
      onClose={closeEditHome}
      title="EDIT HOME & PROFILE"
      tag="CMS"
      wide
    >
      <form onSubmit={handleSave} className="space-y-4">
        <div className="space-y-3">
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              HEADLINE (HOME)
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper text-sm focus:outline-none focus:border-raw-paper"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              INTRO TEXT
            </label>
            <textarea
              rows={3}
              value={intro}
              onChange={(e) => setIntro(e.target.value)}
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper text-sm focus:outline-none focus:border-raw-paper"
            />
          </div>
        </div>

        <div className="border-t border-raw-border pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              SIDEBAR NAME
            </label>
            <input
              type="text"
              value={sidebarName}
              onChange={(e) => setSidebarName(e.target.value)}
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              SIDEBAR BIO
            </label>
            <input
              type="text"
              value={sidebarBio}
              onChange={(e) => setSidebarBio(e.target.value)}
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              GITHUB USERNAME
            </label>
            <input
              type="text"
              value={githubUsername}
              onChange={(e) => setGithubUsername(e.target.value)}
              placeholder="theesirichai"
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              CONTACT EMAIL
            </label>
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
        </div>

        <div className="border-t border-raw-border pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              GITHUB URL
            </label>
            <input
              type="url"
              value={ghUrl}
              onChange={(e) => setGhUrl(e.target.value)}
              placeholder="https://github.com/..."
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              FACEBOOK URL
            </label>
            <input
              type="url"
              value={fbUrl}
              onChange={(e) => setFbUrl(e.target.value)}
              placeholder="https://facebook.com/..."
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              INSTAGRAM URL
            </label>
            <input
              type="url"
              value={igUrl}
              onChange={(e) => setIgUrl(e.target.value)}
              placeholder="https://instagram.com/..."
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider mb-1">
              YOUTUBE URL
            </label>
            <input
              type="url"
              value={ytUrl}
              onChange={(e) => setYtUrl(e.target.value)}
              placeholder="https://youtube.com/..."
              className="w-full px-3 py-2 border border-raw-border bg-raw-panel text-raw-paper font-mono text-xs focus:outline-none focus:border-raw-paper"
            />
          </div>
        </div>

        <div className="border-t border-raw-border pt-4 space-y-2">
          <label className="block font-mono text-[10px] font-bold text-raw-muted uppercase tracking-wider">
            PROFILE PHOTO (AUTO-COMPRESSED WEBP)
          </label>
          <div className="flex items-center gap-3 flex-wrap">
            <label className="btn-tactile cursor-pointer px-3 py-2 border border-raw-border bg-raw-panel hover:border-raw-paper font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2">
              <ImagePlus className="w-3.5 h-3.5" />
              เลือกรูปโปรไฟล์
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
            {photo && (
              <div className="relative w-16 h-16 border border-raw-border bg-raw-surface overflow-hidden">
                <img
                  src={photo}
                  alt="Profile preview"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPhoto("")}
                  className="absolute top-0 right-0 p-1 bg-raw-bg/85 text-raw-accent hover:bg-raw-accent hover:text-white"
                  title="ลบรูป"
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
          SAVE TO FIREBASE
        </button>
      </form>
    </ModalFrame>
  );
}
