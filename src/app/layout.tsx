import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const title = `${profile.name} · ${profile.title}`;

export const metadata: Metadata = {
  title,
  description: profile.summary,
  openGraph: { title, description: profile.summary, type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} antialiased`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
