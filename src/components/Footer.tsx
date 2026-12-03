"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
    <footer className="mt-24 bg-[#204E4A] text-[#FFFFFF] rounded-t-[48px]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href={`/${locale}`} className="inline-flex items-center gap-2 text-[28px] font-bold text-[#FFFFFF]">
              <span>UnderPick</span>
              <span className="h-3 w-3 rounded-full bg-[#E1E53F]" />
            </Link>
            <p className="text-[15px] leading-relaxed text-[#B3C3C1]">
              {dict.footer.tagline}
            </p>
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-[12px] font-semibold text-[#E1E53F]">
              {storefront.domain}
            </span>
          </div>

          {/* Budgets */}
          <div>
            <h3 className="text-[14px] font-semibold uppercase tracking-[1px] text-[#E1E53F]">
              {dict.footer.linksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] font-medium text-[#B3C3C1]">
              {BUDGET_TIERS.map((b) => (
                <li key={b.tier}>
                  <Link
                    href={`/${locale}/under/${b.tier}`}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {dict.nav.underPrefix} {formatMoney(b.tier, storefront)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides */}
          <div>
            <h3 className="text-[14px] font-semibold uppercase tracking-[1px] text-[#E1E53F]">
              {dict.footer.guidesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] font-medium text-[#B3C3C1]">
              <li>
                <Link href={`/${locale}/deals`} className="text-[#E1E53F] hover:underline">
                  {dict.nav.deals}
                </Link>
              </li>
              {GIFT_GUIDES.slice(0, 4).map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/${locale}/guides/${g.slug}`}
                    className="hover:text-[#FFFFFF] transition-colors line-clamp-1"
                  >
                    {g.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-[14px] font-semibold uppercase tracking-[1px] text-[#E1E53F]">
              {dict.footer.newsletterTitle}
            </h3>
            <p className="mt-4 text-[14px] text-[#B3C3C1]">{dict.hero.newsletterLabel}</p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-white/10 p-3.5 text-xs font-semibold text-[#E1E53F]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{dict.hero.newsletterSuccess}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={dict.hero.newsletterPlaceholder}
                  className="w-full rounded-full bg-white/10 px-4 py-3 text-sm text-[#FFFFFF] placeholder-[#B3C3C1] focus:outline-none focus:ring-2 focus:ring-[#E1E53F]"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-between rounded-full bg-[#E1E53F] pl-5 pr-2 py-2 text-[14px] font-semibold text-[#204E4A] hover:brightness-95 transition-all cursor-pointer"
                >
                  <span>{dict.hero.newsletterBtn}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]">
                    <ArrowRight className="h-4 w-4 text-[#204E4A]" />
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Disclosure */}
        <div className="mt-14 border-t border-white/15 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[13px] text-[#B3C3C1]">
          <p className="max-w-3xl leading-relaxed">{dict.footer.disclosure}</p>
          <div className="flex items-center gap-5 shrink-0">
            <Link href={`/${locale}/legal`} className="text-[#FFFFFF] underline underline-offset-4">
              {locale === "fr" ? "Mentions légales" : "Legal & Disclosure"}
            </Link>
            <span>© {new Date().getFullYear()} UnderPick</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
