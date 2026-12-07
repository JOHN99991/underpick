import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UnderPick — Slow Tech, 3D Printing & Intentional Hardware by Budget",
  description:
    "Curated Amazon hardware by budget: Dumbphones & Digital Detox, Beginner 3D Printing, AI Productivity Desk, Film Photography, Retro Audio & EDC Repair.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#F6F3EC] text-[#1C1B19]">
        {children}
      </body>
    </html>
  );
}
