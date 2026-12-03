import React from "react";
import { Coffee, Home, Laptop, PawPrint, Puzzle } from "lucide-react";
import type { CategoryId } from "@/data/catalog";

const EDITORIAL_THEMES: Record<
  CategoryId,
  {
    bg: string;
    shapeA: string;
    shapeB: string;
    ink: string;
    tag: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  tech: {
    bg: "bg-[#EAEFF2]",
    shapeA: "bg-[#D5E1E8]",
    shapeB: "bg-[#18181B]",
    ink: "text-[#1E293B]",
    tag: "EDITION TECH",
    Icon: Laptop,
  },
  kitchen: {
    bg: "bg-[#F3EAE2]",
    shapeA: "bg-[#E7D4C3]",
    shapeB: "bg-[#C2410C]",
    ink: "text-[#431407]",
    tag: "ATELIER CAFÉ",
    Icon: Coffee,
  },
  kids: {
    bg: "bg-[#F4EBE6]",
    shapeA: "bg-[#EACDC2]",
    shapeB: "bg-[#D94E28]",
    ink: "text-[#3B1810]",
    tag: "ESPRIT JEU",
    Icon: Puzzle,
  },
  home: {
    bg: "bg-[#EEECE6]",
    shapeA: "bg-[#DDD7C9]",
    shapeB: "bg-[#3F5E3B]",
    ink: "text-[#292524]",
    tag: "MAISON OBJS",
    Icon: Home,
  },
  pets: {
    bg: "bg-[#E9EFE8]",
    shapeA: "bg-[#CFE0CC]",
    shapeB: "bg-[#2F5233]",
    ink: "text-[#143318]",
    tag: "COMPAGNON",
    Icon: PawPrint,
  },
};

export function ProductArtwork({
  category,
  emoji,
  title,
  imageUrl,
  size = "md",
  indexNumber,
}: {
  category: CategoryId;
  emoji: string;
  title: string;
  imageUrl?: string;
  size?: "sm" | "md" | "lg";
  indexNumber?: string;
}) {
  if (imageUrl) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-white flex items-center justify-center p-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={title}
          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
    );
  }

  const theme = EDITORIAL_THEMES[category];
  const Icon = theme.Icon;
  const boxSize =
    size === "lg"
      ? "h-36 w-36 text-6xl"
      : size === "sm"
      ? "h-16 w-16 text-3xl"
      : "h-24 w-24 text-5xl";

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${theme.bg} flex items-center justify-center select-none`}
      aria-label={title}
    >
      {/* Architectural editorial background shapes */}
      <div
        className={`absolute -right-8 -bottom-10 h-40 w-40 rounded-full ${theme.shapeA} opacity-80 transition-transform duration-500 group-hover:scale-110`}
      />
      <div
        className={`absolute -left-6 -top-6 h-24 w-24 rounded-full border border-black/10`}
      />

      {/* Top editorial micro-label */}
      <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 text-[10px] font-mono font-semibold tracking-widest uppercase text-black/45">
        <Icon className="h-3 w-3" />
        <span>{theme.tag}</span>
      </div>

      {indexNumber && (
        <span className="absolute bottom-3 right-3.5 font-editorial italic text-sm text-black/35">
          n°{indexNumber}
        </span>
      )}

      {/* Framed studio object card */}
      <div className="relative z-10 flex flex-col items-center">
        <div
          className={`${boxSize} rounded-2xl bg-white/95 border border-black/8 shadow-[0_12px_28px_-12px_rgba(24,24,27,0.18)] flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_32px_-12px_rgba(24,24,27,0.24)]`}
        >
          <span role="img" aria-hidden="true">
            {emoji}
          </span>
        </div>
      </div>
    </div>
  );
}
