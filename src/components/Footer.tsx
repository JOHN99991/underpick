"use client";

import React, { useState } from "react";
import Link from "next/link";
import { formatMoney, type Locale } from "@/config/affiliates";
import { BUDGET_TIERS, GIFT_GUIDES } from "@/data/catalog";
import { DICTIONARIES } from "@/lib/i18n";
import { useStorefront } from "./StorefrontProvider";

export function Footer({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const { storefront } = useStorefront();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-24 border-t border-[#000000] bg-[#F3F3F3] text-[#000000]">
      {/* Ruled 2-column upper band */}
      <div className="mx-auto max-w-[1440px] grid lg:grid-cols-12 border-b border-[#000000]">
        {/* Left: Navigation Columns */}
        <div className="lg:col-span-7 grid sm:grid-cols-2 border-b lg:border-b-0 lg:border-r border-[#000000]">
          <div className="p-[30px] border-b sm:border-b-0 sm:border-r border-[#000000]">
            <h3 className="text-[12px] font-normal uppercase text-[#6C6C6C]">
              {dict.footer.linksTitle}
            </h3>
            <ul className="mt-5 space-y-2.5 text-[14px] uppercase">
              {BUDGET_TIERS.map((b) => (
                <li key={b.tier}>
                  <Link
                    href={`/${locale}/under/${b.tier}`}
                    className="hover:text-[#6C6C6C] transition-colors"
                  >
                    {dict.nav.underPrefix} {formatMoney(b.tier, storefront)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-[30px]">
            <h3 className="text-[12px] font-normal uppercase text-[#6C6C6C]">
              {dict.footer.guidesTitle}
            </h3>
            <ul className="mt-5 space-y-2.5 text-[14px] uppercase">
              <li>
                <Link href={`/${locale}/deals`} className="hover:text-[#6C6C6C] transition-colors">
                  {dict.nav.deals}
                </Link>
              </li>
              {GIFT_GUIDES.slice(0, 4).map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/${locale}/guides/${g.slug}`}
                    className="hover:text-[#6C6C6C] transition-colors line-clamp-1"
                  >
                    {g.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Newsletter with bottom-ruled input */}
        <div className="lg:col-span-5 p-[30px] flex flex-col justify-between bg-[#FFFFFF]">
          <div>
            <p className="text-[12px] uppercase text-[#6C6C6C]">
              {dict.footer.newsletterTitle} · {storefront.domain.toUpperCase()}
            </p>
            <p className="mt-3 text-[18px] leading-[26px] text-[#000000]">
              {dict.hero.newsletterLabel}
            </p>
          </div>

          {subscribed ? (
            <p className="mt-6 border border-[#000000] bg-[#F3F3F3] px-4 py-3 text-[14px] text-[#000000]">
              {dict.hero.newsletterSuccess}
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.hero.newsletterPlaceholder}
                className="flex-1 border-b border-[#1D1D1B] bg-transparent px-3 py-2 text-[16px] text-[#000000] placeholder-[#6C6C6C] focus:outline-none"
              />
              <button
                type="submit"
                className="h-[40px] bg-[#1D1D1B] px-5 text-[14px] font-normal uppercase text-[#FFFFFF] hover:bg-[#000000] transition-colors cursor-pointer"
              >
                {dict.hero.newsletterBtn}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Disclosure + Legal Row */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-[30px] py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[12px] text-[#6C6C6C] border-b border-[#000000]">
        <p className="max-w-3xl leading-[18px]">{dict.footer.disclosure}</p>
        <div className="flex items-center gap-6 shrink-0 uppercase">
          <Link href={`/${locale}/legal`} className="text-[#000000] hover:text-[#6C6C6C]">
            {locale === "fr" ? "MENTIONS LÉGALES" : "LEGAL & DISCLOSURE"}
          </Link>
          <span>© {new Date().getFullYear()} UNDERPICK</span>
        </div>
      </div>

      {/* Oversized Full-Width Wordmark (Stereoscope signature) */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-[30px] py-8 overflow-hidden select-none">
        <div className="text-[13vw] leading-[0.88] font-normal uppercase tracking-[-0.03em] text-[#000000] text-center">
          UNDERPICK
        </div>
      </div>
    </footer>
  );
}
