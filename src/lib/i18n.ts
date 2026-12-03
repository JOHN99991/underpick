import type { Locale } from "@/config/affiliates";

export const SUPPORTED_LOCALES: Locale[] = ["fr", "en"];

export function isValidLocale(value: string): value is Locale {
  return value === "fr" || value === "en";
}

export interface Dictionary {
  brandName: string;
  metaTitle: string;
  metaDescription: string;
  nav: {
    dailyPick: string;
    underPrefix: string;
    deals: string;
    guides: string;
    giftFinder: string;
    newBadge: string;
    langAndStore: string;
  };
  dealsStrip: {
    eyebrow: string;
    title: string;
    subtitle: string;
    seeAll: string;
    viewDeal: string;
    listPrice: string;
  };
  hero: {
    badge: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    newsletterLabel: string;
    newsletterPlaceholder: string;
    newsletterBtn: string;
    newsletterSuccess: string;
  };
  finder: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepRecipient: string;
    stepCategory: string;
    stepBudget: string;
    anyOption: string;
    resultsTitle: string;
    noResults: string;
    reset: string;
  };
  budgets: {
    sectionTitle: string;
    sectionSubtitle: string;
    picksLabel: string;
    seeAll: string;
    underLabel: string;
  };
  dailyPick: {
    eyebrow: string;
    title: string;
    nextRotation: string;
    cta: string;
  };
  search: {
    title: string;
    placeholder: string;
    hint: string;
    countLabel: string;
    noMatch: string;
  };
  categories: {
    sectionTitle: string;
    all: string;
  };
  leadMagnet: {
    badge: string;
    title: string;
    description: string;
    emailPlaceholder: string;
    cta: string;
    successTitle: string;
    successBody: string;
    floatingTitle: string;
    floatingSubtitle: string;
  };
  favorites: {
    title: string;
    subtitle: string;
  };
  valueProps: {
    items: Array<{ title: string; body: string }>;
  };
  card: {
    newBadge: string;
    freeBadge: string;
    viewDetails: string;
    viewOnAmazon: string;
    priceAsOf: string;
    priceDisclaimer: string;
    detailsBtn: string;
    underCap: string;
  };
  filters: {
    forWho: string;
    all: string;
    category: string;
    sortBy: string;
    sortBest: string;
    sortDiscount: string;
    sortLowest: string;
  };
  productPage: {
    backHome: string;
    whyPicked: string;
    checkAmazon: string;
    amazonNotice: string;
    shareTitle: string;
    copyLink: string;
    copied: string;
    bundleTitle: string;
    bundleSubtitle: string;
    inGuides: string;
    relatedTitle: string;
  };
  guidesPage: {
    title: string;
    subtitle: string;
    readGuide: string;
    productsCount: string;
  };
  dealsPage: {
    title: string;
    subtitle: string;
    updatedLabel: string;
  };
  footer: {
    tagline: string;
    linksTitle: string;
    guidesTitle: string;
    newsletterTitle: string;
    disclosure: string;
    copyright: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  fr: {
    brandName: "UnderPick",
    metaTitle: "UnderPick | Idées cadeaux & pépites Amazon selon votre budget",
    metaDescription:
      "Trouvez les meilleurs cadeaux, gadgets tech, cuisine, maison et jeux sur Amazon, classés par budget (-15 €, -25 €, -50 €, -100 €) et testés pour faire plaisir.",
    nav: {
      dailyPick: "Sélection du jour",
      underPrefix: "Moins de",
      deals: "Bons plans",
      guides: "Guides cadeaux",
      giftFinder: "Trouver un cadeau",
      newBadge: "NOUVEAU",
      langAndStore: "Langue & boutique",
    },
    dealsStrip: {
      eyebrow: "BONS PLANS AMAZON · SÉLECTION ACTUALISÉE",
      title: "Offres flash du moment",
      subtitle: "Des réductions vérifiées sur nos produits préférés.",
      seeAll: "Voir toutes les offres →",
      viewDeal: "Voir l'offre →",
      listPrice: "Prix conseillé :",
    },
    hero: {
      badge: "Sélection indépendante · Multi-boutiques Amazon",
      titleBefore: "Trouvez le cadeau idéal",
      titleHighlight: "sans dépasser",
      titleAfter: "votre budget.",
      subtitle:
        "Tech, cuisine, maison cosy, jeux et animaux : nos meilleures découvertes Amazon classées par tranche de prix pour acheter malin en 30 secondes.",
      ctaPrimary: "Explorer à moins de 25 €",
      ctaSecondary: "Lancer l'assistant cadeau",
      newsletterLabel: "Les pépites de la semaine chaque lundi :",
      newsletterPlaceholder: "votre@email.fr",
      newsletterBtn: "M'inscrire",
      newsletterSuccess: "C'est noté ! Vous recevrez notre prochaine sélection lundi.",
    },
    finder: {
      eyebrow: "ASSISTANT CADEAU EN 3 CLICS",
      title: "Pour qui cherchez-vous aujourd'hui ?",
      subtitle: "Filtrez instantanément par destinataire, univers et budget maximum.",
      stepRecipient: "1. Destinataire",
      stepCategory: "2. Univers",
      stepBudget: "3. Budget max",
      anyOption: "Peu importe",
      resultsTitle: "Idées sélectionnées pour vous",
      noResults: "Aucune pépite exacte pour cette combinaison — essayez d'élargir le budget.",
      reset: "Réinitialiser",
    },
    budgets: {
      sectionTitle: "Parcourir par budget",
      sectionSubtitle: "Choisissez votre plafond et découvrez uniquement des valeurs sûres.",
      picksLabel: "pépites",
      seeAll: "Voir les",
      underLabel: "Moins de",
    },
    dailyPick: {
      eyebrow: "COUP DE CŒUR DU JOUR",
      title: "Sélection du jour",
      nextRotation: "Prochaine rotation dans",
      cta: "Voir sur Amazon →",
    },
    search: {
      title: "Recherche rapide dans le catalogue",
      placeholder: "Ex : café, LEGO, bureau, chat, lampe, Secret Santa...",
      hint: "Tapez au moins 2 caractères pour filtrer instantanément.",
      countLabel: "résultats trouvés",
      noMatch: "Aucun produit ne correspond à cette recherche.",
    },
    categories: {
      sectionTitle: "Explorer par univers",
      all: "Tout voir",
    },
    leadMagnet: {
      badge: "PDF GRATUIT · 12 PAGES",
      title: "Le Kit Cadeaux & Budget 2026 à imprimer",
      description:
        "Planificateur de cadeaux de Noël, idées Secret Santa à moins de 15 € et checklist d'anniversaires — envoyé instantanément par email.",
      emailPlaceholder: "Votre adresse email...",
      cta: "🔓 Débloquer gratuitement",
      successTitle: "Votre kit est prêt !",
      successBody: "Téléchargement lancé (aperçu checklist débloqué ci-dessous).",
      floatingTitle: "Kit Cadeaux & Budget Gratuit",
      floatingSubtitle: "Idées Secret Santa + Planner PDF",
    },
    favorites: {
      title: "Les préférés de la communauté",
      subtitle: "Nos meilleures ventes et valeurs sûres plébiscitées toute l'année.",
    },
    valueProps: {
      items: [
        {
          title: "Classés par vrai budget",
          body: "Fini les pages infinies : démarrez directement par ce que vous voulez dépenser.",
        },
        {
          title: "Multi-univers utiles",
          body: "Des idées concrètes pour la cuisine, le bureau, les enfants, la maison et vos animaux.",
        },
        {
          title: "Liens Amazon locaux",
          body: "Basculer entre France, US, UK, Allemagne ou Canada met à jour tous les liens automatiquement.",
        },
      ],
    },
    card: {
      newBadge: "Nouveau",
      freeBadge: "Bon plan",
      viewDetails: "Fiche →",
      viewOnAmazon: "Voir sur Amazon →",
      priceAsOf: "Prix indicatif :",
      priceDisclaimer:
        "Les prix et la disponibilité sur Amazon évoluent fréquemment. Vérifiez toujours le tarif final sur la fiche Amazon avant d'acheter.",
      detailsBtn: "Détails",
      underCap: "Moins de",
    },
    filters: {
      forWho: "Pour :",
      all: "Tous",
      category: "Univers :",
      sortBy: "Trier :",
      sortBest: "Meilleures sélections",
      sortDiscount: "Plus grosse remise",
      sortLowest: "Prix croissant",
    },
    productPage: {
      backHome: "← Retour à l'accueil",
      whyPicked: "Pourquoi nous l'avons sélectionné",
      checkAmazon: "Voir le prix sur Amazon →",
      amazonNotice:
        "Lien affilié Amazon : si vous achetez via ce lien, nous pouvons percevoir une petite commission sans aucun coût supplémentaire pour vous.",
      shareTitle: "Partager cette idée",
      copyLink: "Copier le lien",
      copied: "Lien copié !",
      bundleTitle: "Compléter le panier (idées associées)",
      bundleSubtitle:
        "Ajoutez un petit complément dans le même budget pour un cadeau encore plus mémorable.",
      inGuides: "Présent dans ces guides",
      relatedTitle: "Vous aimerez aussi",
    },
    guidesPage: {
      title: "Guides cadeaux & sélections thématiques",
      subtitle: "Des listes prêtes à l'emploi par occasion, destinataire et budget.",
      readGuide: "Voir le guide →",
      productsCount: "idées",
    },
    dealsPage: {
      title: "Bons plans & remises Amazon",
      subtitle: "Sélection d'articles remisés à surveiller selon votre budget.",
      updatedLabel: "Mis à jour le",
    },
    footer: {
      tagline: "Des idées cadeaux et trouvailles Amazon triées sur le volet, par budget.",
      linksTitle: "Budgets",
      guidesTitle: "Découvrir",
      newsletterTitle: "Newsletter hebdo",
      disclosure:
        "En tant que Partenaire Amazon, UnderPick réalise un bénéfice sur les achats remplissant les conditions requises. Les prix affichés sont donnés à titre indicatif et peuvent varier sur Amazon.",
      copyright: "UnderPick · Projet d'affiliation Amazon multi-boutiques.",
    },
  },
  en: {
    brandName: "UnderPick",
    metaTitle: "UnderPick | Curated Amazon Gifts & Smart Finds by Budget",
    metaDescription:
      "Discover curated Amazon gifts, tech desk gear, kitchen gadgets, cozy home picks, and family games organized by budget (Under $15, $25, $50, $100).",
    nav: {
      dailyPick: "Daily Pick",
      underPrefix: "Under",
      deals: "Deals",
      guides: "Gift Guides",
      giftFinder: "Gift Finder",
      newBadge: "NEW",
      langAndStore: "Language & Store",
    },
    dealsStrip: {
      eyebrow: "LIVE AMAZON DEALS · CURATED PICKS",
      title: "Today's Top Discounts",
      subtitle: "Verified price drops on standout everyday finds.",
      seeAll: "See all deals →",
      viewDeal: "View deal →",
      listPrice: "List price:",
    },
    hero: {
      badge: "Independent Curation · Multi-Storefront Amazon Links",
      titleBefore: "Find the right gift",
      titleHighlight: "without blowing",
      titleAfter: "your budget.",
      subtitle:
        "Tech, coffee & kitchen, cozy home, kids, and pets: hand-picked Amazon gems sorted by price tier so you can pick a winner in 30 seconds.",
      ctaPrimary: "Browse Under $25",
      ctaSecondary: "Try the Gift Finder",
      newsletterLabel: "Weekly top finds every Monday:",
      newsletterPlaceholder: "you@email.com",
      newsletterBtn: "Join Free",
      newsletterSuccess: "You're in! Look out for Monday's curated drop.",
    },
    finder: {
      eyebrow: "3-CLICK GIFT FINDER",
      title: "Who are you shopping for today?",
      subtitle: "Narrow down by recipient, category, and max budget in real time.",
      stepRecipient: "1. Recipient",
      stepCategory: "2. Category",
      stepBudget: "3. Max Budget",
      anyOption: "Anyone / Any",
      resultsTitle: "Matched picks for you",
      noResults: "No exact match for that combo — try raising your budget tier.",
      reset: "Reset filters",
    },
    budgets: {
      sectionTitle: "Shop by Budget",
      sectionSubtitle: "Start with what you want to spend—only vetted crowd-pleasers inside.",
      picksLabel: "picks",
      seeAll: "See all",
      underLabel: "Under",
    },
    dailyPick: {
      eyebrow: "FEATURED SPOTLIGHT",
      title: "Pick of the Day",
      nextRotation: "Next rotation in",
      cta: "Check on Amazon →",
    },
    search: {
      title: "Instant Catalog Search",
      placeholder: "Try: espresso, LEGO, desk lamp, cat, Secret Santa...",
      hint: "Type at least 2 characters to filter instantly.",
      countLabel: "matches found",
      noMatch: "No items matched your search.",
    },
    categories: {
      sectionTitle: "Explore by Category",
      all: "All Categories",
    },
    leadMagnet: {
      badge: "FREE PRINTABLE · 12 PAGES",
      title: "The 2026 Gift & Budget Planner Kit",
      description:
        "Printable Secret Santa sheets, under-$15 stocking stuffer ideas, and a year-round birthday tracker—sent straight to your inbox.",
      emailPlaceholder: "Your email address...",
      cta: "🔓 Unlock Free Kit",
      successTitle: "Your kit is unlocked!",
      successBody: "Printable checklist preview is ready below.",
      floatingTitle: "Free Gift Planner Kit",
      floatingSubtitle: "Secret Santa & Budget PDF",
    },
    favorites: {
      title: "Shopper Favorites",
      subtitle: "Our most-clicked, highest-rated picks that work all year round.",
    },
    valueProps: {
      items: [
        {
          title: "Organized by Real Budget",
          body: "Skip endless scrolling—start from the exact dollar or euro cap you have in mind.",
        },
        {
          title: "Useful Across Every Room",
          body: "Smart picks across desk tech, kitchen & coffee, kids, cozy home, and pets.",
        },
        {
          title: "Multi-Storefront Routing",
          body: "Switch between US, FR, UK, Germany, or Canada to localize currency and Amazon links.",
        },
      ],
    },
    card: {
      newBadge: "New",
      freeBadge: "Hot Deal",
      viewDetails: "Details →",
      viewOnAmazon: "View on Amazon →",
      priceAsOf: "Est. price:",
      priceDisclaimer:
        "Product prices and availability on Amazon are accurate as of the indicated time and are subject to change. Verify the final price on Amazon before purchasing.",
      detailsBtn: "Details",
      underCap: "Under",
    },
    filters: {
      forWho: "For:",
      all: "All",
      category: "Category:",
      sortBy: "Sort:",
      sortBest: "Featured Picks",
      sortDiscount: "Biggest Discount",
      sortLowest: "Lowest Price",
    },
    productPage: {
      backHome: "← Back to Home",
      whyPicked: "Why we picked it",
      checkAmazon: "Check price on Amazon →",
      amazonNotice:
        "Amazon Affiliate Link: If you purchase through this link, we may earn a small commission at no extra cost to you.",
      shareTitle: "Share this find",
      copyLink: "Copy link",
      copied: "Copied!",
      bundleTitle: "Complete the Gift Bundle",
      bundleSubtitle:
        "Pair this with a thoughtful under-budget add-on to make an unforgettable gift.",
      inGuides: "Featured in these guides",
      relatedTitle: "People also love",
    },
    guidesPage: {
      title: "Curated Gift Guides",
      subtitle: "Ready-to-shop collections organized by occasion, recipient, and budget.",
      readGuide: "Open guide →",
      productsCount: "picks",
    },
    dealsPage: {
      title: "Amazon Deals & Markdowns",
      subtitle: "Hand-picked discounted finds filtered by your budget cap.",
      updatedLabel: "Updated",
    },
    footer: {
      tagline: "Hand-picked Amazon gifts & clever everyday finds, organized by budget.",
      linksTitle: "Budgets",
      guidesTitle: "Explore",
      newsletterTitle: "Weekly Newsletter",
      disclosure:
        "As an Amazon Associate, UnderPick earns from qualifying purchases. Prices and availability shown are indicative and subject to change on Amazon.",
      copyright: "UnderPick · Multi-Storefront Amazon Affiliate Platform.",
    },
  },
};
