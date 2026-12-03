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
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-10 space-y-10">
      <nav className="text-[13px] font-semibold text-[#666666] flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#204E4A]">
          {dict.brandName}
        </Link>
        <span>/</span>
        <span className="text-[#204E4A]">{dict.nav.guides}</span>
      </nav>

      <header className="rounded-[40px] bg-[#204E4A] p-8 sm:p-12 text-[#FFFFFF]">
        <span className="inline-block rounded-full bg-[#E1E53F] px-4 py-1 text-[12px] font-bold uppercase tracking-[1px] text-[#204E4A]">
          {GIFT_GUIDES.length} {locale === "fr" ? "GUIDES CADEAUX" : "CURATED GUIDES"}
        </span>
        <h1 className="mt-4 text-[34px] sm:text-[46px] leading-[1.15] font-medium">
          {dict.guidesPage.title}
        </h1>
        <p className="mt-3 text-[17px] text-[#B3C3C1] max-w-2xl">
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
              className="group flex flex-col justify-between rounded-[30px] bg-[#F4F1EB] p-7 hover:-translate-y-1 transition-transform"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFFFFF] text-2xl">
                    {guide.emoji}
                  </span>
                  <span className="rounded-full bg-[#E1E53F] px-3.5 py-1 text-[12px] font-bold text-[#204E4A]">
                    {count} {dict.guidesPage.productsCount}
                  </span>
                </div>
                <h2 className="mt-5 text-[20px] leading-[26px] font-semibold text-[#204E4A] group-hover:text-[#C1452E] transition-colors">
                  {guide.title[locale]}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#666666]">
                  {guide.subtitle[locale]}
                </p>
              </div>
              <span className="mt-6 text-[14px] font-semibold text-[#204E4A]">
                {dict.guidesPage.readGuide}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
