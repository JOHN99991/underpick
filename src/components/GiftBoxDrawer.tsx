"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Trash2, X } from "lucide-react";
import {
  buildAmazonAffiliateUrl,
  formatMoney,
  type Locale,
} from "@/config/affiliates";
import { useGiftBox } from "./GiftBoxProvider";
import { useStorefront } from "./StorefrontProvider";

export function GiftBoxDrawer({ locale }: { locale: Locale }) {
  const {
    items,
    targetBudget,
    setTargetBudget,
    isOpen,
    setIsOpen,
    removeItem,
    clearBox,
  } = useGiftBox();
  const { storefront } = useStorefront();

  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.prices[storefront.currency], 0);
  const progress = Math.min(100, Math.round((total / targetBudget) * 100));
  const overBudget = total > targetBudget;
  const remaining = Math.max(0, targetBudget - total);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="fixed inset-0" onClick={() => setIsOpen(false)} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFFFFF] border-l border-[#000000]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#000000] px-[30px] py-5">
          <div>
            <h2 className="text-[18px] font-normal uppercase text-[#000000]">
              {locale === "fr" ? "MON COFFRET CADEAU" : "CUSTOM GIFT BOX"}
            </h2>
            <p className="mt-1 text-[12px] text-[#6C6C6C]">
              {locale === "fr"
                ? "Assemblez plusieurs objets dans votre plafond."
                : "Combine multiple objects within your budget cap."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="border border-[#000000] p-2 text-[#000000] hover:bg-[#F3F3F3] cursor-pointer"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Budget Meter */}
        <div className="border-b border-[#000000] bg-[#F3F3F3] px-[30px] py-5 space-y-3">
          <div className="flex items-center justify-between text-[12px] uppercase">
            <span className="text-[#6C6C6C]">
              {locale === "fr" ? "PLAFOND" : "TARGET CAP"}
            </span>
            <div className="flex border border-[#000000]">
              {[25, 50, 100, 150].map((cap, idx) => (
                <button
                  key={cap}
                  type="button"
                  onClick={() => setTargetBudget(cap)}
                  className={`px-2.5 py-1 text-[11px] uppercase cursor-pointer ${
                    idx > 0 ? "border-l border-[#000000]" : ""
                  } ${
                    targetBudget === cap
                      ? "bg-[#1D1D1B] text-[#FFFFFF]"
                      : "bg-[#FFFFFF] text-[#000000] hover:bg-[#D9D9D9]"
                  }`}
                >
                  {formatMoney(cap, storefront)}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[6px] w-full bg-[#D9D9D9]">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${progress}%`,
                backgroundColor: overBudget ? "#FB2C36" : "#1D1D1B",
              }}
            />
          </div>

          <div className="flex items-center justify-between text-[12px]">
            <span className="text-[#000000]">
              {locale === "fr" ? "TOTAL ESTIMÉ :" : "EST. TOTAL:"}{" "}
              {formatMoney(Number(total.toFixed(2)), storefront)}
            </span>
            <span className="text-[#6C6C6C]">
              {overBudget
                ? locale === "fr"
                  ? `+${formatMoney(Number((total - targetBudget).toFixed(2)), storefront)} AU-DESSUS`
                  : `+${formatMoney(Number((total - targetBudget).toFixed(2)), storefront)} OVER`
                : locale === "fr"
                ? `${formatMoney(Number(remaining.toFixed(2)), storefront)} RESTANTS`
                : `${formatMoney(Number(remaining.toFixed(2)), storefront)} LEFT`}
            </span>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#000000]">
          {items.length === 0 ? (
            <div className="p-[30px] text-center space-y-2">
              <p className="text-[16px] uppercase text-[#000000]">
                {locale === "fr" ? "COFFRET VIDE" : "EMPTY BOX"}
              </p>
              <p className="text-[14px] text-[#6C6C6C]">
                {locale === "fr"
                  ? "Cliquez sur « + COFFRET » sur n'importe quel objet pour composer votre sélection."
                  : "Click '+ BOX' on any product to assemble your selection."}
              </p>
            </div>
          ) : (
            items.map((item) => {
              const amazonUrl = buildAmazonAffiliateUrl({
                storefront,
                asins: item.asins,
                searchQuery: item.searchQuery,
              });
              return (
                <div key={item.slug} className="flex items-start gap-4 px-[30px] py-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#F3F3F3] border border-[#000000] text-2xl">
                    {item.badgeEmoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/${locale}/product/${item.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="text-[15px] text-[#000000] hover:text-[#6C6C6C] line-clamp-1"
                    >
                      {item.title[locale]}
                    </Link>
                    <p className="text-[13px] text-[#6C6C6C] mt-0.5">
                      ~{formatMoney(item.prices[storefront.currency], storefront)}
                    </p>
                    <a
                      href={amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow sponsored"
                      className="mt-2 inline-flex items-center gap-1 text-[12px] uppercase text-[#000000] underline underline-offset-4 hover:text-[#6C6C6C]"
                    >
                      <span>{storefront.domain}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    className="p-1.5 text-[#6C6C6C] hover:text-[#000000] cursor-pointer"
                    aria-label="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#000000] px-[30px] py-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={clearBox}
              className="text-[12px] uppercase text-[#6C6C6C] hover:text-[#000000] cursor-pointer"
            >
              {locale === "fr" ? "VIDER" : "CLEAR"}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="h-[40px] bg-[#1D1D1B] px-5 text-[12px] uppercase text-[#FFFFFF] hover:bg-[#000000] cursor-pointer"
            >
              {locale === "fr" ? "CONTINUER" : "CONTINUE"}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
