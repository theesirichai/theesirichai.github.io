import type { AboutData, HomeData, ProjectItem } from "@/types/portfolio";

export const DEFAULT_AVATAR_PATH = "/assets/avatar.svg";

export const DEFAULT_HOME: HomeData = {
  id: "config_home_data",
  title: "Hello, I'm Thee",
  intro:
    "พื้นที่เก็บบันทึก ความคิด และความคืบหน้าของโปรเจกต์ต่าง ๆ ที่ผมกำลังพัฒนาอยู่",
  photo: "",
  sidebarName: "THEE D.",
  sidebarBio: "Developer & Creator | TU-8505-CS",
  fbUrl: "",
  ghUrl: "https://github.com/theesirichai",
  igUrl: "",
  ytUrl: "",
  githubUsername: "theesirichai",
  contactEmail: "thee3938@gmail.com",
  order: -2,
};

export const DEFAULT_ABOUT: AboutData = {
  id: "config_about_me",
  intro:
    "สวัสดีครับ ผมธีร์ (Thee Dumrongsirichai) ผู้พัฒนาและสร้างสรรค์ระบบเทคโนโลยี เว็บแอปพลิเคชัน และเครื่องมืออำนวยความสะดวก",
  education:
    "• Computer Science / Software Engineering\n• Information Technology & System Architecture",
  techStack:
    "• Frontend: HTML5, CSS3, JavaScript (ES6+), TypeScript, React, Next.js, Tailwind CSS\n• Backend & Cloud: Node.js, Firebase Auth, Firestore, REST APIs\n• Infrastructure & Tools: Linux / Ubuntu Server, Docker, Git",
  hobbies:
    "• Coding & Building Web Tools\n• Music Production & Audio Engineering\n• Linux System Administration & Homelab",
  images: [],
  order: -1,
};

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "proj-feverpitch",
    title: "FEVER PITCH // PROJECT ZH-0",
    tag: "Next.js, React 19, TypeScript, Tailwind CSS, Firebase, PWA",
    description:
      "เว็บแอปประเมินและรีวิวอัลบั้มเพลงแบบเต็มอัลบั้มสไตล์ Raw Editorial / Vinyl Pressing Spec Sheet:\n• ค้นหาอัลบั้ม/เพลงไทย-สากลผ่าน iTunes API พร้อมระบบสุ่มอัลบั้ม (Album Roulette) และ Deep Linking\n• ให้คะแนนรายแทร็ก (★ PICK / SKIP / 1–10) คำนวณคะแนนเฉลี่ยรวมอัตโนมัติ และฟังพรีวิวเสียง 30 วินาที\n• ส่งออกการ์ดรีวิวและ Top Chart (9:16 / 4:5 / 1:1) ตรงสเปก Instagram พร้อม Live Mockup Preview\n• รองรับ 3 ธีม (Carbon / Newsprint / Album-Sync ไล่สีตามปกอัลบั้ม) และ Listenlist Crate บน Firebase",
    link: "https://feverpitch-rho.vercel.app",
    github: "https://github.com/theesirichai/fever-pitch-zh0-core",
    image: "/assets/feverpitch-banner.svg",
    progress: 100,
    order: 0,
  },
  {
    id: "proj-stack-zh1",
    title: "STACK // PROJECT ZH-1",
    tag: "Next.js, React 19, TypeScript, Tailwind CSS, Firebase, Tauri, PWA",
    description:
      "Personal All-in-One Workspace สไตล์ Notion แบบ offline-first สำหรับใช้งานคนเดียว ครอบคลุมทั้ง Web, Mobile PWA และ Windows Desktop (.exe):\n• โมดูลครบวงจร: Today Dashboard, Inbox Triage, Calendar, Tasks, Study & Exams, Notes/Graph, Databases, Habits และ Focus Timer\n• ซิงค์ข้อมูลด้วย Firebase Auth + Cloud Firestore พร้อมระบบเก็บ Local Draft ใช้งานออฟไลน์ได้\n• แพ็กเกจเป็นแอป Windows ผ่าน Tauri v2 พร้อม System Tray และ Global Hotkey (Ctrl+Shift+Space) เรียก Quick Capture ได้ทันที",
    link: "",
    github: "https://github.com/theesirichai/stack",
    image: "/assets/stack-banner.svg",
    progress: 100,
    order: 1,
  },
];
