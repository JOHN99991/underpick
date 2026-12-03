"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Heart, Shuffle, X } from "lucide-react";
import {
  buildAmazonAffiliateUrl,
  formatMoney,
  type Locale,
} from "@/config/affiliates";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { useStorefront } from "./StorefrontProvider";
import { useGiftBox } from "./GiftBoxProvider";
import { ProductArtwork } from "./ProductArtwork";

export function QuickMatchRoulette({ locale }: { locale: Locale }) {
  const { storefront } = useStorefront();
  const { toggleItem, hasItem } = useGiftBox();
  const [index, setIndex] = useState(0);

  const current = PRODUCTS[index % PRODUCTS.length];
  const category = CATEGORIES.find((c) => c.id === current.category);
  const inBox = hasItem(current.slug);
  const amazonUrl = buildAmazonAffiliateUrl({
    storefront,
    asins: current.asins,
    searchQuery: current.searchQuery,
  });

  const nextPick = () => {
    setIndex((prev) => (prev + 1) % PRODUCTS.length);
  };

  const randomPick = () => {
    const next = (index + 3 + (index % 5)) % PRODUCTS.length;
    setIndex(next);
  };

  return (
    <section
      id="roulette"
      className="scroll-mt-24 rounded-3xl border border-[#E5E0D8] bg-[#18181B] text-white overflow-hidden"
    >
      <div className="grid lg:grid-cols-12">
        {/* Left editorial pitch */}
        <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F59E0B]">
              <Shuffle className="h-3.5 w-3.5" />
              {locale === "fr" ? "MODE DÉCOUVERTE RAPIDE" : "QUICK MATCH MODE"}
            </span>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-bold leading-tight text-white">
              {locale === "fr"
                ? "Pas d'idée ? Laissez le hasard décider."
                : "No idea yet? Let serendipity pick."}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {locale === "fr"
                ? "Faites défiler nos pépites une par une : passez ce qui ne convient pas, ou ajoutez directement votre coup de cœur dans votre coffret."
                : "Flip through our vetted catalog one object at a time—skip what doesn't fit, or save instant winners straight to your Gift Box."}
            </p>
          </div>

          <div className="mt-8 flex items-center justify-between text-xs font-mono text-zinc-500">
            <span>
              {String((index % PRODUCTS.length) + 1).padStart(2, "0")} /{" "}
              {String(PRODUCTS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={randomPick}
              className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>{locale === "fr" ? "Surprise aléatoire" : "Random surprise"}</span>
            </button>
          </div>
        </div>

        {/* Right interactive card */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col sm:flex-row gap-6 items-center">
          <Link
            href={`/${locale}/product/${current.slug}`}
            className="w-full sm:w-56 h-56 shrink-0 rounded-2xl overflow-hidden border border-zinc-700 group"
          >
            <ProductArtwork
              category={current.category}
              emoji={current.badgeEmoji}
              title={current.title[locale]}
              imageUrl={current.imageUrl}
              size="md"
              indexNumber={String((index % PRODUCTS.length) + 1).padStart(2, "0")}
            />
          </Link>

          <div className="flex-1 space-y-3.5 w-full">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              <span>{category?.label[locale]}</span>
              <span>•</span>
              <span className="text-[#F59E0B] font-bold">
                ~{formatMoney(current.prices[storefront.currency], storefront)}
              </span>
              <span>•</span>
              <span>★ {current.rating.toFixed(1)}</span>
            </div>

            <Link href={`/${locale}/product/${current.slug}`}>
              <h3 className="font-editorial text-2xl font-bold text-white hover:text-[#F59E0B] transition-colors">
                {current.title[locale]}
              </h3>
            </Link>

            <p className="text-sm leading-relaxed text-zinc-300">
              {current.pitch[locale]}
            </p>

            {/* Swipe-style Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={nextPick}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-bold text-zinc-300 hover:border-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                <span>{locale === "fr" ? "Suivant" : "Skip"}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleItem(current.slug)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                  inBox
                    ? "bg-[#3F5E3B] text-white"
                    : "bg-white text-[#18181B] hover:bg-[#F7F5F0]"
                }`}
              >
                {inBox ? <Check className="h-3.5 w-3.5" /> : <Heart className="h-3.5 w-3.5 text-[#D94E28]" />}
                <span>
                  {inBox
                    ? locale === "fr"
                      ? "Dans le coffret"
                      : "In Gift Box"
                    : locale === "fr"
                    ? "Ajouter au coffret"
                    : "Save to Box"}
                </span>
              </button>

              <a
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="inline-flex items-center gap-1 rounded-full bg-[#D94E28] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#C0411E] transition-colors"
              >
                <span>Amazon</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
