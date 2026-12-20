import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PortfolioProvider } from "@/components/PortfolioContext";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "THEESIRICHAI // Personal Portfolio & Dev Log",
  description:
    "พื้นที่เก็บผลงาน บันทึกการพัฒนา และความคืบหน้าโปรเจกต์ของ ธีร์ ดำรงศิริชัย (Thee Dumrongsirichai)",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0F0F0E" },
    { media: "(prefers-color-scheme: light)", color: "#EAE6DF" },
  ],
  width: "device-width",
  initialScale: 1,
};

const THEME_BOOTSTRAP_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem("portweb_theme_v3");
    var theme = (saved === "carbon" || saved === "newsprint") ? saved : "newsprint";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" data-theme="newsprint" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }}
        />
      </head>
      <body className="min-h-screen bg-raw-bg text-raw-paper selection:bg-raw-paper selection:text-raw-bg">
        <PortfolioProvider>
          <AppShell>{children}</AppShell>
        </PortfolioProvider>
      </body>
    </html>
  );
}
