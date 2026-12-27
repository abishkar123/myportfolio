import type { Metadata } from "next";
import { Overpass } from "next/font/google";
import "./globals.css";

// Overpass descends from Highway Gothic, the road-sign alphabet.
const overpass = Overpass({ subsets: ["latin"], variable: "--font-overpass" });

export const metadata: Metadata = {
  title: "Abishkar Rai, Software Engineer in Sydney",
  description:
    "Abishkar Rai is a software engineer in Sydney who builds AI agents and full-stack web applications with TypeScript, React, Next.js, Node.js, AWS and Azure.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={overpass.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
