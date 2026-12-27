import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, IBM_Plex_Sans_Thai } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const ibmPlexThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-thai",
  display: "swap",
});

export const metadata: Metadata = {
  title: "THEE LABS",
  description:
    "Personal desktop space of Thee Dumrongsirichai (ที). Student creator from Khon Kaen. Future made me do it.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="th"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${ibmPlexThai.variable}`}
    >
      <body className="font-sans selection:bg-[var(--ink)] selection:text-[var(--win)]">
        {children}
      </body>
    </html>
  );
}
