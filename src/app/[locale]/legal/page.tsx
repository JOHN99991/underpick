import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";
import { isValidLocale } from "@/lib/i18n";

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const isFr = locale === "fr";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-8">
      <nav className="text-xs font-mono text-zinc-500 flex items-center gap-2">
        <Link href={`/${locale}`} className="hover:text-[#18181B]">
          UnderPick
        </Link>
        <span>/</span>
        <span className="text-[#18181B]">
          {isFr ? "Mentions légales & Affiliation" : "Legal & Affiliate Disclosure"}
        </span>
      </nav>

      <article className="rounded-3xl border border-[#E5E0D8] bg-white p-8 sm:p-10 space-y-6 text-sm leading-relaxed text-zinc-700">
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#18181B]">
          {isFr
            ? "Mentions légales, Confidentialité & Transparence Amazon"
            : "Affiliate Disclosure, Privacy & About"}
        </h1>

        <section className="space-y-2">
          <h2 className="font-editorial text-xl font-bold text-[#18181B]">
            {isFr ? "1. Programme Partenaires Amazon" : "1. Amazon Associates Disclosure"}
          </h2>
          <p>
            {isFr
              ? "En tant que Partenaire Amazon, UnderPick réalise un bénéfice sur les achats remplissant les conditions requises. Lorsque vous cliquez sur un lien Amazon présent sur ce site et effectuez un achat, nous pouvons percevoir une petite commission sans aucun surcoût pour vous."
              : "As an Amazon Associate, UnderPick earns from qualifying purchases. When you click an Amazon link on this site and buy an item, we may receive a small commission at zero extra cost to you."}
          </p>
          <p>
            {isFr
              ? "Les prix et la disponibilité affichés sur UnderPick sont indicatifs et peuvent évoluer à tout moment sur Amazon. Le prix final affiché sur Amazon au moment de la commande fait foi."
              : "Prices and availability displayed on UnderPick are indicative and subject to change on Amazon. Always check the final price on Amazon before completing a purchase."}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-xl font-bold text-[#18181B]">
            {isFr ? "2. Politique de confidentialité" : "2. Privacy Policy"}
          </h2>
          <p>
            {isFr
              ? "UnderPick stocke uniquement vos préférences locales (boutique Amazon choisie et contenu de votre Coffret Cadeau) dans le stockage local de votre navigateur. Si vous vous inscrivez à la newsletter, votre adresse email sert exclusivement à vous envoyer nos sélections hebdomadaires et peut être supprimée sur simple demande."
              : "UnderPick stores only your local preferences (selected Amazon storefront and custom Gift Box items) in your browser's local storage. If you subscribe to our newsletter, your email is used solely for weekly curated drops and can be deleted anytime."}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-xl font-bold text-[#18181B]">
            {isFr ? "3. Contact" : "3. Contact"}
          </h2>
          <p>
            {isFr ? "Pour toute question ou partenariat : " : "Questions or inquiries: "}
            <span className="font-mono font-bold text-[#18181B]">
              {SITE_CONFIG.contactEmail}
            </span>
          </p>
        </section>
      </article>
    </div>
  );
}
