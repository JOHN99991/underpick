"use client";

import React from "react";
import { ArrowUpRight, CheckCircle2, FileText } from "lucide-react";
import type { Locale } from "@/config/affiliates";
import { SITE_CONFIG, resolvePublicAsset } from "@/config/site";

export function AnalogResetBanner({ locale }: { locale: Locale }) {
  const isFr = locale === "fr";
  const kitHref = resolvePublicAsset(SITE_CONFIG.analogResetKitUrl);

  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="rounded-3xl border border-[#DFD7C8] bg-[#EDE8DD] overflow-hidden grid lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 p-7 sm:p-11 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4CCB9] bg-[#FFFFFF] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
            <FileText className="h-3.5 w-3.5" />
            <span>
              {isFr
                ? "ÉDITION STUDIO · CAHIER PDF 14 PAGES"
                : "STUDIO EDITION · 14-PAGE PRINTABLE PDF"}
            </span>
          </div>

          <h2 className="font-editorial text-[28px] sm:text-[38px] leading-[1.14] font-bold text-[#1C1B19]">
            {isFr ? (
              <>
                The 30-Day{" "}
                <span className="italic font-normal text-[#C65D3B]">Analog Reset</span>{" "}
                Workbook
              </>
            ) : (
              <>
                The 30-Day{" "}
                <span className="italic font-normal text-[#C65D3B]">Analog Reset</span>{" "}
                Workbook
              </>
            )}
          </h2>

          <p className="text-[15px] leading-relaxed text-[#6E6A63] max-w-2xl">
            {isFr
              ? "Notre cahier imprimable de 14 pages (en anglais, A4 & US Letter, compatible iPad / reMarkable) pour diviser son temps d'écran par deux en 4 semaines sans compter sur sa seule volonté."
              : "Our minimalist 14-page printable workbook (A4 & US Letter, iPad & reMarkable ready) to cut daily screen time in half, banish your phone from the bedroom, and rebuild deep focus over 4 weeks."}
          </p>

          <ul className="grid sm:grid-cols-2 gap-2.5 text-[13.5px] text-[#1C1B19]">
            {(isFr
              ? [
                  "Audit d'écran + Calculateur 5 ans",
                  "Blueprint 8 remplacements sans écran",
                  "4 trackers hebdo + Feuille Deep Work",
                  "Menu Dopamine & Guide Niveaux de gris",
                ]
              : [
                  "Screen-Time Audit & 5-Year Calculator",
                  "8-Swap Smartphone Unbundling Blueprint",
                  "4 Weekly Trackers + Daily Deep-Work Sheet",
                  "Analog Dopamine Menu & Grayscale Guide",
                ]
            ).map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C65D3B]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={kitHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[46px] items-center gap-2.5 rounded-full bg-[#1C1B19] px-6 text-[13.5px] font-semibold text-[#FFFFFF] hover:bg-[#C65D3B] transition-colors"
            >
              <span>
                {isFr
                  ? "Ouvrir le cahier PDF (14 pages)"
                  : "Get the 14-Page Workbook (PDF)"}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6A63]">
              {isFr ? "A4 · US Letter · iPad" : "Instant PDF · A4 & US Letter"}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 h-full min-h-[280px] bg-[#E6DFD2] border-t lg:border-t-0 lg:border-l border-[#DFD7C8] flex items-center justify-center p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolvePublicAsset("/editorial/en/analog-reset-kit.png")}
            alt="The 30-Day Analog Reset 14-Page Printable Workbook"
            className="w-full h-auto rounded-2xl shadow-md"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
