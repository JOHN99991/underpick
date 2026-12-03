"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Download, ExternalLink } from "lucide-react";
import type { Locale } from "@/config/affiliates";
import { SITE_CONFIG } from "@/config/site";

interface PinTemplate {
  id: string;
  filename: string;
  bg: string;
  cardBg: string;
  accent: string;
  textInk: string;
  eyebrow: string;
  headline: string;
  subline: string;
  badge: string;
  emojis: string[];
  pinTitle: string;
  pinDescription: string;
  targetPath: string;
}

const PIN_TEMPLATES: PinTemplate[] = [
  {
    id: "secret-santa-fr",
    filename: "underpick-pin-secret-santa-15e.png",
    bg: "#F7F5F0",
    cardBg: "#FFFFFF",
    accent: "#D94E28",
    textInk: "#18181B",
    eyebrow: "SÉLECTION AMAZON · BUDGET MALIN",
    headline: "6 idées Secret Santa utiles",
    subline: "Zéro gadget inutile — que des valeurs sûres qu'on garde vraiment.",
    badge: "MOINS DE 15 €",
    emojis: ["🕯️", "🥛", "🧲", "🃏"],
    pinTitle: "6 idées cadeaux Secret Santa à moins de 15 € qu'on garde vraiment",
    pinDescription:
      "Besoin d'un cadeau Secret Santa pour un collègue ou un ami sans dépasser 15 € ? Découvre notre sélection testée : mousseur USB-C, clips magnétiques bureau, bougie soja pot ambré et jeu d'ambiance.",
    targetPath: "/fr/guides/secret-santa-under-15",
  },
  {
    id: "desk-setup-fr",
    filename: "underpick-pin-setup-bureau-50e.png",
    bg: "#18181B",
    cardBg: "#27272A",
    accent: "#D94E28",
    textInk: "#FFFFFF",
    eyebrow: "TÉLÉTRAVAIL & BUREAU ESTHÉTIQUE",
    headline: "4 accessoires qui changent ton bureau",
    subline: "Barre LED sans reflet, tapis feutrine laine XXL et support aluminium.",
    badge: "MOINS DE 50 €",
    emojis: ["💡", "🖥️", "💻", "⌨️"],
    pinTitle: "Setup bureau minimaliste & télétravail : 4 pépites Amazon sous 50 €",
    pinDescription:
      "Transforme ton coin bureau en espace studio propre et ergonomique : barre lumineuse écran LED sans reflet, tapis de bureau en feutrine laine, support PC portable aluminium et clips câbles aimantés.",
    targetPath: "/fr/guides/wfh-desk-setup-upgrades",
  },
  {
    id: "coffee-bar-fr",
    filename: "underpick-pin-coin-cafe-35e.png",
    bg: "#F3EAE2",
    cardBg: "#FFFFFF",
    accent: "#C2410C",
    textInk: "#291811",
    eyebrow: "ATELIER CAFÉ & CUISINE",
    headline: "Un coin café barista à la maison",
    subline: "Verres double paroi, mousseur USB-C et balance café 0,1g.",
    badge: "MOINS DE 35 €",
    emojis: ["☕", "⚖️", "🥛", "♨️"],
    pinTitle: "Idées cadeaux amateur de café : 4 accessoires barista Amazon",
    pinDescription:
      "Verres espresso double paroi en borosilicate, mousseur à lait rechargeable USB-C et balance café 0,1g avec minuteur. Les meilleures idées cadeaux cuisine et café à petit prix.",
    targetPath: "/fr/guides/coffee-kitchen-lover-gifts",
  },
  {
    id: "kids-screenfree-fr",
    filename: "underpick-pin-enfants-sans-ecran.png",
    bg: "#F4EBE6",
    cardBg: "#FFFFFF",
    accent: "#D94E28",
    textInk: "#18181B",
    eyebrow: "ENFANTS 3–12 ANS · SANS ÉCRAN",
    headline: "Cadeaux enfants validés par les parents",
    subline: "Tuiles magnétiques, ardoise LCD voyage, jeux rapides & bois Montessori.",
    badge: "DÈS 13 €",
    emojis: ["🔷", "🎨", "🚀", "🪵"],
    pinTitle: "Idées cadeaux enfants sans écran : Montessori, STEM et jeux de voyage",
    pinDescription:
      "Tuiles magnétiques 60 pièces, ardoise LCD couleur pour la voiture, planche d'équilibre en bois et jeux de société rapides. Des cadeaux durables qui ne finissent pas au placard.",
    targetPath: "/fr/guides/screen-free-kids-gifts",
  },
  {
    id: "cozy-home-fr",
    filename: "underpick-pin-maison-cosy-50e.png",
    bg: "#EEECE6",
    cardBg: "#FFFFFF",
    accent: "#3F5E3B",
    textInk: "#18181B",
    eyebrow: "MAISON COSY & CRÉMAILLÈRE",
    headline: "Idées cocooning prêtes à offrir",
    subline: "Plaid sherpa ultra doux, lampe couchant, bougie soja & diffuseur céramique.",
    badge: "MOINS DE 50 €",
    emojis: ["🛋️", "🌅", "🕯️", "🌿"],
    pinTitle: "Idées cadeaux crémaillère & déco cocooning sur Amazon",
    pinDescription:
      "Plaid sherpa réversible, lampe projecteur coucher de soleil dimmable, bougie cire de soja pot ambré et diffuseur céramique mate. Parfait pour une crémaillère ou Noël.",
    targetPath: "/fr/guides/cozy-home-housewarming",
  },
  {
    id: "desk-setup-en",
    filename: "underpick-pin-desk-upgrades-50usd-en.png",
    bg: "#18181B",
    cardBg: "#27272A",
    accent: "#D94E28",
    textInk: "#FFFFFF",
    eyebrow: "CURATED AMAZON FINDS · WFH",
    headline: "5 Aesthetic Desk Upgrades",
    subline: "Glare-free LED monitor bar, wool felt desk pad & foldable aluminum stand.",
    badge: "UNDER $50",
    emojis: ["💡", "🖥️", "💻", "🧲"],
    pinTitle: "5 Aesthetic WFH Desk Upgrades on Amazon Under $50",
    pinDescription:
      "Upgrade your workspace without blowing your budget: asymmetric LED monitor light bar, large wool felt desk pad, magnetic cable clips, and foldable aluminum laptop stand.",
    targetPath: "/en/guides/wfh-desk-setup-upgrades",
  },
];

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function downloadPinPng(pin: PinTemplate) {
  const width = 1000;
  const height = 1500;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Background
  ctx.fillStyle = pin.bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative circle
  ctx.beginPath();
  ctx.arc(880, 220, 260, 0, Math.PI * 2);
  ctx.fillStyle = pin.accent + "18";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(120, 1320, 240, 0, Math.PI * 2);
  ctx.fillStyle = pin.accent + "14";
  ctx.fill();

  // Outer editorial border
  ctx.strokeStyle = pin.textInk + "22";
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  // Eyebrow
  ctx.fillStyle = pin.accent;
  ctx.font = "bold 24px monospace";
  ctx.textAlign = "center";
  ctx.fillText(pin.eyebrow, width / 2, 150);

  // Badge pill
  const pillW = 360;
  const pillH = 70;
  const pillX = (width - pillW) / 2;
  const pillY = 195;
  ctx.fillStyle = pin.accent;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 35);
  ctx.fill();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 30px sans-serif";
  ctx.fillText(pin.badge, width / 2, pillY + 46);

  // Headline
  ctx.fillStyle = pin.textInk;
  ctx.font = "bold 74px Georgia, serif";
  const headlineLines = wrapText(ctx, pin.headline, 780);
  let y = 370;
  for (const line of headlineLines) {
    ctx.fillText(line, width / 2, y);
    y += 88;
  }

  // Subline
  ctx.fillStyle = pin.textInk + "B8";
  ctx.font = "400 32px sans-serif";
  const subLines = wrapText(ctx, pin.subline, 760);
  y += 18;
  for (const line of subLines) {
    ctx.fillText(line, width / 2, y);
    y += 46;
  }

  // 2x2 Visual Showcase Cards
  const gridTop = 700;
  const cardW = 370;
  const cardH = 260;
  const gap = 36;
  const startX = (width - (cardW * 2 + gap)) / 2;

  pin.emojis.forEach((emoji, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = startX + col * (cardW + gap);
    const cy = gridTop + row * (cardH + gap);

    ctx.fillStyle = pin.cardBg;
    ctx.beginPath();
    ctx.roundRect(cx, cy, cardW, cardH, 32);
    ctx.fill();

    ctx.strokeStyle = pin.textInk + "18";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = "110px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(emoji, cx + cardW / 2, cy + 170);
  });

  // Footer Brand
  ctx.fillStyle = pin.textInk;
  ctx.font = "bold 46px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("UnderPick.", width / 2, 1360);

  ctx.fillStyle = pin.textInk + "80";
  ctx.font = "600 22px monospace";
  ctx.fillText("GUIDE COMPLET & LIENS SUR LE SITE", width / 2, 1405);

  const link = document.createElement("a");
  link.download = pin.filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function PinterestStudioClient({ locale }: { locale: Locale }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [customBaseUrl, setCustomBaseUrl] = useState(
    SITE_CONFIG.siteUrl.replace(/\/$/, "")
  );

  const copyPinText = async (pin: PinTemplate) => {
    const fullUrl = `${customBaseUrl.replace(/\/$/, "")}${pin.targetPath}`;
    const payload = `TITRE :\n${pin.pinTitle}\n\nDESCRIPTION :\n${pin.pinDescription}\n\nLIEN :\n${fullUrl}`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedId(pin.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-8">
      <nav className="text-xs font-mono text-zinc-500 flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#18181B]">
          UnderPick
        </Link>
        <span>/</span>
        <span className="text-[#18181B]">Pinterest Studio</span>
      </nav>

      <header className="rounded-3xl bg-[#18181B] p-8 sm:p-10 text-white space-y-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F59E0B]">
          STUDIO ÉPINGLES 1000 × 1500 PX
        </span>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold">
          {locale === "fr"
            ? "Télécharge tes épingles Pinterest en 1 clic"
            : "Download 1000×1500 Pinterest Pins in 1 Click"}
        </h1>
        <p className="text-sm text-zinc-400 max-w-2xl">
          {locale === "fr"
            ? "Entre l'URL publique de ton site GitHub Pages ci-dessous, télécharge chaque image PNG prête à l'emploi, copie le texte SEO et glisse-la dans Pinterest Business."
            : "Enter your live GitHub Pages URL below, download each crisp PNG, copy the SEO text, and upload directly to Pinterest Business."}
        </p>

        <div className="max-w-lg pt-2">
          <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5">
            {locale === "fr"
              ? "Ton URL GitHub Pages (ex: https://tonpseudo.github.io/underpick)"
              : "Your GitHub Pages URL"}
          </label>
          <input
            type="url"
            value={customBaseUrl}
            onChange={(e) => setCustomBaseUrl(e.target.value)}
            className="w-full rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-white focus:border-[#D94E28] focus:outline-none"
          />
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PIN_TEMPLATES.map((pin) => {
          const fullUrl = `${customBaseUrl.replace(/\/$/, "")}${pin.targetPath}`;
          return (
            <div
              key={pin.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E5E0D8] bg-white p-5 space-y-4"
            >
              {/* Live 2:3 Mini Preview */}
              <div
                className="aspect-[2/3] w-full rounded-2xl p-5 flex flex-col justify-between text-center border border-black/10"
                style={{ backgroundColor: pin.bg, color: pin.textInk }}
              >
                <div className="space-y-2">
                  <p
                    className="font-mono text-[9px] font-bold tracking-widest uppercase"
                    style={{ color: pin.accent }}
                  >
                    {pin.eyebrow}
                  </p>
                  <span
                    className="inline-block rounded-full px-3 py-1 text-[10px] font-bold text-white"
                    style={{ backgroundColor: pin.accent }}
                  >
                    {pin.badge}
                  </span>
                  <h2 className="font-editorial text-xl font-bold leading-tight pt-1">
                    {pin.headline}
                  </h2>
                  <p className="text-[11px] opacity-75 leading-snug">{pin.subline}</p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 my-3">
                  {pin.emojis.map((em) => (
                    <div
                      key={em}
                      className="rounded-xl py-4 text-3xl flex items-center justify-center border border-black/5"
                      style={{ backgroundColor: pin.cardBg }}
                    >
                      {em}
                    </div>
                  ))}
                </div>

                <div className="font-editorial text-sm font-bold">UnderPick.</div>
              </div>

              {/* Copyable SEO Metadata */}
              <div className="space-y-1.5 text-xs">
                <p className="font-bold text-[#18181B] line-clamp-2">{pin.pinTitle}</p>
                <p className="text-zinc-500 line-clamp-2">{pin.pinDescription}</p>
                <p className="font-mono text-[10px] text-[#D94E28] truncate">{fullUrl}</p>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2 pt-2 border-t border-[#EFECE6]">
                <button
                  type="button"
                  onClick={() => downloadPinPng(pin)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#18181B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#D94E28] transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Télécharger PNG (1000×1500)</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => copyPinText(pin)}
                    className="inline-flex items-center justify-center gap-1 rounded-full border border-[#DDD6C9] bg-[#F7F5F0] px-3 py-2 text-[11px] font-bold text-zinc-800 hover:border-[#18181B] cursor-pointer"
                  >
                    {copiedId === pin.id ? (
                      <Check className="h-3.5 w-3.5 text-[#3F5E3B]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedId === pin.id ? "Copié !" : "Copier texte"}</span>
                  </button>

                  <a
                    href="https://www.pinterest.com/pin-creation-tool/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-full border border-[#E60023]/30 bg-[#E60023]/5 px-3 py-2 text-[11px] font-bold text-[#E60023] hover:bg-[#E60023] hover:text-white transition-colors"
                  >
                    <span>Pinterest</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
