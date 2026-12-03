"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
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
  const randomPick = () => setIndex((prev) => (prev + 5) % PRODUCTS.length);

  return (
    <section id="roulette" className="scroll-mt-20 border-y border-[#000000] bg-[#1D1D1B] text-[#FFFFFF]">
      <div className="mx-auto max-w-[1440px] grid lg:grid-cols-12">
        {/* Left: Editorial Index Pitch */}
        <div className="lg:col-span-5 p-[30px] lg:p-[48px] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#FFFFFF]/20">
          <div>
            <p className="text-[12px] uppercase text-[#D9D9D9] flex items-center gap-2">
              <span className="h-[6px] w-[6px] rounded-full bg-[#FB2C36]" />
              <span>{locale === "fr" ? "SÉLECTION EXPRESS" : "QUICK MATCH INDEX"}</span>
            </p>
            <h2 className="mt-4 text-[30px] leading-[36px] font-normal uppercase text-[#FFFFFF]">
              {locale === "fr"
                ? "PAS D'IDÉE ? LAISSEZ LE CATALOGUE CHOISIR."
                : "NO IDEA YET? FLIP THROUGH THE CATALOG."}
            </h2>
            <p className="mt-4 text-[16px] leading-[24px] text-[#D9D9D9]">
              {locale === "fr"
                ? "Parcourez les objets un par un : passez au suivant ou ajoutez directement votre coup de cœur au coffret."
                : "Step through curated objects one by one—skip or save instant winners directly into your box."}
            </p>
          </div>

          <div className="mt-10 flex items-center justify-between text-[12px] uppercase text-[#D9D9D9]">
            <span>
              {String((index % PRODUCTS.length) + 1).padStart(2, "0")} /{" "}
              {String(PRODUCTS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={randomPick}
              className="underline underline-offset-4 hover:text-[#FFFFFF] cursor-pointer"
            >
              {locale === "fr" ? "TIRAGE ALÉATOIRE" : "RANDOM JUMP"}
            </button>
          </div>
        </div>

        {/* Right: Active Object */}
        <div className="lg:col-span-7 p-[30px] lg:p-[48px] grid sm:grid-cols-12 gap-8 items-center">
          <Link
            href={`/${locale}/product/${current.slug}`}
            className="sm:col-span-5 block aspect-square border border-[#FFFFFF]/20 group"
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

          <div className="sm:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-[12px] uppercase text-[#D9D9D9]">
              <span>{category?.label[locale]}</span>
              <span>/</span>
              <span>~{formatMoney(current.prices[storefront.currency], storefront)}</span>
              <span>/</span>
              <span>★ {current.rating.toFixed(1)}</span>
            </div>

            <Link href={`/${locale}/product/${current.slug}`}>
              <h3 className="text-[24px] leading-[30px] font-normal text-[#FFFFFF] hover:text-[#D9D9D9] transition-colors">
                {current.title[locale]}
              </h3>
            </Link>

            <p className="text-[14px] leading-[22px] text-[#D9D9D9]">
              {current.pitch[locale]}
            </p>

            <div className="pt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={nextPick}
                className="h-[44px] border border-[#FFFFFF] px-5 text-[12px] font-medium uppercase text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] transition-colors cursor-pointer"
              >
                {locale === "fr" ? "SUIVANT →" : "NEXT →"}
              </button>

              <button
                type="button"
                onClick={() => toggleItem(current.slug)}
                className={`h-[44px] inline-flex items-center gap-1.5 border border-[#FFFFFF] px-5 text-[12px] font-medium uppercase transition-colors cursor-pointer ${
                  inBox
                    ? "bg-[#FFFFFF] text-[#000000]"
                    : "bg-transparent text-[#FFFFFF] hover:bg-[#FFFFFF]/10"
                }`}
              >
                {inBox ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                <span>{locale === "fr" ? "COFFRET" : "BOX"}</span>
              </button>

              <a
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="h-[44px] inline-flex items-center gap-1 bg-[#FFFFFF] px-5 text-[12px] font-medium uppercase text-[#000000] hover:bg-[#D9D9D9] transition-colors"
              >
                <span>AMAZON</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
