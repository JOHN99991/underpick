"use client";

import React, { useState } from "react";
import { CheckCircle2, FileText, Gift, X } from "lucide-react";
import type { Locale } from "@/config/affiliates";
import { DICTIONARIES } from "@/lib/i18n";

export function InlineLeadMagnet({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const [email, setEmail] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setUnlocked(true);
  };

  return (
    <section className="rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50/70 to-rose-50/70 p-6 sm:p-8 shadow-xs">
      <div className="grid gap-6 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-200/80 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            <FileText className="h-3.5 w-3.5" />
            {dict.leadMagnet.badge}
          </span>
          <h2 className="text-2xl font-black tracking-tight text-slate-900">
            {dict.leadMagnet.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            {dict.leadMagnet.description}
          </p>
        </div>

        <div className="md:col-span-5">
          {unlocked ? (
            <div className="rounded-2xl border border-emerald-200 bg-white p-5 space-y-3 shadow-xs">
              <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-sm">
                <CheckCircle2 className="h-5 w-5" />
                <span>{dict.leadMagnet.successTitle}</span>
              </div>
              <p className="text-xs text-slate-600">{dict.leadMagnet.successBody}</p>
              <ul className="space-y-1.5 text-xs font-semibold text-slate-700 border-t border-slate-100 pt-2.5">
                <li>✅ {locale === "fr" ? "Tableau budget Noël & anniversaires" : "Holiday & birthday budget sheet"}</li>
                <li>✅ {locale === "fr" ? "15 idées Secret Santa sous 15 €" : "15 Secret Santa ideas under $15"}</li>
                <li>✅ {locale === "fr" ? "Checklist dates clés 2026" : "2026 key gifting calendar"}</li>
              </ul>
            </div>
          ) : (
            <form
              onSubmit={handleUnlock}
              className="rounded-2xl border border-amber-200/80 bg-white p-4 shadow-xs space-y-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.leadMagnet.emailPlaceholder}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-extrabold text-slate-900 border-b-4 border-amber-500 hover:bg-amber-300 active:translate-y-0.5 transition-all cursor-pointer"
              >
                {dict.leadMagnet.cta}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function FloatingLeadMagnet({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const [dismissed, setDismissed] = useState(false);
  const [email, setEmail] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  if (dismissed) return null;

  return (
    <aside className="fixed bottom-4 right-4 z-30 hidden sm:block w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Close"
        className="absolute top-3 right-3 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="flex items-start gap-3 pr-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
          <Gift className="h-5 w-5" />
        </div>
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-violet-600">
            {dict.leadMagnet.badge}
          </span>
          <h3 className="text-sm font-extrabold text-slate-900 leading-tight">
            {dict.leadMagnet.floatingTitle}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">{dict.leadMagnet.floatingSubtitle}</p>
        </div>
      </div>

      {unlocked ? (
        <div className="mt-3 rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-xs font-bold text-emerald-700 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{dict.leadMagnet.successTitle}</span>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!email.trim()) return;
            setUnlocked(true);
          }}
          className="mt-3 flex gap-1.5"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={dict.leadMagnet.emailPlaceholder}
            className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-900 focus:border-amber-400 focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-900 border-b-2 border-amber-500 hover:bg-amber-300 cursor-pointer"
          >
            PDF
          </button>
        </form>
      )}
    </aside>
  );
}
