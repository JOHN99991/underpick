import React from "react";
import type { CategoryId } from "@/data/catalog";

const CATEGORY_INDEX_LABELS: Record<CategoryId, string> = {
  tech: "01 / TECH",
  kitchen: "02 / KITCHEN",
  kids: "03 / PLAY",
  home: "04 / HOME",
  pets: "05 / PETS",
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
      <div className="relative h-full w-full overflow-hidden bg-[#F3F3F3] flex items-center justify-center p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={title}
          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
    );
  }

  const emojiSize =
    size === "lg" ? "text-7xl" : size === "sm" ? "text-4xl" : "text-5xl";

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#F3F3F3] flex items-center justify-center select-none"
      aria-label={title}
    >
      {/* Subtle architectural crosshair lines */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-black/[0.04]" />
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-black/[0.04]" />

      {/* Bottom-left catalog code */}
      <span className="absolute bottom-3 left-3 text-[11px] font-normal uppercase text-[#6C6C6C]">
        {CATEGORY_INDEX_LABELS[category]}
      </span>

      {indexNumber && (
        <span className="absolute bottom-3 right-3 text-[11px] font-normal uppercase text-[#6C6C6C]">
          NO. {indexNumber}
        </span>
      )}

      <div
        className={`relative z-10 ${emojiSize} transition-transform duration-300 group-hover:scale-105`}
      >
        <span role="img" aria-hidden="true">
          {emoji}
        </span>
      </div>
    </div>
  );
}
