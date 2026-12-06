import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UnderPick — Slow Tech, Impression 3D & Objets Malins par Budget",
  description:
    "Sélection éditoriale d'objets Amazon par budget : Dumbphones & Déconnexion, Impression 3D, Setup IA, Photo Argentique, Audio Rétro & Atelier EDC.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#F6F3EC] text-[#1C1B19]">
        {children}
      </body>
    </html>
  );
}
