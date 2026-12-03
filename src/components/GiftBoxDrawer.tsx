"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Trash2, X } from "lucide-react";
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
    <div className="fixed inset-0 z-50 flex justify-end bg-[#204E4A]/40 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={() => setIsOpen(false)} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFFFFF] rounded-l-[32px] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#204E4A] px-7 py-6 text-[#FFFFFF]">
          <div>
            <h2 className="text-[20px] font-bold">
              {locale === "fr" ? "Mon Coffret Cadeau" : "My Custom Gift Box"}
            </h2>
            <p className="mt-0.5 text-[13px] text-[#B3C3C1]">
              {locale === "fr"
                ? "Combinez plusieurs pépites dans votre budget"
                : "Combine multiple picks within your budget"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#FFFFFF] hover:bg-white/20 cursor-pointer"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Budget Meter */}
        <div className="bg-[#F4F1EB] px-7 py-5 space-y-3 border-b border-[#E4E8E6]">
          <div className="flex items-center justify-between text-[13px] font-semibold text-[#204E4A]">
            <span>{locale === "fr" ? "Plafond :" : "Target cap:"}</span>
            <div className="flex gap-1.5">
              {[25, 50, 100, 150].map((cap) => (
                <button
                  key={cap}
                  type="button"
                  onClick={() => setTargetBudget(cap)}
                  className={`rounded-full px-3 py-1 text-[12px] font-semibold cursor-pointer transition-colors ${
                    targetBudget === cap
                      ? "bg-[#E1E53F] text-[#204E4A]"
                      : "bg-[#FFFFFF] text-[#204E4A] hover:bg-[#204E4A] hover:text-[#FFFFFF]"
                  }`}
                >
                  {formatMoney(cap, storefront)}
                </button>
              ))}
            </div>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#FFFFFF]">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progress}%`,
                backgroundColor: overBudget ? "#C1452E" : "#204E4A",
              }}
            />
          </div>

          <div className="flex items-center justify-between text-[13px] font-semibold">
            <span className="text-[#C1452E]">
              {locale === "fr" ? "Total :" : "Total:"}{" "}
              {formatMoney(Number(total.toFixed(2)), storefront)}
            </span>
            <span className="text-[#204E4A]">
              {overBudget
                ? locale === "fr"
                  ? `Dépasse de ${formatMoney(Number((total - targetBudget).toFixed(2)), storefront)}`
                  : `Over by ${formatMoney(Number((total - targetBudget).toFixed(2)), storefront)}`
                : locale === "fr"
                ? `${formatMoney(Number(remaining.toFixed(2)), storefront)} restants`
                : `${formatMoney(Number(remaining.toFixed(2)), storefront)} left`}
            </span>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-7 py-5 space-y-3">
          {items.length === 0 ? (
            <div className="rounded-[24px] bg-[#F2F3F4] p-8 text-center space-y-2">
              <p className="text-3xl">🎁</p>
              <p className="text-[18px] font-semibold text-[#204E4A]">
                {locale === "fr" ? "Votre coffret est vide" : "Your box is empty"}
              </p>
              <p className="text-[14px] text-[#666666]">
                {locale === "fr"
                  ? "Cliquez sur « + Coffret » sur n'importe quel produit pour composer un cadeau."
                  : "Click '+ Box' on any product to assemble a gift."}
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
                <div
                  key={item.slug}
                  className="flex items-start gap-3.5 rounded-[22px] bg-[#F2F3F4] p-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] text-2xl">
                    {item.badgeEmoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/${locale}/product/${item.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="text-[15px] font-medium text-[#204E4A] hover:underline line-clamp-1"
                    >
                      {item.title[locale]}
                    </Link>
                    <p className="text-[14px] font-semibold text-[#C1452E] mt-0.5">
                      ~{formatMoney(item.prices[storefront.currency], storefront)}
                    </p>
                    <a
                      href={amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow sponsored"
                      className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#E1E53F] px-3 py-1 text-[12px] font-semibold text-[#204E4A]"
                    >
                      <span>{storefront.domain}</span>
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    className="rounded-full p-2 text-[#666666] hover:bg-[#FFFFFF] hover:text-[#C1452E] cursor-pointer"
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
          <div className="border-t border-[#E4E8E6] px-7 py-5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={clearBox}
              className="text-[13px] font-semibold text-[#666666] hover:text-[#204E4A] cursor-pointer"
            >
              {locale === "fr" ? "Vider le coffret" : "Clear box"}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-[#204E4A] px-6 py-2.5 text-[14px] font-semibold text-[#FFFFFF] hover:opacity-90 cursor-pointer"
            >
              {locale === "fr" ? "Continuer" : "Keep browsing"}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
