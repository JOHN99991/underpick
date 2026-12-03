"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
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
    <footer className="mt-20 border-t border-[#E5E0D8] bg-[#18181B] text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Editorial Brand */}
          <div className="space-y-4">
            <Link href={`/${locale}`} className="inline-block">
              <span className="font-editorial text-2xl font-bold text-white">
                UnderPick<span className="text-[#D94E28]">.</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-400">
              {dict.footer.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-[11px] font-mono text-zinc-300">
              <span>Amazon :</span>
              <span className="text-[#F59E0B] font-bold">{storefront.domain}</span>
            </div>
          </div>

          {/* Budgets */}
          <div>
            <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-zinc-400">
              {dict.footer.linksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {BUDGET_TIERS.map((b) => (
                <li key={b.tier}>
                  <Link
                    href={`/${locale}/under/${b.tier}`}
                    className="hover:text-white transition-colors"
                  >
                    {dict.nav.underPrefix} {formatMoney(b.tier, storefront)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides */}
          <div>
            <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-zinc-400">
              {dict.footer.guidesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href={`/${locale}/deals`} className="text-[#F59E0B] hover:text-amber-300">
                  {dict.nav.deals}
                </Link>
              </li>
              {GIFT_GUIDES.slice(0, 4).map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/${locale}/guides/${g.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {g.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-zinc-400">
              {dict.footer.newsletterTitle}
            </h3>
            <p className="mt-4 text-xs text-zinc-400">{dict.hero.newsletterLabel}</p>
            {subscribed ? (
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-950/60 border border-emerald-700/50 p-3 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{dict.hero.newsletterSuccess}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={dict.hero.newsletterPlaceholder}
                  className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#D94E28] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#D94E28] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#C0411E] transition-colors cursor-pointer"
                >
                  {dict.hero.newsletterBtn}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-800 pt-8 space-y-3 text-xs text-zinc-500">
          <p className="leading-relaxed">{dict.footer.disclosure}</p>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p>
              © {new Date().getFullYear()} {dict.footer.copyright}
            </p>
            <Link
              href={`/${locale}/legal`}
              className="text-zinc-400 hover:text-white underline underline-offset-4"
            >
              {locale === "fr"
                ? "Mentions légales, Confidentialité & Affiliation"
                : "Legal, Privacy & Affiliate Disclosure"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
