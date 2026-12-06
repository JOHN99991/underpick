"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Plus, Shuffle } from "lucide-react";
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

  const nextPick = () => setIndex((prev) => (prev + 1) % PRODUCTS.length);
  const randomPick = () => setIndex((prev) => (prev + 7) % PRODUCTS.length);

  return (
    <section id="roulette" className="scroll-mt-24 mx-auto max-w-7xl px-5 sm:px-8">
      <div className="rounded-3xl border border-[#E5DFD3] bg-[#EDE8DD] p-7 sm:p-11 grid lg:grid-cols-12 gap-8 items-center">
        {/* Left Editorial Pitch */}
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4CCB9] bg-[#FFFFFF] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
            <Shuffle className="h-3 w-3" />
            {locale === "fr" ? "EXPLORATION ALÉATOIRE" : "OBJECT DISCOVERY"}
          </span>

          <h2 className="font-editorial text-[28px] sm:text-[34px] leading-[1.2] font-bold text-[#1C1B19]">
            {locale === "fr"
              ? "Feuilleter l'inventaire pièce par pièce."
              : "Flip through the studio archive one object at a time."}
          </h2>

          <p className="text-[15px] leading-relaxed text-[#6E6A63]">
            {locale === "fr"
              ? "De la bobine PLA mat couleur argile au tournevis en aluminium anodisé : découvrez une pièce au hasard et épinglez vos favoris."
              : "From terracotta matte PLA spools to silent solid-oak bedside clocks: cycle through vetted finds and save your favorites."}
          </p>

          <div className="flex items-center gap-4 pt-1 font-mono text-[12px] text-[#6E6A63]">
            <span className="font-semibold text-[#1C1B19]">
              N° {String((index % PRODUCTS.length) + 1).padStart(2, "0")} /{" "}
              {String(PRODUCTS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={randomPick}
              className="underline underline-offset-4 text-[#C65D3B] hover:text-[#1C1B19] cursor-pointer"
            >
              {locale === "fr" ? "Tirer une autre pièce" : "Shuffle archive"}
            </button>
          </div>
        </div>

        {/* Right Studio Object Card */}
        <div className="lg:col-span-7 rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] p-5 sm:p-7 grid sm:grid-cols-12 gap-6 items-center">
          <Link
            href={`/${locale}/product/${current.slug}`}
            className="sm:col-span-5 block aspect-square rounded-xl overflow-hidden border border-[#EFECE4] group"
          >
            <ProductArtwork
              category={current.category}
              emoji={current.badgeEmoji}
              title={current.title[locale]}
              imageUrl={current.imageUrl}
              size="md"
            />
          </Link>

          <div className="sm:col-span-7 space-y-2.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6A63]">
              <span>{category?.label[locale]}</span>
              <span>·</span>
              <span className="text-[#1C1B19]">★ {current.rating.toFixed(1)}</span>
            </div>

            <Link href={`/${locale}/product/${current.slug}`}>
              <h3 className="font-editorial text-[21px] leading-[1.3] font-semibold text-[#1C1B19] hover:text-[#C65D3B] transition-colors">
                {current.title[locale]}
              </h3>
            </Link>

            <p className="font-mono text-[16px] font-semibold text-[#C65D3B]">
              ~{formatMoney(current.prices[storefront.currency], storefront)}
            </p>

            <p className="text-[14px] leading-relaxed text-[#6E6A63] line-clamp-3">
              {current.pitch[locale]}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={nextPick}
                className="h-[40px] rounded-full border border-[#DDD6C7] bg-[#F6F3EC] px-4 text-[12px] font-semibold text-[#1C1B19] hover:border-[#1C1B19] cursor-pointer"
              >
                {locale === "fr" ? "Pièce suivante →" : "Next object →"}
              </button>

              <button
                type="button"
                onClick={() => toggleItem(current.slug)}
                className={`h-[40px] inline-flex items-center gap-1.5 rounded-full border px-4 text-[12px] font-semibold cursor-pointer ${
                  inBox
                    ? "border-[#1C1B19] bg-[#EDE8DD] text-[#1C1B19]"
                    : "border-[#E5DFD3] bg-[#FFFFFF] text-[#1C1B19] hover:border-[#1C1B19]"
                }`}
              >
                {inBox ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                <span>{locale === "fr" ? "Sélection" : "Kit"}</span>
              </button>

              <a
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="h-[40px] inline-flex items-center gap-2 rounded-full bg-[#1C1B19] px-4 text-[12px] font-semibold text-[#FFFFFF] hover:bg-[#C65D3B] transition-colors"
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
