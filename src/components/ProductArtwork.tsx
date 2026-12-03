"use client";

import React, { useState } from "react";
import type { CategoryId } from "@/data/catalog";

export function ProductArtwork({
  category,
  emoji,
  title,
  imageUrl,
  size = "md",
}: {
  category: CategoryId;
  emoji: string;
  title: string;
  imageUrl?: string;
  size?: "sm" | "md" | "lg";
  indexNumber?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <div
        className="relative h-full w-full overflow-hidden bg-[#F2F3F4]"
        data-category={category}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={title}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
    );
  }

  const emojiSize =
    size === "lg" ? "text-8xl" : size === "sm" ? "text-5xl" : "text-6xl";

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#F2F3F4] flex items-center justify-center select-none"
      aria-label={title}
      data-category={category}
    >
      <div className="h-36 w-36 rounded-full bg-[#FFFFFF]/85 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <span className={emojiSize} role="img" aria-hidden="true">
          {emoji}
        </span>
      </div>
    </div>
  );
}
