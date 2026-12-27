import type { Metadata } from "next";
import { Anybody, Overpass } from "next/font/google";
import "./globals.css";

const overpass = Overpass({ subsets: ["latin"], variable: "--font-overpass" });
// The width axis lets headlines go from poster-condensed to sign-wide.
const anybody = Anybody({ subsets: ["latin"], variable: "--font-anybody", axes: ["wdth"] });

export const metadata: Metadata = {
  title: "Abishkar Rai, Software Engineer in Sydney",
  description:
    "Abishkar Rai is a software engineer in Sydney who builds AI agents, APIs and release pipelines for FinTech lending with TypeScript, C#, Azure and AWS.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${overpass.variable} ${anybody.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
