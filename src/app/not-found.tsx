import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="border border-raw-border bg-raw-panel p-6 sm:p-10 space-y-5">
      <div className="inline-flex items-center gap-2 px-2.5 py-1 border border-raw-accent bg-raw-accent/10 font-mono text-xs font-bold text-raw-accent uppercase tracking-wider">
        <span className="w-2 h-2 bg-raw-accent inline-block" />
        ERROR 404 // NOT FOUND
      </div>
      <h2 className="text-3xl sm:text-4xl font-black text-raw-paper tracking-tight uppercase">
        PAGE NOT FOUND
      </h2>
      <p className="text-sm text-raw-muted max-w-md leading-relaxed">
        หน้าที่คุณพยายามเข้าถึงอาจถูกย้าย ถูกลบไปแล้ว หรือ URL ไม่ถูกต้อง
      </p>
      <div className="flex flex-wrap gap-2.5 font-mono text-xs">
        <Link
          href="/"
          className="btn-tactile px-4 py-2.5 bg-raw-paper text-raw-bg font-black uppercase tracking-wider inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          BACK HOME
        </Link>
        <Link
          href="/projects"
          className="btn-tactile px-4 py-2.5 border border-raw-border bg-raw-bg hover:border-raw-paper text-raw-paper font-bold uppercase tracking-wider"
        >
          VIEW PROJECTS
        </Link>
      </div>
    </div>
  );
}
