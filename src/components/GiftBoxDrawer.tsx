"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, Gift, Trash2, X } from "lucide-react";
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
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]">
      <div
        className="fixed inset-0"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F5F0] border-l border-[#E5E0D8] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E0D8] bg-white px-6 py-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18181B] text-white">
              <Gift className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-editorial text-xl font-bold text-[#18181B] leading-none">
                {locale === "fr" ? "Mon Coffret Cadeau" : "My Custom Gift Box"}
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                {locale === "fr"
                  ? "Combinez plusieurs pépites dans votre budget"
                  : "Combine multiple finds within your target budget"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Budget Meter */}
        <div className="border-b border-[#E5E0D8] bg-white/70 px-6 py-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="uppercase tracking-wider text-zinc-500">
              {locale === "fr" ? "Plafond du coffret" : "Box target budget"}
            </span>
            <div className="flex gap-1.5">
              {[25, 50, 100, 150].map((cap) => (
                <button
                  key={cap}
                  type="button"
                  onClick={() => setTargetBudget(cap)}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-colors cursor-pointer ${
                    targetBudget === cap
                      ? "bg-[#18181B] text-white"
                      : "bg-[#EAE5DC] text-zinc-700 hover:bg-[#DDD6C9]"
                  }`}
                >
                  {formatMoney(cap, storefront)}
                </button>
              ))}
            </div>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E5E0D8]">
            <div
              className={`h-full transition-all duration-300 ${
                overBudget ? "bg-[#D94E28]" : "bg-[#3F5E3B]"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#18181B]">
              {locale === "fr" ? "Total estimé :" : "Est. total:"}{" "}
              {formatMoney(Number(total.toFixed(2)), storefront)}
            </span>
            <span
              className={`font-semibold ${
                overBudget ? "text-[#D94E28]" : "text-[#3F5E3B]"
              }`}
            >
              {overBudget
                ? locale === "fr"
                  ? `Dépasse de ${formatMoney(Number((total - targetBudget).toFixed(2)), storefront)}`
                  : `Over by ${formatMoney(Number((total - targetBudget).toFixed(2)), storefront)}`
                : locale === "fr"
                ? `${formatMoney(Number(remaining.toFixed(2)), storefront)} disponibles`
                : `${formatMoney(Number(remaining.toFixed(2)), storefront)} left`}
            </span>
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D6CFC2] bg-white/60 p-8 text-center space-y-2">
              <p className="text-3xl">🎁</p>
              <p className="font-editorial text-lg font-bold text-[#18181B]">
                {locale === "fr" ? "Votre coffret est vide" : "Your gift box is empty"}
              </p>
              <p className="text-xs leading-relaxed text-zinc-500">
                {locale === "fr"
                  ? "Cliquez sur « + Coffret » sur n'importe quel produit pour composer un cadeau sur mesure."
                  : "Click '+ Box' on any product to assemble a custom multi-item gift."}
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
                  className="flex items-start gap-3 rounded-2xl border border-[#E5E0D8] bg-white p-3.5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F7F5F0] text-2xl">
                    {item.badgeEmoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/${locale}/product/${item.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="text-sm font-bold text-[#18181B] hover:text-[#D94E28] line-clamp-1"
                    >
                      {item.title[locale]}
                    </Link>
                    <p className="text-xs font-semibold text-zinc-500 mt-0.5">
                      ~{formatMoney(item.prices[storefront.currency], storefront)}
                    </p>
                    <a
                      href={amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow sponsored"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#D94E28] hover:underline"
                    >
                      <span>
                        {locale === "fr"
                          ? `Commander sur ${storefront.domain}`
                          : `Buy on ${storefront.domain}`}
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-800 cursor-pointer"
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
          <div className="border-t border-[#E5E0D8] bg-white px-6 py-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={clearBox}
              className="text-xs font-semibold text-zinc-500 hover:text-zinc-900 cursor-pointer"
            >
              {locale === "fr" ? "Vider le coffret" : "Clear box"}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-[#18181B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#D94E28] transition-colors cursor-pointer"
            >
              {locale === "fr" ? "Continuer à explorer" : "Keep browsing"}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
