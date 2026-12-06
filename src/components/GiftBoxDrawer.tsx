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
    <div className="fixed inset-0 z-50 flex justify-end bg-[#1C1B19]/45 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={() => setIsOpen(false)} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F6F3EC] border-l border-[#E5DFD3] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#1C1B19] px-7 py-6 text-[#FFFFFF]">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8A298]">
              {locale === "fr" ? "KIT SUR MESURE" : "CUSTOM KIT"}
            </span>
            <h2 className="font-editorial text-[22px] font-bold">
              {locale === "fr" ? "Ma Sélection d'Objets" : "My Curated Kit"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#FFFFFF] hover:bg-white/20 cursor-pointer"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Budget Meter */}
        <div className="bg-[#EDE8DD] px-7 py-5 space-y-3 border-b border-[#DDD6C7]">
          <div className="flex items-center justify-between text-[12px] font-semibold text-[#1C1B19]">
            <span className="font-mono uppercase tracking-wider text-[#6E6A63]">
              {locale === "fr" ? "Enveloppe :" : "Budget cap:"}
            </span>
            <div className="flex gap-1">
              {[50, 100, 200, 300].map((cap) => (
                <button
                  key={cap}
                  type="button"
                  onClick={() => setTargetBudget(cap)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold cursor-pointer transition-colors ${
                    targetBudget === cap
                      ? "bg-[#1C1B19] text-[#FFFFFF]"
                      : "bg-[#FFFFFF] text-[#1C1B19] border border-[#DDD6C7] hover:border-[#1C1B19]"
                  }`}
                >
                  {formatMoney(cap, storefront)}
                </button>
              ))}
            </div>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-[#FFFFFF]">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progress}%`,
                backgroundColor: overBudget ? "#C65D3B" : "#1C1B19",
              }}
            />
          </div>

          <div className="flex items-center justify-between font-mono text-[12px]">
            <span className="font-semibold text-[#C65D3B]">
              {locale === "fr" ? "Total :" : "Total:"}{" "}
              ~{formatMoney(Number(total.toFixed(2)), storefront)}
            </span>
            <span className="text-[#6E6A63]">
              {overBudget
                ? locale === "fr"
                  ? `+${formatMoney(Number((total - targetBudget).toFixed(2)), storefront)} au-dessus`
                  : `+${formatMoney(Number((total - targetBudget).toFixed(2)), storefront)} over`
                : locale === "fr"
                ? `${formatMoney(Number(remaining.toFixed(2)), storefront)} disponibles`
                : `${formatMoney(Number(remaining.toFixed(2)), storefront)} left`}
            </span>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] p-8 text-center space-y-2">
              <p className="font-editorial text-[19px] font-semibold text-[#1C1B19]">
                {locale === "fr" ? "Aucun objet enregistré" : "Your kit is empty"}
              </p>
              <p className="text-[13px] leading-relaxed text-[#6E6A63]">
                {locale === "fr"
                  ? "Cliquez sur « + Sélection » sur n'importe quelle fiche pour comparer vos objets et calculer votre budget."
                  : "Click '+ Kit' on any object card to assemble a setup and track your total."}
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
                  className="flex items-start gap-3.5 rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] p-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F6F3EC] border border-[#E5DFD3] text-xl">
                    {item.badgeEmoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/${locale}/product/${item.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="font-editorial text-[15px] font-semibold text-[#1C1B19] hover:text-[#C65D3B] line-clamp-1"
                    >
                      {item.title[locale]}
                    </Link>
                    <p className="font-mono text-[13px] font-semibold text-[#C65D3B] mt-0.5">
                      ~{formatMoney(item.prices[storefront.currency], storefront)}
                    </p>
                    <a
                      href={amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow sponsored"
                      className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#1C1B19] px-3 py-1 text-[11px] font-semibold text-[#FFFFFF] hover:bg-[#C65D3B] transition-colors"
                    >
                      <span>{storefront.domain}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    className="rounded-full p-2 text-[#6E6A63] hover:bg-[#F6F3EC] hover:text-[#C65D3B] cursor-pointer"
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
          <div className="border-t border-[#E5DFD3] bg-[#FFFFFF] px-7 py-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={clearBox}
              className="text-[12px] font-semibold text-[#6E6A63] hover:text-[#C65D3B] cursor-pointer"
            >
              {locale === "fr" ? "Tout effacer" : "Clear all"}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-[#1C1B19] px-5 py-2 text-[13px] font-semibold text-[#FFFFFF] hover:bg-[#C65D3B] transition-colors cursor-pointer"
            >
              {locale === "fr" ? "Fermer" : "Done"}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
