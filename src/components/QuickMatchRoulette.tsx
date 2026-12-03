"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus, Shuffle } from "lucide-react";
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
    <section id="roulette" className="scroll-mt-24 mx-auto max-w-[1440px] px-5 sm:px-10">
      <div className="rounded-[40px] bg-[#204E4A] p-8 sm:p-12 text-[#FFFFFF] grid lg:grid-cols-12 gap-10 items-center">
        {/* Left Pitch */}
        <div className="lg:col-span-5 space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E1E53F] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[1px] text-[#204E4A]">
            <Shuffle className="h-3.5 w-3.5" />
            {locale === "fr" ? "MODE SURPRISE" : "QUICK MATCH"}
          </span>

          <h2 className="text-[32px] sm:text-[38px] leading-[1.25] font-medium">
            {locale === "fr" ? (
              <>
                Pas d&apos;idée ? Laissez le <strong className="font-bold text-[#E1E53F]">hasard</strong> décider.
              </>
            ) : (
              <>
                No idea yet? Let <strong className="font-bold text-[#E1E53F]">serendipity</strong> pick.
              </>
            )}
          </h2>

          <p className="text-[16px] leading-relaxed text-[#B3C3C1]">
            {locale === "fr"
              ? "Faites défiler nos pépites une par une et ajoutez instantanément vos coups de cœur dans votre coffret."
              : "Flip through curated Amazon finds one by one and save instant winners into your Gift Box."}
          </p>

          <div className="flex items-center gap-4 pt-2 text-[14px] text-[#B3C3C1]">
            <span className="font-semibold text-[#FFFFFF]">
              {String((index % PRODUCTS.length) + 1).padStart(2, "0")} /{" "}
              {String(PRODUCTS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={randomPick}
              className="underline underline-offset-4 text-[#E1E53F] hover:text-[#FFFFFF] cursor-pointer"
            >
              {locale === "fr" ? "Surprise aléatoire" : "Random surprise"}
            </button>
          </div>
        </div>

        {/* Right Floating Cloud Card */}
        <div className="lg:col-span-7 rounded-[30px] bg-[#FFFFFF] p-6 sm:p-8 text-[#204E4A] grid sm:grid-cols-12 gap-6 items-center">
          <Link
            href={`/${locale}/product/${current.slug}`}
            className="sm:col-span-5 block aspect-square rounded-[24px] overflow-hidden group"
          >
            <ProductArtwork
              category={current.category}
              emoji={current.badgeEmoji}
              title={current.title[locale]}
              imageUrl={current.imageUrl}
              size="md"
            />
          </Link>

          <div className="sm:col-span-7 space-y-3">
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[1px] text-[#204E4A]/70">
              <span>{category?.label[locale]}</span>
              <span>•</span>
              <span>★ {current.rating.toFixed(1)}</span>
            </div>

            <Link href={`/${locale}/product/${current.slug}`}>
              <h3 className="text-[22px] leading-[28px] font-semibold text-[#204E4A] hover:opacity-80">
                {current.title[locale]}
              </h3>
            </Link>

            <p className="text-[18px] font-semibold text-[#C1452E]">
              ~{formatMoney(current.prices[storefront.currency], storefront)}
            </p>

            <p className="text-[15px] leading-relaxed text-[#666666]">
              {current.pitch[locale]}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={nextPick}
                className="h-[46px] rounded-full bg-[#F2F3F4] px-5 text-[14px] font-semibold text-[#204E4A] hover:bg-[#E4E8E6] cursor-pointer"
              >
                {locale === "fr" ? "Suivant →" : "Next →"}
              </button>

              <button
                type="button"
                onClick={() => toggleItem(current.slug)}
                className={`h-[46px] inline-flex items-center gap-1.5 rounded-full px-5 text-[14px] font-semibold cursor-pointer ${
                  inBox
                    ? "bg-[#204E4A] text-[#FFFFFF]"
                    : "bg-[#F4F1EB] text-[#204E4A] hover:bg-[#204E4A] hover:text-[#FFFFFF]"
                }`}
              >
                {inBox ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                <span>{locale === "fr" ? "Coffret" : "Box"}</span>
              </button>

              <a
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="h-[46px] inline-flex items-center gap-3 rounded-full bg-[#E1E53F] pl-5 pr-1.5 text-[14px] font-semibold text-[#204E4A] hover:brightness-95"
              >
                <span>Amazon</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]">
                  <ArrowRight className="h-4 w-4 text-[#204E4A]" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
