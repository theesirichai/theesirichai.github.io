import type { MockProject } from "@/types/lab";

export const MOCK_PROJECTS: MockProject[] = [
  {
    id: "feverpitch",
    code: "01 // ZH-0",
    title: "Fever Pitch",
    category: "Music Editorial App",
    year: "2026",
    status: "SHIPPED",
    progress: 100,
    accent: "#D9381E",
    role: "Design & Build (Solo)",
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
    lesson:
      "การออกแบบจากความชอบส่วนตัวจริง ๆ ทำให้ใส่ใจดีเทลเล็ก ๆ ได้นานกว่าทำตามเทรนด์",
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
    accent: "#7A58E8",
    role: "Creator & Curator",
    summary:
      "พื้นที่เก็บตัวตน โปรเจกต์ ความคิด และของที่กำลังลองทำ ในรูปแบบหน้าต่างเดสก์ท็อปที่เปิด ปิด ลาก และปรับขนาดได้จริง",
    details: [
      "ธีมเดียวถาวร ผสมสีขาว ม่วง ชมพู และฟ้า บนพื้นผิว stipple คลาสสิก",
      "หน้าต่างทุกบานลากได้ ย่อได้ ปรับขนาดได้ และซิงค์กับ URL hash จริง",
      "เชื่อม Firebase จริงสำหรับส่งข้อความ, แก้ Now Index และ Field Notes",
      "มี Tape Deck เชื่อม iTunes API ฟังอัลบั้มที่กำลังอินอยู่ได้ทันที",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Firebase"],
    honestNote:
      "ไม่ได้อยากทำเว็บไว้โชว์ความสมบูรณ์แบบ แค่อยากให้มีมุมเล็ก ๆ ที่เป็นของตัวเองจริง ๆ",
    lesson:
      "ความเรียบที่เลือกมาอย่างตั้งใจ มีพลังกว่าฟีเจอร์ที่ยัดเข้ามาให้ดูเยอะ",
    url: "https://theesirichai.github.io/",
    github: "https://github.com/theesirichai/theesirichai.github.io",
    image: "/projects/theelabs.png",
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
    accent: "#3B82D6",
    role: "First Solo Build",
    summary:
      "เว็บจริงจังชิ้นแรกที่ลงมือทำเองทั้งหมด แล้วตัดสินใจพับเก็บไว้เป็นจุดเริ่มต้นของการเรียนรู้",
    details: [
      "เริ่มลองวางหน้าเว็บ โครงสร้าง HTML/CSS และเอาขึ้น GitHub Pages ครั้งแรก",
      "เก็บไว้เป็นหลักฐานว่าเคยเริ่มจากศูนย์จริง ๆ",
    ],
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    honestNote:
      "ทำเว็บจริงจังครั้งแรกเลย ตอนนั้นยังงง ๆ แต่ก็ดีใจที่ได้เริ่มทำจนอัปขึ้นเน็ตได้จริง แล้วก็พับไปตามเวลา",
    lesson:
      "งานชิ้นแรกไม่จำเป็นต้องสวยที่สุด แค่ต้องกด deploy ออกไปได้จริงสักครั้ง",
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
    accent: "#C8568C",
    role: "Storefront Dev",
    summary:
      "เว็บสำหรับร้านขายเสื้อที่เพื่อนชวนให้มาช่วยทำ (IG: @zeza_brandn)",
    details: [
      "จัดวางหน้าร้านและโครงสร้างเว็บให้เข้ากับแบรนด์เสื้อผ้าของเพื่อน",
      "เก็บโค้ดต้นแบบไว้บน GitHub และเชื่อมกับหน้าร้านจริงบน Instagram",
    ],
    stack: ["Web", "GitHub", "Vercel"],
    honestNote:
      "เป็นโปรเจกต์ที่เพื่อนชวนมาลองทำจริง ได้ฝึกคิดมุมมองของร้านค้าและคนซื้อมากขึ้น",
    lesson:
      "ทำเว็บให้คนอื่นใช้จริง ต้องคิดถึงคนที่กดเข้ามาซื้อของมากกว่าความเท่ของโค้ด",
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
    accent: "#1E7E8C",
    role: "Concept & Prototype",
    summary:
      "ระบบหารเงินกับเพื่อนเวลาไปเที่ยว เคยลองใช้จริงครั้งเดียวตอนไปเที่ยวภูผาม่าน",
    details: [
      "ออกแบบมาช่วยจดค่าใช้จ่ายและหารเงินในกลุ่มเพื่อนระหว่างทริป",
      "เคยลองรีดีไซน์เพื่อปรับการใช้งานให้ดีขึ้น แต่ยังไม่ตอบโจทย์จริงเท่าที่ควร",
    ],
    stack: ["Web App", "Vercel", "Prototype"],
    honestNote:
      "ลองใช้จริงครั้งเดียวตอนไปเที่ยวภูผาม่านแล้วรู้เลยว่ามันยังไม่ค่อยตอบโจทย์ ตอนแรกตั้งใจรีดีไซน์ต่อ แต่สุดท้ายก็พับไปก่อน",
    lesson:
      "เอาไปลองใช้จริงแค่ครั้งเดียว บอกปัญหาได้ชัดกว่านั่งคิดหน้าคอมเป็นเดือน",
    url: "https://tpu-phuthana-flow.vercel.app/",
    image: "/projects/phuthanaflow.png",
    artwork: "flow",
  },
];
