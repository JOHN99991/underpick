import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UnderPick — Curated Amazon Finds by Budget",
  description:
    "Curated Amazon gifts, desk tech, kitchen tools, cozy home objects, and games organized by budget.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#FFFFFF] text-[#204E4A]">
        {children}
      </body>
    </html>
  );
}
