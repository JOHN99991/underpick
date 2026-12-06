import Link from "next/link";
import { notFound } from "next/navigation";
import { resolvePublicAsset } from "@/config/site";
import { GIFT_GUIDES, getGuideProducts } from "@/data/catalog";
import { DICTIONARIES, isValidLocale } from "@/lib/i18n";

export default async function GuidesHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = DICTIONARIES[locale];

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 space-y-10">
      <nav className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6A63] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#1C1B19]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <span className="text-[#1C1B19]">{dict.nav.guides}</span>
      </nav>

      <header className="rounded-3xl border border-[#E5DFD3] bg-[#EDE8DD] p-8 sm:p-12">
        <span className="inline-block rounded-full border border-[#D4CCB9] bg-[#FFFFFF] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
          {GIFT_GUIDES.length} {locale === "fr" ? "DOSSIERS ÉDITORIAUX" : "CURATED DOSSIERS"}
        </span>
        <h1 className="mt-4 font-editorial text-[34px] sm:text-[46px] leading-[1.12] font-bold text-[#1C1B19]">
          {dict.guidesPage.title}
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-[#6E6A63] max-w-2xl">
          {dict.guidesPage.subtitle}
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GIFT_GUIDES.map((guide) => {
          const count = getGuideProducts(guide).length;
          return (
            <Link
              key={guide.slug}
              href={`/${locale}/guides/${guide.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-[#FFFFFF] overflow-hidden hover:border-[#C8BFB0] hover:-translate-y-0.5 transition-all"
            >
              <div>
                {guide.coverImage && (
                  <div className="h-44 w-full overflow-hidden bg-[#EDE8DD] border-b border-[#EFECE4]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={resolvePublicAsset(guide.coverImage)}
                      alt={guide.title[locale]}
                      className="h-full w-full object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#C65D3B]">
                      {guide.emoji} {guide.eyebrow?.[locale] ?? dict.nav.guides}
                    </span>
                    <span className="rounded-full bg-[#F6F3EC] border border-[#E5DFD3] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1C1B19]">
                      {count} {dict.guidesPage.productsCount}
                    </span>
                  </div>
                  <h2 className="mt-3 font-editorial text-[20px] leading-[1.3] font-semibold text-[#1C1B19] group-hover:text-[#C65D3B] transition-colors">
                    {guide.title[locale]}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#6E6A63]">
                    {guide.subtitle[locale]}
                  </p>
                </div>
              </div>
              <span className="px-6 pb-6 pt-1 text-[12.5px] font-semibold text-[#1C1B19] group-hover:text-[#C65D3B]">
                {dict.guidesPage.readGuide}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
