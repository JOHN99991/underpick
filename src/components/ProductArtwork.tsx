"use client";

import React, { useState } from "react";
import { resolvePublicAsset } from "@/config/site";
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
    const resolvedSrc = resolvePublicAsset(imageUrl);
    const isAmazonPackshot = imageUrl.includes("media-amazon.com");
    return (
      <div
        className={`relative h-full w-full overflow-hidden ${
          isAmazonPackshot ? "bg-[#FFFFFF] p-5 flex items-center justify-center" : "bg-[#F4EFE6]"
        }`}
        data-category={category}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={resolvedSrc}
          alt={title}
          onError={() => setImgError(true)}
          className={
            isAmazonPackshot
              ? "max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
              : "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          }
          loading="lazy"
        />
      </div>
    );
  }

  const emojiSize =
    size === "lg" ? "text-6xl" : size === "sm" ? "text-3xl" : "text-4xl";

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#EDE8DD] flex items-center justify-center select-none"
      aria-label={title}
      data-category={category}
    >
      <div className="h-24 w-24 rounded-2xl bg-[#FFFFFF] border border-[#E5DFD3] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <span className={emojiSize} role="img" aria-hidden="true">
          {emoji}
        </span>
      </div>
    </div>
  );
}
