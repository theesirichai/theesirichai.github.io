import type { FieldNote, NavItem, NowState, WindowId, WindowState } from "@/types/lab";

export const INITIAL_NOW: NowState = {
  updatedAt: "2026-12-27 · 17:53 ICT",
  status: "RECOVERY",
  rows: [
    { label: "FOCUS", value: "การเตรียมตัวเข้ามหาลัย" },
    { label: "EXPLORING", value: "เขียนโปรแกรม และการใช้ AI ต่อยอดไอเดียต่าง ๆ" },
    {
      label: "LISTENING",
      value: "A Fever You Can't Sweat Out — Panic! at the Disco",
    },
    { label: "PRINCIPLE", value: "Enjoy." },
  ],
};

export const INITIAL_NOTES: FieldNote[] = [
  {
    id: "n-1",
    date: "2026-12-27",
    tag: "NOTE",
    title: "Future made me do it.",
    body: "บางทีไม่ต้องรู้ทุกคำตอบตั้งแต่เริ่ม แค่ลองทำไปเรื่อย ๆ แล้วสนุกกับมัน (Enjoy) ก็พอแล้ว",
  },
  {
    id: "n-2",
    date: "2026-12-20",
    tag: "MUSIC",
    title: "A Fever You Can't Sweat Out",
    body: "ช่วงนี้วนฟังอัลบั้มนี้ของ Panic! at the Disco — พลังงานและจังหวะยังสดเหมือนเดิมทุกครั้งที่เปิด",
  },
  {
    id: "n-3",
    date: "2026-12-12",
    tag: "REAL",
    title: "ยอมรับว่ายังไม่เก่ง คือจุดเริ่มต้นที่ดีที่สุด",
    body: "พื้นฐานยังมีไม่ครบทุก stack แต่ก็ใช้ AI และลงมือทำจริงไปทีละอย่าง เดี๋ยวมันก็ค่อย ๆ เข้าที่เอง",
  },
];

export const NAV_ITEMS: NavItem[] = [
  { id: "welcome", code: "00", label: "Overview" },
  { id: "projects", code: "01", label: "Projects" },
  { id: "now", code: "02", label: "Now" },
  { id: "about", code: "03", label: "Profile" },
  { id: "notes", code: "04", label: "Notes" },
  { id: "contact", code: "05", label: "Connect" },
  { id: "archive", code: "06", label: "Archive" },
  { id: "music", code: "07", label: "Tape Deck" },
  { id: "manifesto", code: "D0", label: "Draft 00" },
];

export const INITIAL_WINDOWS: Record<WindowId, WindowState> = {
  welcome: { open: false, minimized: false, x: 48, y: 64, w: 440, z: 2 },
  projects: { open: true, minimized: false, x: 28, y: 58, w: 630, h: 520, z: 5 },
  now: { open: true, minimized: false, x: 690, y: 58, w: 385, z: 4 },
  notes: { open: true, minimized: false, x: 690, y: 318, w: 385, h: 330, z: 6 },
  about: { open: false, minimized: false, x: 220, y: 120, w: 580, h: 470, z: 3 },
  contact: { open: false, minimized: false, x: 290, y: 138, w: 440, z: 3 },
  archive: { open: false, minimized: false, x: 180, y: 110, w: 460, h: 340, z: 3 },
  music: { open: false, minimized: false, x: 210, y: 92, w: 420, h: 430, z: 7 },
  manifesto: { open: false, minimized: false, x: 250, y: 100, w: 430, h: 410, z: 7 },
  projectDetail: { open: false, minimized: false, x: 220, y: 66, w: 580, h: 610, z: 7 },
};
