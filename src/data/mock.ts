export type WindowId =
  | "welcome"
  | "now"
  | "projects"
  | "about"
  | "notes"
  | "contact"
  | "archive"
  | "manifesto"
  | "music"
  | "projectDetail";

export interface MockProject {
  id: string;
  code: string;
  title: string;
  category: string;
  year: string;
  status: "SHIPPED" | "IN PROGRESS" | "PROTOTYPE" | "SHELVED";
  progress: number;
  summary: string;
  details: string[];
  stack: string[];
  honestNote: string;
  url?: string;
  github?: string;
  instagram?: string;
  image?: string;
  artwork: "feverpitch" | "monograph" | "phuthana" | "zeza" | "flow";
}

export interface FieldNote {
  id: string;
  date: string;
  title: string;
  body: string;
  tag: string;
  custom?: boolean;
}

export interface NowState {
  updatedAt: string;
  status: string;
  rows: { label: string; value: string }[];
}

export interface SavedMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export const PROFILE = {
  handle: "THEE LABS",
  nickname: "ที",
  fullName: "ธีร์ ดำรงศิริชัย",
  fullNameEn: "Thee Dumrongsirichai",
  role: "Student Creator",
  location: "Khon Kaen, TH",
  code: "KKN · LAB-01",
  email: "qzxthee@gmail.com",
  github: "https://github.com/theesirichai",
  instagram: "https://instagram.com/theesirichai",
  youtube: "https://youtube.com/@theesirichai",
  tagline: "Future made me do it.",
  intro: "สวัสดีครับ ผมชื่อที — นักเรียนสายสร้างสรรค์ที่กำลังลองผิดลองถูกและค่อย ๆ เติบโตไปพร้อมกับสิ่งที่ทำ",
};

export const INITIAL_NOW: NowState = {
  updatedAt: "2026-12-27 · 17:53 ICT",
  status: "RECOVERY",
  rows: [
    {
      label: "FOCUS",
      value: "การเตรียมตัวเข้ามหาลัย",
    },
    {
      label: "EXPLORING",
      value: "เขียนโปรแกรม และการใช้ AI ต่อยอดไอเดียต่าง ๆ",
    },
    {
      label: "LISTENING",
      value: "A Fever You Can't Sweat Out — Panic! at the Disco",
    },
    {
      label: "PRINCIPLE",
      value: "Enjoy.",
    },
  ],
};

export const MOCK_PROJECTS: MockProject[] = [
  {
    id: "feverpitch",
    code: "01 // ZH-0",
    title: "Fever Pitch",
    category: "Music Editorial App",
    year: "2026",
    status: "SHIPPED",
    progress: 100,
    summary:
      "เว็บแอปประเมินและรีวิวอัลบั้มเพลงแบบเต็มอัลบั้ม สไตล์ Raw Editorial / Vinyl Pressing Spec Sheet",
    details: [
      "ค้นหาอัลบั้มไทย-สากลผ่าน iTunes API พร้อมระบบสุ่มอัลบั้ม (Album Roulette)",
      "ให้คะแนนรายแทร็ก (★ PICK / SKIP / 1–10) คำนวณเฉลี่ยรวมอัตโนมัติ พร้อมพรีวิวเสียง 30 วินาที",
      "ส่งออกการ์ดรีวิว 9:16 / 4:5 / 1:1 ตรงสเปก Instagram พร้อม Live Mockup",
      "3 ธีม: Carbon, Newsprint และ Album-Sync ที่ไล่สีตามปกอัลบั้มจริง",
    ],
    stack: ["Next.js", "React 19", "TypeScript", "Tailwind", "Firebase", "PWA"],
    honestNote:
      "เริ่มจากความรู้สึกเบื่อแอปเพลงที่เน้นแต่เพลย์ลิสต์ เลยอยากสร้างพื้นที่ที่ทำให้การฟังทั้งอัลบั้มยังมีความหมายเหมือนถือปกแผ่นเสียง",
    url: "https://feverpitch-rho.vercel.app",
    github: "https://github.com/theesirichai/fever-pitch-zh0-core",
    image: "/projects/feverpitch.png",
    artwork: "feverpitch",
  },
  {
    id: "theelabs",
    code: "02 // LAB",
    title: "Thee Labs",
    category: "Personal Desk & Portfolio",
    year: "2026",
    status: "IN PROGRESS",
    progress: 80,
    summary:
      "พื้นที่เก็บตัวตน โปรเจกต์ ความคิด และของที่กำลังลองทำ ในรูปแบบหน้าต่างเดสก์ท็อปที่เปิด ปิด ลาก และปรับขนาดได้จริง",
    details: [
      "ธีมเดียวถาวร ผสมสีขาว ม่วง ชมพู และฟ้า บนพื้นผิว stipple คลาสสิก",
      "หน้าต่างทุกบานลากได้ ย่อได้ ปรับขนาดได้ และซิงค์กับ URL hash จริง",
      "แก้ไขสถานะ Now, เพิ่ม/ลบ Field Notes และลองส่งข้อความเข้า Inbox ได้ทันที",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "LocalStorage"],
    honestNote:
      "ไม่ได้อยากทำเว็บไว้โชว์ความสมบูรณ์แบบ แค่อยากให้มีมุมเล็ก ๆ ที่เป็นของตัวเองจริง ๆ",
    artwork: "monograph",
  },
  {
    id: "teamphuthana",
    code: "03 // FIRST",
    title: "Team Phuthana",
    category: "First Web Project",
    year: "2025",
    status: "SHELVED",
    progress: 35,
    summary:
      "เว็บจริงจังชิ้นแรกที่ลงมือทำเองทั้งหมด แล้วตัดสินใจพับเก็บไว้เป็นจุดเริ่มต้นของการเรียนรู้",
    details: [
      "เริ่มลองวางหน้าเว็บ โครงสร้าง HTML/CSS และเอาขึ้น GitHub Pages ครั้งแรก",
      "เก็บไว้เป็นหลักฐานว่าเคยเริ่มจากศูนย์จริง ๆ",
    ],
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    honestNote:
      "ทำเว็บจริงจังครั้งแรกเลย ตอนนั้นยังงง ๆ แต่ก็ดีใจที่ได้เริ่มทำจนอัปขึ้นเน็ตได้จริง แล้วก็พับไปตามเวลา",
    url: "https://theesirichai.github.io/teamphuthana.github.io/",
    image: "/projects/teamphuthana.png",
    artwork: "phuthana",
  },
  {
    id: "zeza-clothing",
    code: "04 // SHOP",
    title: "Zeza Clothing",
    category: "Friend's Clothing Store",
    year: "2026",
    status: "PROTOTYPE",
    progress: 55,
    summary:
      "เว็บสำหรับร้านขายเสื้อที่เพื่อนชวนให้มาช่วยทำ (IG: @zeza_brandn)",
    details: [
      "จัดวางหน้าร้านและโครงสร้างเว็บให้เข้ากับแบรนด์เสื้อผ้าของเพื่อน",
      "เก็บโค้ดต้นแบบไว้บน GitHub และเชื่อมกับหน้าร้านจริงบน Instagram",
    ],
    stack: ["Web", "GitHub"],
    honestNote:
      "เป็นโปรเจกต์ที่เพื่อนชวนมาลองทำจริง ได้ฝึกคิดมุมมองของร้านค้าและคนซื้อมากขึ้น",
    url: "https://zeza-clothing.vercel.app/",
    github: "https://github.com/theesirichai/zeza-clothing",
    instagram: "https://www.instagram.com/zeza_brandn",
    image: "/projects/zeza.png",
    artwork: "zeza",
  },
  {
    id: "phuthana-flow",
    code: "05 // TRIP",
    title: "Phuthana Flow",
    category: "Group Expense Splitter",
    year: "2025",
    status: "SHELVED",
    progress: 40,
    summary:
      "ระบบหารเงินกับเพื่อนเวลาไปเที่ยว เคยลองใช้จริงครั้งเดียวตอนไปเที่ยวภูผาม่าน",
    details: [
      "ออกแบบมาช่วยจดค่าใช้จ่ายและหารเงินในกลุ่มเพื่อนระหว่างทริป",
      "เคยลองรีดีไซน์เพื่อปรับการใช้งานให้ดีขึ้น แต่ยังไม่ตอบโจทย์จริงเท่าที่ควร",
    ],
    stack: ["Web App", "Prototype"],
    honestNote:
      "ลองใช้จริงครั้งเดียวตอนไปเที่ยวภูผาม่านแล้วรู้เลยว่ามันยังไม่ค่อยตอบโจทย์ ตอนแรกตั้งใจรีดีไซน์ต่อ แต่สุดท้ายก็พับไปก่อน",
    url: "https://tpu-phuthana-flow.vercel.app/",
    image: "/projects/phuthanaflow.png",
    artwork: "flow",
  },
];

export const ABOUT_SECTIONS = [
  {
    index: "01",
    heading: "Education",
    items: [
      "ม.ปลาย — สายวิทย์-คณิต",
      "กำลังเตรียมตัวเข้ามหาวิทยาลัย",
    ],
  },
  {
    index: "02",
    heading: "Skills & Reality Check",
    items: [
      "IT Support & แก้ปัญหาเฉพาะหน้าด้านคอมพิวเตอร์",
      "ไม่ได้ถนัดทุก stack — พอมีพื้นฐานและกำลังใช้ AI ช่วยต่อยอด",
      "บอกตรง ๆ ว่ายังเขียนโค้ดเองไม่เก่งมาก ต้องฝึกและพัฒนาอีกเยอะ",
    ],
  },
  {
    index: "03",
    heading: "Off-Screen",
    items: [
      "เตะฟุตบอล, วิ่ง, ตีแบต",
      "เล่นเกม",
      "ทำช่อง YouTube (theesirichai)",
    ],
  },
];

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

export const ARCHIVE_SCRAPS = [
  {
    file: "readme.txt",
    size: "0.9 KB",
    date: "2026-12-27",
    content:
      "จริง ๆ ก็มีโปรเจกต์ที่พับเก็บไปเยอะ มีทำแล้วก็ไม่เวิร์กตั้งหลายอัน\nมุกตลกก็ไม่มี\n\nส่วนเรื่องความรักก็ไม่มีหรอก\n\n— ที",
  },
  {
    file: "shelved.log",
    size: "0.4 KB",
    date: "2026-12-15",
    content:
      "• ไอเดียที่ทำค้างไว้แล้วรู้สึกไม่ใช่ → พับเก็บเงียบ ๆ\n• บั๊กที่แก้ไม่ได้จนปิดคอมไปเตะบอลก่อน → กลับมาแก้ทีหลัง\n• ของที่ไม่เวิร์กก็แค่บทเรียนไว้ทำอันถัดไป",
  },
];

export const MANIFESTO_LINES = [
  {
    index: "01",
    text: "Future made me do it.",
  },
  {
    index: "02",
    text: "Waiting for the end.",
  },
  {
    index: "03",
    text: "Enjoy.",
  },
];
