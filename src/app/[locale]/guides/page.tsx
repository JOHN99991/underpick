import Link from "next/link";
import { notFound } from "next/navigation";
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
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-[30px] space-y-10">
      <nav className="text-[12px] uppercase text-[#6C6C6C] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#000000]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <span className="text-[#000000]">{dict.nav.guides}</span>
      </nav>

      <header className="border border-[#000000] bg-[#D9D9D9] p-[30px] sm:p-[48px]">
        <p className="text-[12px] uppercase text-[#000000]">
          {GIFT_GUIDES.length} {locale === "fr" ? "GUIDES DISPONIBLES" : "CURATED GUIDES"}
        </p>
        <h1 className="mt-2 text-[32px] sm:text-[42px] leading-[1.12] font-normal uppercase text-[#000000]">
          {dict.guidesPage.title}
        </h1>
        <p className="mt-3 text-[16px] text-[#1D1D1B] max-w-2xl">
          {dict.guidesPage.subtitle}
        </p>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#000000] border border-[#000000]">
        {GIFT_GUIDES.map((guide, idx) => {
          const count = getGuideProducts(guide).length;
          return (
            <Link
              key={guide.slug}
              href={`/${locale}/guides/${guide.slug}`}
              className="group flex flex-col justify-between bg-[#FFFFFF] p-[30px] hover:bg-[#F3F3F3] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-[12px] uppercase text-[#6C6C6C]">
                  <span>INDEX {String(idx + 1).padStart(2, "0")}</span>
                  <span>
                    {count} {dict.guidesPage.productsCount}
                  </span>
                </div>
                <h2 className="mt-5 text-[20px] leading-[26px] font-normal text-[#000000]">
                  {guide.title[locale]}
                </h2>
                <p className="mt-2 text-[14px] leading-[20px] text-[#6C6C6C]">
                  {guide.subtitle[locale]}
                </p>
              </div>
              <span className="mt-6 text-[12px] font-medium uppercase text-[#000000] underline underline-offset-4">
                {dict.guidesPage.readGuide}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
