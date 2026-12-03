import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UnderPick | Curated Amazon Objects by Budget",
  description:
    "Hand-picked Amazon gifts, tech desk gear, kitchen gadgets, cozy home picks, and family games tailored to your exact budget.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#F7F5F0] text-[#18181B]">
        {children}
      </body>
    </html>
  );
}
