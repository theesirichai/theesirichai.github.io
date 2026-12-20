# THEESIRICHAI // Refresh (FeverPitch Aesthetic + Firebase CMS)

เว็บพอร์ตส่วนตัวสไตล์เดียวกับ **FeverPitch** — Brutalist editorial, crisp 0px borders, monospace telemetry, ค่าเริ่มต้นธีมสว่าง **Newsprint (Light)** สลับเป็น **Carbon (Dark)** ได้ทันที และเชื่อมต่อกับ **Firebase (`thee-portfolio`)** เดิมจาก `legacy/portweb`

## Stack
- **Next.js 16 (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS 3.4** (ระบบสี `raw.*` เหมือน `feverpitch`)
- **Lucide React**
- **Firebase 11** (Auth Email/Google + Firestore collections เดิม: `portweb_posts` สำหรับ `config_home_data` / `config_about_me`, `portweb_projects`, `portweb_messages`)

## ฟีเจอร์หลัก
- `/` — หน้า Home, GitHub Live Stats & Repos, Quick Contact ส่งเข้า Firestore Inbox
- `/projects` — การ์ดโปรเจกต์, หลอด `%`, ตัวกรองสถานะ (`all` / `completed` / `in-progress`), ตัวกรอง `#tag`, ค้นหา
- `/about` — แนะนำตัว, Education, Skills Matrix, Hobbies, แกลเลอรีรูปภาพ
- **Admin CMS (กดปุ่ม `ADMIN` มุมขวาบน):**
  - ล็อกอินด้วย Email/Password หรือ Google (จำกัดเฉพาะ `NEXT_PUBLIC_ADMIN_EMAILS`, ค่าเริ่มต้น `thee3938@gmail.com`)
  - แก้ไข Home, โปรไฟล์ Sidebar, โซเชียล, GitHub username, อีเมลติดต่อ + อัปโหลดรูปโปรไฟล์ (บีบอัด WebP อัตโนมัติ)
  - แก้ไข About Me + แนบรูป
  - เพิ่ม / แก้ไข / ลบโปรเจกต์ และเลื่อนแถบ `%` บันทึกขึ้น Firestore ทันที
  - เปิดกล่อง **INBOX** ดูและลบข้อความติดต่อจากหน้าแรก

## การรันในเครื่อง
```powershell
npm install
npm run dev
```

## Build / Deploy
```powershell
npm run build
npm run start
```
