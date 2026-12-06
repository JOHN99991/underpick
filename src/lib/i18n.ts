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
    metaTitle: "UnderPick | Slow Tech, Impression 3D, Setup IA & Objets Durables sur Amazon",
    metaDescription:
      "Sélection éditoriale d'objets durables sur Amazon : Dumbphones & Déconnexion, Impression 3D débutant, Setup IA & Productivité, Photo Argentique, Audio Rétro et Atelier EDC — classés par budget.",
    nav: {
      dailyPick: "Objet du jour",
      underPrefix: "Moins de",
      deals: "Offres",
      guides: "Dossiers",
      giftFinder: "Sélecteur",
      newBadge: "NOUVEAU",
      langAndStore: "Langue & boutique",
    },
    dealsStrip: {
      eyebrow: "SÉLECTION AMAZON · REMISES VÉRIFIÉES",
      title: "Pièces remisées du moment",
      subtitle: "Baisses de prix repérées sur nos essentiels bureau, café, atelier et déconnexion.",
      seeAll: "Voir toutes les offres",
      viewDeal: "Voir sur Amazon",
      listPrice: "Prix conseillé :",
    },
    hero: {
      badge: "CURATION INDÉPENDANTE · AMAZON",
      titleBefore: "Moins de bruit,",
      titleHighlight: "de meilleurs objets",
      titleAfter: "pour créer et décrocher.",
      subtitle:
        "Dumbphones, impression 3D, outils IA de bureau, photo argentique, réparation EDC et rituels sans écran — repérés sur Amazon et triés selon votre budget.",
      ctaPrimary: "Parcourir le catalogue",
      ctaSecondary: "Explorer les 3 dossiers phares",
      newsletterLabel: "La Lettre Objet, une fois par mois :",
      newsletterPlaceholder: "votre@email.fr",
      newsletterBtn: "S'abonner",
      newsletterSuccess: "Merci ! Vous recevrez notre prochaine édition éditoriale.",
    },
    finder: {
      eyebrow: "SÉLECTEUR STUDIO",
      title: "Quel objet cherchez-vous aujourd'hui ?",
      subtitle: "Filtrez par profil, univers éditorial et plafond de budget.",
      stepRecipient: "1. Profil",
      stepCategory: "2. Univers",
      stepBudget: "3. Budget max",
      anyOption: "Tous",
      resultsTitle: "Objets correspondants",
      noResults: "Aucun objet exact pour ce filtre — essayez d'augmenter le budget maximum.",
      reset: "Réinitialiser les filtres",
    },
    budgets: {
      sectionTitle: "Explorer par budget",
      sectionSubtitle: "De l'accessoire malin à 12 € jusqu'à l'imprimante 3D prête à l'emploi.",
      picksLabel: "objets",
      seeAll: "Tous les dossiers",
      underLabel: "Moins de",
    },
    dailyPick: {
      eyebrow: "PIÈCE PHARE",
      title: "L'objet à la une",
      nextRotation: "Prochaine sélection dans",
      cta: "Voir sur Amazon →",
    },
    search: {
      title: "Rechercher un objet",
      placeholder: "Ex : Bambu Lab, dumbphone, PLA mat, réveil bois, micro IA, Kodak...",
      hint: "Tapez au moins 2 caractères pour filtrer en direct.",
      countLabel: "objets trouvés",
      noMatch: "Aucun objet ne correspond à cette recherche.",
    },
    categories: {
      sectionTitle: "Univers éditoriaux",
      all: "Tous les univers",
    },
    leadMagnet: {
      badge: "GUIDE GRATUIT",
      title: "Le Manuel Slow Tech & Atelier 2026",
      description:
        "Nos configurations complètes Déconnexion, Impression 3D débutant et Bureau IA par tranche de budget.",
      emailPlaceholder: "Votre adresse email...",
      cta: "Recevoir le guide",
      successTitle: "Guide débloqué",
      successBody: "Votre récapitulatif est prêt ci-dessous.",
      floatingTitle: "Manuel Slow Tech 2026",
      floatingSubtitle: "Configurations & Budgets",
    },
    favorites: {
      title: "Les essentiels plébiscités",
      subtitle: "Les pièces les mieux notées et les plus durables de notre catalogue.",
    },
    valueProps: {
      items: [
        {
          title: "Esthétique & utilité réelle",
          body: "Zéro gadget jetable : chaque objet améliore l'attention, la création manuelle ou le confort quotidien.",
        },
        {
          title: "Classés par budget clair",
          body: "Filtrez de 15 € à 300 € pour composer un kit cohérent sans dépasser votre enveloppe.",
        },
        {
          title: "Achat direct sur Amazon",
          body: "Même tarif Amazon, livraison Prime et retours simples sur votre boutique locale.",
        },
      ],
    },
    card: {
      newBadge: "Nouveau",
      freeBadge: "Offre",
      viewDetails: "Fiche →",
      viewOnAmazon: "Voir sur Amazon",
      priceAsOf: "Prix indicatif :",
      priceDisclaimer:
        "Les tarifs et la disponibilité sur Amazon évoluent régulièrement. Vérifiez le montant final directement sur la page Amazon avant commande.",
      detailsBtn: "Information prix",
      underCap: "Moins de",
    },
    filters: {
      forWho: "Profil :",
      all: "Tous",
      category: "Univers :",
      sortBy: "Trier :",
      sortBest: "Mieux notés",
      sortDiscount: "Plus forte remise",
      sortLowest: "Prix croissant",
    },
    productPage: {
      backHome: "← Catalogue",
      whyPicked: "Pourquoi cet objet est dans notre sélection",
      checkAmazon: "Voir sur Amazon",
      amazonNotice:
        "Lien Partenaire Amazon : en commandant via ce bouton, UnderPick peut percevoir une commission sans aucun surcoût pour vous.",
      shareTitle: "Partager cette pièce",
      copyLink: "Copier le lien",
      copied: "Lien copié",
      bundleTitle: "Associer dans le même esprit",
      bundleSubtitle:
        "Les objets complémentaires qui fonctionnent naturellement avec cette pièce.",
      inGuides: "Présent dans ces dossiers éditoriaux",
      relatedTitle: "Dans le même univers",
    },
    guidesPage: {
      title: "Dossiers Éditoriaux & Configurations",
      subtitle:
        "Déconnexion, impression 3D, bureau IA, argentique, audio rétro et réparation : nos sélections complètes objet par objet.",
      readGuide: "Lire le dossier →",
      productsCount: "objets",
    },
    dealsPage: {
      title: "Offres & Baisses de Prix Amazon",
      subtitle: "Sélection d'équipements Slow Tech, bureau, café et atelier actuellement remisés.",
      updatedLabel: "Actualisé",
    },
    footer: {
      tagline:
        "Objets durables, Slow Tech, Impression 3D, Argentique & Setup IA — sélectionnés sur Amazon et classés par budget.",
      linksTitle: "Par Budget",
      guidesTitle: "Dossiers",
      newsletterTitle: "La Lettre Objet",
      disclosure:
        "En tant que Partenaire Amazon, UnderPick réalise un bénéfice sur les achats remplissant les conditions requises. Les prix affichés sont indicatifs et susceptibles d'évoluer sur Amazon.",
      copyright: "UnderPick · Sélection éditoriale indépendante.",
    },
  },
  en: {
    brandName: "UnderPick",
    metaTitle: "UnderPick | Slow Tech, 3D Printing, AI Desk & Intentional Gear on Amazon",
    metaDescription:
      "Curated intentional hardware on Amazon: Dumbphones & Digital Detox, Beginner 3D Printing, AI Productivity Desk, Film Photography, Retro Audio & EDC Repair — sorted by budget.",
    nav: {
      dailyPick: "Featured Object",
      underPrefix: "Under",
      deals: "Markdowns",
      guides: "Dossiers",
      giftFinder: "Selector",
      newBadge: "NEW",
      langAndStore: "Language & Store",
    },
    dealsStrip: {
      eyebrow: "CURATED AMAZON MARKDOWNS",
      title: "Current Price Drops",
      subtitle: "Verified discounts across desk hardware, specialty coffee, maker tools, and calm living.",
      seeAll: "Browse all markdowns",
      viewDeal: "View on Amazon",
      listPrice: "List price:",
    },
    hero: {
      badge: "INDEPENDENT CURATION · AMAZON",
      titleBefore: "Less noise,",
      titleHighlight: "better hardware",
      titleAfter: "for making & unplugging.",
      subtitle:
        "Dumbphones, beginner 3D printers, AI desk hardware, 35mm film, EDC repair kits, and screen-free rituals — vetted on Amazon and organized by budget.",
      ctaPrimary: "Browse the catalog",
      ctaSecondary: "Read featured dossiers",
      newsletterLabel: "Monthly Object Dispatch:",
      newsletterPlaceholder: "you@email.com",
      newsletterBtn: "Subscribe",
      newsletterSuccess: "You're subscribed to the next monthly dispatch.",
    },
    finder: {
      eyebrow: "STUDIO SELECTOR",
      title: "What kind of object are you looking for?",
      subtitle: "Filter instantly by profile, editorial world, and maximum budget.",
      stepRecipient: "1. Profile",
      stepCategory: "2. World",
      stepBudget: "3. Max Budget",
      anyOption: "All",
      resultsTitle: "Matched objects",
      noResults: "No exact match for that combination — try raising your maximum budget.",
      reset: "Reset filters",
    },
    budgets: {
      sectionTitle: "Browse by Budget",
      sectionSubtitle: "From $12 tactile accessories to turnkey starter 3D printers.",
      picksLabel: "objects",
      seeAll: "All dossiers",
      underLabel: "Under",
    },
    dailyPick: {
      eyebrow: "SPOTLIGHT",
      title: "Featured Object",
      nextRotation: "Next rotation in",
      cta: "View on Amazon →",
    },
    search: {
      title: "Search the Catalog",
      placeholder: "Try: Bambu Lab, dumbphone, matte PLA, wooden clock, AI mic, Kodak...",
      hint: "Type at least 2 characters to filter instantly.",
      countLabel: "objects found",
      noMatch: "No objects matched your search.",
    },
    categories: {
      sectionTitle: "Editorial Worlds",
      all: "All Worlds",
    },
    leadMagnet: {
      badge: "FREE HANDBOOK",
      title: "The 2026 Slow Tech & Maker Setup Guide",
      description:
        "Complete object checklists for Digital Detox, Starter 3D Printing, and AI Productivity Desks.",
      emailPlaceholder: "Your email address...",
      cta: "Unlock Guide",
      successTitle: "Guide ready",
      successBody: "Your curated setup overview is unlocked below.",
      floatingTitle: "2026 Slow Tech Guide",
      floatingSubtitle: "Setups & Budgets",
    },
    favorites: {
      title: "Community Essentials",
      subtitle: "Highest-rated tactile tools and everyday upgrades in the catalog.",
    },
    valueProps: {
      items: [
        {
          title: "Tactile & Intentional",
          body: "Zero plastic landfill: every pick restores focus, hands-on making, or daily ritual.",
        },
        {
          title: "Sorted by True Budget",
          body: "Filter cleanly from $15 to $300 to assemble a cohesive kit without overspending.",
        },
        {
          title: "Direct Amazon Checkout",
          body: "Same Amazon pricing, Prime delivery, and localized storefront routing.",
        },
      ],
    },
    card: {
      newBadge: "New",
      freeBadge: "Deal",
      viewDetails: "Specs →",
      viewOnAmazon: "View on Amazon",
      priceAsOf: "Est. price:",
      priceDisclaimer:
        "Product prices and availability on Amazon change frequently. Always verify the final amount on Amazon before ordering.",
      detailsBtn: "Price info",
      underCap: "Under",
    },
    filters: {
      forWho: "Profile:",
      all: "All",
      category: "World:",
      sortBy: "Sort:",
      sortBest: "Highest Rated",
      sortDiscount: "Biggest Markdown",
      sortLowest: "Lowest Price",
    },
    productPage: {
      backHome: "← Catalog",
      whyPicked: "Why this object earned a spot",
      checkAmazon: "View on Amazon",
      amazonNotice:
        "Amazon Associate Link: If you purchase through this button, UnderPick may earn a small commission at zero extra cost to you.",
      shareTitle: "Share this object",
      copyLink: "Copy link",
      copied: "Link copied",
      bundleTitle: "Pair it with",
      bundleSubtitle:
        "Complementary tools and accessories from the same studio world.",
      inGuides: "Featured in these editorial dossiers",
      relatedTitle: "More from this world",
    },
    guidesPage: {
      title: "Editorial Dossiers & Setups",
      subtitle:
        "Digital detox, beginner 3D printing, AI desk hardware, film photography, retro audio, and EDC repair.",
      readGuide: "Read dossier →",
      productsCount: "objects",
    },
    dealsPage: {
      title: "Amazon Markdowns & Offers",
      subtitle: "Discounted Slow Tech, maker hardware, coffee tools, and workspace essentials.",
      updatedLabel: "Updated",
    },
    footer: {
      tagline:
        "Intentional hardware, Slow Tech, 3D Printing, Film Cameras & AI Desk Tools — curated on Amazon by budget.",
      linksTitle: "By Budget",
      guidesTitle: "Dossiers",
      newsletterTitle: "Object Dispatch",
      disclosure:
        "As an Amazon Associate, UnderPick earns from qualifying purchases. Displayed prices are indicative and subject to change on Amazon.",
      copyright: "UnderPick · Independent Editorial Curation.",
    },
  },
};
