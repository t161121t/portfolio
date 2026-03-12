import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "石橋 統伍 | Software Engineer Portfolio",
  description:
    "ユーザー体験を追求し、技術で価値を創造するソフトウェアエンジニアのポートフォリオサイト。",
  keywords: ["ポートフォリオ", "エンジニア", "React", "Next.js", "TypeScript"],
  openGraph: {
    title: "石橋 統伍 | Software Engineer Portfolio",
    description:
      "ユーザー体験を追求し、技術で価値を創造するソフトウェアエンジニアのポートフォリオサイト。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
