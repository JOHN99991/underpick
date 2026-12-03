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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      <nav className="text-xs font-bold text-slate-500 flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-slate-900">
          {dict.brandName}
        </Link>
        <span>/</span>
        <span className="text-slate-900">{dict.nav.guides}</span>
      </nav>

      <header className="rounded-3xl border border-slate-200 bg-gradient-to-br from-amber-50/80 via-white to-sky-50/80 p-7 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
          📚 {dict.guidesPage.title}
        </h1>
        <p className="mt-2 text-base text-slate-600 max-w-2xl">
          {dict.guidesPage.subtitle}
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GIFT_GUIDES.map((guide) => {
          const count = getGuideProducts(guide).length;
          return (
            <Link
              key={guide.slug}
              href={`/${locale}/guides/${guide.slug}`}
              className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-gradient-to-br ${guide.accentBg} p-6 hover:shadow-md transition-all`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{guide.emoji}</span>
                  <span className="rounded-full bg-white/90 border border-slate-200 px-2.5 py-0.5 text-xs font-extrabold text-slate-700">
                    {count} {dict.guidesPage.productsCount}
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {guide.title[locale]}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {guide.subtitle[locale]}
                </p>
              </div>
              <span className="mt-5 inline-block text-xs font-extrabold text-blue-600">
                {dict.guidesPage.readGuide}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
