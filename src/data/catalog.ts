import type { Locale, StorefrontCode } from "@/config/affiliates";

export type BudgetTier = 15 | 25 | 50 | 100 | 150 | 300;

export type CategoryId = "tech" | "kitchen" | "kids" | "home" | "pets";

export type RecipientId = "her" | "him" | "kids" | "coworker" | "petlover";

export interface BudgetMeta {
  tier: BudgetTier;
  bgClass: string;
  borderClass: string;
  badgeClass: string;
  textClass: string;
  subtitle: Record<Locale, string>;
}

export const BUDGET_TIERS: BudgetMeta[] = [
  {
    tier: 15,
    bgClass: "bg-rose-500",
    borderClass: "border-rose-600",
    badgeClass: "bg-rose-100 text-rose-700",
    textClass: "text-rose-600",
    subtitle: {
      fr: "Petites attentions & Secret Santa",
      en: "Stocking stuffers & Secret Santa",
    },
  },
  {
    tier: 25,
    bgClass: "bg-blue-600",
    borderClass: "border-blue-700",
    badgeClass: "bg-blue-100 text-blue-700",
    textClass: "text-blue-600",
    subtitle: {
      fr: "Le budget idéal pour un anniversaire",
      en: "The sweet spot for birthdays",
    },
  },
  {
    tier: 50,
    bgClass: "bg-violet-600",
    borderClass: "border-violet-700",
    badgeClass: "bg-violet-100 text-violet-700",
    textClass: "text-violet-600",
    subtitle: {
      fr: "Des cadeaux qui font vraiment effet",
      en: "Impressive everyday upgrades",
    },
  },
  {
    tier: 100,
    bgClass: "bg-amber-500",
    borderClass: "border-amber-600",
    badgeClass: "bg-amber-100 text-amber-800",
    textClass: "text-amber-600",
    subtitle: {
      fr: "Belles pièces & équipements durables",
      en: "Standout gear & memorable treats",
    },
  },
  {
    tier: 150,
    bgClass: "bg-emerald-600",
    borderClass: "border-emerald-700",
    badgeClass: "bg-emerald-100 text-emerald-700",
    textClass: "text-emerald-600",
    subtitle: {
      fr: "Grands cadeaux pour grandes occasions",
      en: "Flagship picks for big milestones",
    },
  },
  {
    tier: 300,
    bgClass: "bg-slate-800",
    borderClass: "border-slate-900",
    badgeClass: "bg-slate-200 text-slate-800",
    textClass: "text-slate-800",
    subtitle: {
      fr: "Équipements passion : 3D, liseuses, slow tech",
      en: "Passion gear: 3D printers, e-readers, slow tech",
    },
  },
];

export interface CategoryMeta {
  id: CategoryId;
  emoji: string;
  label: Record<Locale, string>;
  accentBg: string;
  accentText: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "tech",
    emoji: "💻",
    label: { fr: "Tech & Bureau", en: "Tech & Desk" },
    accentBg: "bg-sky-50",
    accentText: "text-sky-700",
  },
  {
    id: "kitchen",
    emoji: "☕",
    label: { fr: "Cuisine & Café", en: "Kitchen & Coffee" },
    accentBg: "bg-orange-50",
    accentText: "text-orange-700",
  },
  {
    id: "kids",
    emoji: "🧸",
    label: { fr: "Enfants & Jeux", en: "Kids & Games" },
    accentBg: "bg-rose-50",
    accentText: "text-rose-700",
  },
  {
    id: "home",
    emoji: "🕯️",
    label: { fr: "Maison Cosy", en: "Cozy Home" },
    accentBg: "bg-violet-50",
    accentText: "text-violet-700",
  },
  {
    id: "pets",
    emoji: "🐾",
    label: { fr: "Animaux", en: "Pets" },
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-700",
  },
];

export interface RecipientMeta {
  id: RecipientId;
  emoji: string;
  label: Record<Locale, string>;
}

export const RECIPIENTS: RecipientMeta[] = [
  { id: "her", emoji: "👩", label: { fr: "Pour Elle", en: "For Her" } },
  { id: "him", emoji: "👨", label: { fr: "Pour Lui", en: "For Him" } },
  { id: "kids", emoji: "🧒", label: { fr: "Enfants & Ados", en: "Kids & Teens" } },
  { id: "coworker", emoji: "🤝", label: { fr: "Collègue & Hôte", en: "Coworker & Host" } },
  { id: "petlover", emoji: "🐶", label: { fr: "Amis des animaux", en: "Pet Lovers" } },
];

export interface Product {
  slug: string;
  title: Record<Locale, string>;
  tagline: Record<Locale, string>;
  pitch: Record<Locale, string>;
  whyWePicked: Record<Locale, string[]>;
  category: CategoryId;
  recipients: RecipientId[];
  budgetTier: BudgetTier;
  /** Indicative price in EUR / USD / GBP / CAD (display matches active storefront) */
  prices: {
    EUR: number;
    USD: number;
    GBP: number;
    CAD: number;
  };
  listPrices?: {
    EUR: number;
    USD: number;
    GBP: number;
    CAD: number;
  };
  dealPercent?: number;
  isDailyPick?: boolean;
  isFavorite?: boolean;
  isNew?: boolean;
  isDeal?: boolean;
  rating: number;
  reviewsLabel: string;
  badgeEmoji: string;
  /** Optional real image URL (Amazon PA-API / custom asset). Falls back to crisp built-in studio artwork. */
  imageUrl?: string;
  /** Optional per-country ASINs; falls back to tagged Amazon search when omitted. */
  asins?: Partial<Record<StorefrontCode, string>>;
  searchQuery: Record<Locale, string>;
  bundleSlugs?: string[];
}

export const PRODUCTS: Product[] = [
  // ================= UNDER 15 =================
  {
    slug: "magnetic-cable-organizer-clips",
    title: {
      fr: "Clips Magnétiques Range-Câbles Bureau",
      en: "Magnetic Desk Cable Organizer Set",
    },
    tagline: {
      fr: "Fini les câbles qui tombent derrière le bureau",
      en: "Stop charging cords from slipping behind your desk",
    },
    pitch: {
      fr: "Un pack de 6 attaches aimantées discrètes qui tiennent USB-C, Lightning et câbles de souris exactement à portée de main.",
      en: "A sleek 6-pack of magnetic desk anchors that snap USB-C, Lightning, and mouse cables neatly in place.",
    },
    whyWePicked: {
      fr: [
        "Cadeau Secret Santa utile que tout le monde garde vraiment",
        "Adhésif acrylique sans trace sur bois, verre ou métal",
        "Note moyenne supérieure à 4,6/5 sur Amazon",
      ],
      en: [
        "Practical Secret Santa gift people actually use daily",
        "Residue-free adhesive works on wood, glass, or metal",
        "Consistently top-rated desk upgrade under $15",
      ],
    },
    category: "tech",
    recipients: ["him", "her", "coworker"],
    budgetTier: 15,
    prices: { EUR: 9.99, USD: 9.99, GBP: 8.99, CAD: 13.99 },
    listPrices: { EUR: 14.99, USD: 14.99, GBP: 12.99, CAD: 19.99 },
    dealPercent: 33,
    isDeal: true,
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (8,400+)",
    badgeEmoji: "🧲",
    imageUrl: "https://api.openverse.org/v1/images/a515db48-6241-41ac-afd4-8099b584f538/thumb/",
    asins: { FR: "B0DXDVLV4W" },
    searchQuery: {
      fr: "clips magnetiques range cables bureau",
      en: "magnetic cable organizer clips desk",
    },
    bundleSlugs: ["screen-cleaning-mist-brush", "led-monitor-light-bar"],
  },
  {
    slug: "milk-frother-handheld-usb",
    title: {
      fr: "Mousseur à Lait Électrique USB-C",
      en: "USB-C Rechargeable Milk Frother",
    },
    tagline: {
      fr: "Mousse de barista pour cappuccino et matcha en 15 secondes",
      en: "Barista-grade cappuccino & matcha foam in 15 seconds",
    },
    pitch: {
      fr: "Compact, puissant et rechargeable en USB-C (plus besoin de piles), idéal pour latte, chocolat chaud et matcha.",
      en: "Compact, quiet, and USB-C rechargeable with stainless whisk—turns morning coffee or matcha into a café treat.",
    },
    whyWePicked: {
      fr: [
        "Recharge USB-C beaucoup plus pratique que les modèles à piles",
        "Livré avec un support fin pour le plan de travail",
        "Coup de cœur cuisine à moins de 15 €",
      ],
      en: [
        "USB-C charging beats disposable-battery frothers",
        "Includes slim countertop stand for easy storage",
        "Viral kitchen favorite with huge repeat gifting appeal",
      ],
    },
    category: "kitchen",
    recipients: ["her", "coworker", "him"],
    budgetTier: 15,
    prices: { EUR: 12.9, USD: 13.99, GBP: 11.99, CAD: 17.99 },
    listPrices: { EUR: 19.99, USD: 19.99, GBP: 16.99, CAD: 24.99 },
    dealPercent: 35,
    isDeal: true,
    isNew: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (5,100+)",
    badgeEmoji: "🥛",
    imageUrl: "https://api.openverse.org/v1/images/e9ef3a9e-a0b5-4d82-a1ef-cbc8f90db90f/thumb/",
    asins: { FR: "B0F328Y3ZG" },
    searchQuery: {
      fr: "mousseur a lait electrique usb c",
      en: "usb c rechargeable milk frother",
    },
    bundleSlugs: ["double-wall-espresso-glasses", "digital-coffee-scale-timer"],
  },
  {
    slug: "dobble-classic-card-game",
    title: {
      fr: "Jeu d'Ambiance Rapide Format Boîte Métal",
      en: "Fast-Paced Spot-It Family Card Game",
    },
    tagline: {
      fr: "5 minutes pour comprendre, 15 minutes de fous rires",
      en: "Learn in 60 seconds, laugh for 20 minutes",
    },
    pitch: {
      fr: "Le classique d'observation et de rapidité dans sa boîte métallique increvable, parfait pour enfants dès 6 ans et soirées entre amis.",
      en: "Pocket-sized observation card game in a travel tin—loved by 6-year-olds, teens, and adults alike.",
    },
    whyWePicked: {
      fr: [
        "Zéro écran, zéro mise en place compliquée",
        "Format voyage solide qui tient dans une poche",
        "Fonctionne aussi bien en famille qu'à l'apéro",
      ],
      en: [
        "Screen-free fun with zero setup time",
        "Sturdy travel tin survives backpacks and vacations",
        "Plays great with kids or adult party groups",
      ],
    },
    category: "kids",
    recipients: ["kids", "coworker"],
    budgetTier: 15,
    prices: { EUR: 13.5, USD: 12.99, GBP: 11.49, CAD: 16.99 },
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (21,000+)",
    badgeEmoji: "🃏",
    imageUrl: "https://api.openverse.org/v1/images/5371d379-40d8-4e76-95c1-c3a8cadd0322/thumb/",
    asins: { FR: "B08R7VCH9X" },
    searchQuery: {
      fr: "dobble jeu de societe boite metal",
      en: "spot it classic card game tin",
    },
    bundleSlugs: ["lcd-drawing-tablet-kids"],
  },
  {
    slug: "silicone-lick-mat-dog-slow-feeder",
    title: {
      fr: "Tapis de Léchage Anti-Stress Chien & Chat",
      en: "Silicone Slow-Feeder Lick Mat with Suction",
    },
    tagline: {
      fr: "Occupe et apaise pendant le bain ou les visites",
      en: "Calms pets during baths, grooming, or rainy days",
    },
    pitch: {
      fr: "En silicone alimentaire sans BPA avec ventouses puissantes et spatule incluse—parfait avec du yaourt nature ou de la pâtée.",
      en: "BPA-free textured silicone mat with strong suction cups—keeps dogs or cats happily busy with peanut butter or yogurt.",
    },
    whyWePicked: {
      fr: [
        "Passe au lave-vaisselle et au congélateur",
        "Réduit le stress et ralentit les repas trop rapides",
        "Petit prix imbattable pour gâter un propriétaire de chien",
      ],
      en: [
        "Dishwasher and freezer safe for longer enrichment",
        "Reduces anxiety during nail trims and baths",
        "Easy under-$15 gift for any dog or cat parent",
      ],
    },
    category: "pets",
    recipients: ["petlover"],
    budgetTier: 15,
    prices: { EUR: 10.99, USD: 11.99, GBP: 9.99, CAD: 14.99 },
    isNew: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (4,300+)",
    badgeEmoji: "🐕",
    imageUrl: "https://api.openverse.org/v1/images/966002e6-41b2-441a-88d2-a12cb1820781/thumb/",
    asins: { FR: "B0C376JPL4" },
    searchQuery: {
      fr: "tapis de lechage chien ventouse silicone",
      en: "dog lick mat suction cup silicone",
    },
    bundleSlugs: ["interactive-treat-puzzle-dog"],
  },
  {
    slug: "screen-cleaning-mist-brush",
    title: {
      fr: "Kit Nettoyant Écran 2-en-1 + Microfibre",
      en: "All-in-One Screen Mist & Microfiber Cube",
    },
    tagline: {
      fr: "Des écrans impeccables sur smartphone, tablette et laptop",
      en: "Pocket spray + wrap-around microfiber for spotless screens",
    },
    pitch: {
      fr: "Un cube compact avec spray sans alcool intégré et enveloppe microfibre lavable pour effacer les traces de doigts en un geste.",
      en: "Refillable mist bottle wrapped in washable microfiber—wipes smudges off phones, laptops, and car displays in seconds.",
    },
    whyWePicked: {
      fr: [
        "Format poche malin pour sac d'ordinateur",
        "Sans alcool ni trace sur les écrans traités",
        "Excellent petit cadeau de bureau à moins de 12 €",
      ],
      en: [
        "Compact travel block fits any tech pouch",
        "Streak-free formula safe for MacBooks & car screens",
        "Universally appreciated desk stocking stuffer",
      ],
    },
    category: "tech",
    recipients: ["coworker", "him", "her"],
    budgetTier: 15,
    prices: { EUR: 11.9, USD: 11.95, GBP: 9.95, CAD: 15.95 },
    rating: 4.6,
    reviewsLabel: "4.6 ★ (6,200+)",
    badgeEmoji: "✨",
    imageUrl: "https://api.openverse.org/v1/images/9d13907d-185d-46e6-88da-ce53f13fdf2c/thumb/",
    searchQuery: {
      fr: "kit nettoyant ecran spray microfibre 2 en 1",
      en: "all in one screen cleaner spray microfiber cube",
    },
  },
  {
    slug: "wax-sealed-soy-candle-amber-jar",
    title: {
      fr: "Bougie Cire de Soja Naturelle Pot Ambré",
      en: "Amber Jar Natural Soy Aromatherapy Candle",
    },
    tagline: {
      fr: "45 heures de combustion douce aux huiles essentielles",
      en: "45-hour clean burn with cedar & vanilla notes",
    },
    pitch: {
      fr: "Coulée en cire de soja sans paraffine dans un élégant bocal ambré réutilisable, livrée dans sa boîte cadeau minimaliste.",
      en: "Clean-burning soy wax in an apothecary amber jar with gift-ready minimalist packaging.",
    },
    whyWePicked: {
      fr: [
        "Packaging soigné prêt à offrir sans papier cadeau",
        "Parfum subtil non entêtant",
        "Valeur sûre pour remercier un hôte ou une collègue",
      ],
      en: [
        "Arrives gift-boxed for effortless gifting",
        "Balanced scent throw without synthetic headache",
        "Classic host or coworker thank-you under $15",
      ],
    },
    category: "home",
    recipients: ["her", "coworker"],
    budgetTier: 15,
    prices: { EUR: 13.9, USD: 13.99, GBP: 12.5, CAD: 18.99 },
    rating: 4.7,
    reviewsLabel: "4.7 ★ (3,800+)",
    badgeEmoji: "🕯️",
    imageUrl: "https://api.openverse.org/v1/images/aa66ddcb-a00f-4ae2-821f-7efb4fe4d3ee/thumb/",
    asins: { FR: "B0HN4WGVBH" },
    searchQuery: {
      fr: "bougie cire de soja pot ambre cadeau",
      en: "amber jar soy candle gift box",
    },
  },

  // ================= UNDER 25 =================
  {
    slug: "double-wall-espresso-glasses",
    title: {
      fr: "Lot de 4 Verres Espresso Double Paroi",
      en: "Set of 4 Double-Wall Insulated Espresso Glasses",
    },
    tagline: {
      fr: "Effet café en suspension + garde la boisson chaude",
      en: "Floating coffee look that keeps drinks hot longer",
    },
    pitch: {
      fr: "En verre borosilicate soufflé à la main : l'extérieur reste tempéré en main tandis que le café reste chaud plus longtemps.",
      en: "Hand-blown borosilicate glass keeps fingers cool while keeping espresso or cortados piping hot.",
    },
    whyWePicked: {
      fr: [
        "Rendu visuel digne d'un coffee shop",
        "Compatibles lave-vaisselle et légers",
        "Cadeau idéal pour tout amateur de café",
      ],
      en: [
        "Instant café aesthetic on any morning counter",
        "Dishwasher safe and surprisingly lightweight",
        "Pairs seamlessly with any coffee maker or frother",
      ],
    },
    category: "kitchen",
    recipients: ["her", "him", "coworker"],
    budgetTier: 25,
    prices: { EUR: 19.99, USD: 21.99, GBP: 18.99, CAD: 27.99 },
    listPrices: { EUR: 27.99, USD: 29.99, GBP: 24.99, CAD: 34.99 },
    dealPercent: 29,
    isDeal: true,
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (9,700+)",
    badgeEmoji: "☕",
    imageUrl: "https://api.openverse.org/v1/images/0da08fdf-2ef3-4530-a8c3-9f893904311b/thumb/",
    asins: { FR: "B004MALMT2" },
    searchQuery: {
      fr: "verres espresso double paroi borosilicate lot de 4",
      en: "double wall insulated espresso glasses set of 4",
    },
    bundleSlugs: ["milk-frother-handheld-usb", "digital-coffee-scale-timer"],
  },
  {
    slug: "led-sunset-ambient-lamp",
    title: {
      fr: "Lampe Projecteur Couchant / Ambiance USB",
      en: "Rotatable Sunset & Warm Ambient LED Lamp",
    },
    tagline: {
      fr: "Transforme un coin lecture ou un bureau en studio chaleureux",
      en: "Turns any bedroom or desk corner into warm golden hour",
    },
    pitch: {
      fr: "Tête pivotante à 180°, variateur d'intensité et modes de couleurs chaudes pour adoucir l'ambiance du soir sans lumière agressive.",
      en: "180-degree rotating optical lens with dimmable warm glow—instant cozy atmosphere for bedrooms, video calls, and reading nooks.",
    },
    whyWePicked: {
      fr: [
        "Très populaire chez les ados, créateurs et amateurs de déco",
        "Alimentation USB simple avec télécommande incluse",
        "Excellent rapport effet waouh / prix sous 25 €",
      ],
      en: [
        "Massive visual impact for teens, creators, and cozy setups",
        "USB powered with stepless dimmer & remote",
        "High perceived value under $25",
      ],
    },
    category: "home",
    recipients: ["her", "kids", "him"],
    budgetTier: 25,
    prices: { EUR: 18.99, USD: 19.99, GBP: 16.99, CAD: 25.99 },
    listPrices: { EUR: 26.99, USD: 28.99, GBP: 23.99, CAD: 35.99 },
    dealPercent: 30,
    isDeal: true,
    isNew: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (5,400+)",
    badgeEmoji: "🌅",
    imageUrl: "https://api.openverse.org/v1/images/31fa1e10-0bbc-43ea-97f8-f19f598fcb49/thumb/",
    asins: { FR: "B09P8HS8CK" },
    searchQuery: {
      fr: "lampe projecteur coucher de soleil ambiance led",
      en: "sunset projection lamp led dimmable",
    },
  },
  {
    slug: "lcd-drawing-tablet-kids",
    title: {
      fr: "Tablette Ardoise Magique LCD Couleur 12\"",
      en: "12-Inch Color LCD Doodle Drawing Tablet",
    },
    tagline: {
      fr: "Zéro papier gaspillé, zéro lumière bleue, parfaite en voyage",
      en: "Zero paper mess, eye-safe screen for road trips & flights",
    },
    pitch: {
      fr: "Ultra fine et légère avec bouton d'effacement instantané et verrouillage anti-effacement pour garder les chefs-d'œuvre intacts.",
      en: "Featherweight screen with pressure-sensitive rainbow lines, one-click erase, and lock switch for car rides and restaurants.",
    },
    whyWePicked: {
      fr: [
        "Sauve les trajets en train, voiture et restaurant",
        "Sans batterie à recharger tous les jours (pile bouton longue durée)",
        "Cadeau d'anniversaire n°1 entre 3 et 9 ans",
      ],
      en: [
        "Lifesaver for restaurants, flights, and long car rides",
        "No Wi-Fi or harsh backlight—true screen-free creative play",
        "Reliable crowd-pleaser for ages 3–9",
      ],
    },
    category: "kids",
    recipients: ["kids"],
    budgetTier: 25,
    prices: { EUR: 16.99, USD: 17.99, GBP: 15.99, CAD: 22.99 },
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (14,200+)",
    badgeEmoji: "🎨",
    imageUrl: "https://api.openverse.org/v1/images/9d0f7057-d94b-4386-b08a-05cf0cd4d762/thumb/",
    asins: { FR: "B09MM1WRBC" },
    searchQuery: {
      fr: "tablette ecriture lcd couleur enfant 12 pouces",
      en: "12 inch lcd writing drawing tablet kids",
    },
    bundleSlugs: ["dobble-classic-card-game"],
  },
  {
    slug: "foldable-aluminum-laptop-stand",
    title: {
      fr: "Support PC Portable Aluminium Pliable",
      en: "Foldable Aluminum Ergonomic Laptop Stand",
    },
    tagline: {
      fr: "Soulage la nuque au bureau comme en télétravail",
      en: "Raises your screen to eye level anywhere you work",
    },
    pitch: {
      fr: "Aluminium anodisé solide, 6 hauteurs réglables, patins silicone antidérapants et pochette de transport incluse.",
      en: "Solid CNC aluminum with 6 height angles, silicone grip pads, and a slim travel sleeve—supports MacBooks & 16-inch laptops.",
    },
    whyWePicked: {
      fr: [
        "Améliore immédiatement la posture devant l'écran",
        "Se glisse à plat dans n'importe quel sac à dos",
        "Meilleure vente télétravail à moins de 25 €",
      ],
      en: [
        "Immediate neck & posture relief for remote workers",
        "Folds flat into the included felt pouch",
        "Bestselling WFH upgrade under $25",
      ],
    },
    category: "tech",
    recipients: ["him", "her", "coworker"],
    budgetTier: 25,
    prices: { EUR: 21.99, USD: 22.99, GBP: 19.99, CAD: 29.99 },
    listPrices: { EUR: 29.99, USD: 32.99, GBP: 26.99, CAD: 39.99 },
    dealPercent: 27,
    isDeal: true,
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (18,900+)",
    badgeEmoji: "💻",
    imageUrl: "https://api.openverse.org/v1/images/40c5cb30-7108-42c8-8e52-26ff08e5ad6b/thumb/",
    asins: { FR: "B0D69T4MGW" },
    searchQuery: {
      fr: "support pc portable aluminium pliable ergonomique",
      en: "foldable aluminum laptop stand portable",
    },
    bundleSlugs: ["magnetic-cable-organizer-clips", "wool-felt-desk-mat"],
  },
  {
    slug: "interactive-treat-puzzle-dog",
    title: {
      fr: "Jeu d'Intelligence & Distributeur Friandises Chien",
      en: "Interactive Treat Puzzle Toy for Dogs",
    },
    tagline: {
      fr: "15 minutes de jeu mental équivalent à une balade",
      en: "Mental stimulation that beats boredom in 15 minutes",
    },
    pitch: {
      fr: "Plateaux coulissants et cachettes à soulever pour stimuler l'odorat et ralentir les chiens gloutons.",
      en: "Multi-stage sliding compartments that challenge your dog's nose and keep high-energy pups happily occupied.",
    },
    whyWePicked: {
      fr: [
        "Solide et sans petites pièces détachables",
        "Recommandé par les éducateurs canins contre l'ennui",
        "Succès garanti auprès des jeunes chiens",
      ],
      en: [
        "Durable food-safe plastic with no loose choking parts",
        "Great indoor enrichment when weather keeps you inside",
        "Huge hit for puppies and smart breeds",
      ],
    },
    category: "pets",
    recipients: ["petlover"],
    budgetTier: 25,
    prices: { EUR: 19.49, USD: 19.99, GBP: 17.99, CAD: 26.99 },
    isFavorite: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (31,000+)",
    badgeEmoji: "🧩",
    imageUrl: "https://api.openverse.org/v1/images/8984907b-4267-46dd-8ce2-012f044d2837/thumb/",
    asins: { FR: "B087DNTV2V" },
    searchQuery: {
      fr: "jeu intelligence chien distributeur friandises",
      en: "nina ottosson interactive dog treat puzzle",
    },
    bundleSlugs: ["silicone-lick-mat-dog-slow-feeder"],
  },
  {
    slug: "wool-felt-desk-mat",
    title: {
      fr: "Tapis de Bureau Feutrine Laine XXL",
      en: "Large Wool Felt Desk Pad Mat (90 × 40 cm)",
    },
    tagline: {
      fr: "Donne instantanément un look studio épuré à votre bureau",
      en: "Warm minimalist anchor for your keyboard, mouse & notebook",
    },
    pitch: {
      fr: "Surface douce antidérapante qui protège le bois du bureau, amortit le bruit du clavier et réchauffe les poignets.",
      en: "Soft textured felt protects wood tabletops, dampens keyboard acoustics, and keeps wrists cozy during winter workdays.",
    },
    whyWePicked: {
      fr: [
        "Change l'esthétique d'un setup en 10 secondes",
        "Ne gondole pas grâce aux bords cousus/denses",
        "Parfait avec un clavier mécanique ou un laptop",
      ],
      en: [
        "Instantly elevates a cluttered desk into a clean setup",
        "Lays flat and softens mechanical keyboard sound",
        "Pairs cleanly with laptop stands and monitor bars",
      ],
    },
    category: "tech",
    recipients: ["him", "her", "coworker"],
    budgetTier: 25,
    prices: { EUR: 22.9, USD: 23.99, GBP: 19.99, CAD: 31.99 },
    isNew: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (4,900+)",
    badgeEmoji: "🖥️",
    imageUrl: "https://api.openverse.org/v1/images/d390c832-728e-4c8b-afe7-24ad9797829b/thumb/",
    asins: { FR: "B09V2PL6G5" },
    searchQuery: {
      fr: "tapis de bureau feutrine laine xxl",
      en: "large wool felt desk pad mat",
    },
    bundleSlugs: ["foldable-aluminum-laptop-stand", "magnetic-cable-organizer-clips"],
  },

  // ================= UNDER 50 =================
  {
    slug: "led-monitor-light-bar",
    title: {
      fr: "Barre Lumineuse Écran LED Sans Reflet",
      en: "Asymmetric LED Monitor Light Bar with Wireless Dial",
    },
    tagline: {
      fr: "Éclaire le bureau sans jamais éblouir l'écran",
      en: "Illuminates your workspace with zero screen glare",
    },
    pitch: {
      fr: "Se clipse sur le haut de l'écran, libère la place d'une lampe classique et permet de régler chaleur et intensité facilement.",
      en: "Clamps effortlessly onto any monitor, frees up desk space, and offers stepless color temperature from crisp focus to warm evening light.",
    },
    whyWePicked: {
      fr: [
        "La mise à niveau télétravail préférée des développeurs et designers",
        "Optique asymétrique : zéro reflet sur dalle brillante ou mate",
        "Alimentation directe sur port USB de l'écran ou du PC",
      ],
      en: [
        "Top WFH productivity upgrade for engineers and creators",
        "Asymmetric optics eliminate monitor reflection",
        "USB-powered with zero desk footprint",
      ],
    },
    category: "tech",
    recipients: ["him", "her", "coworker"],
    budgetTier: 50,
    prices: { EUR: 39.99, USD: 42.99, GBP: 36.99, CAD: 54.99 },
    listPrices: { EUR: 54.99, USD: 59.99, GBP: 49.99, CAD: 69.99 },
    dealPercent: 27,
    isDailyPick: true,
    isDeal: true,
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (7,600+)",
    badgeEmoji: "💡",
    imageUrl: "https://api.openverse.org/v1/images/0aaeb9b2-ef19-49dd-8fc2-17ac73e37538/thumb/",
    asins: { FR: "B0D99ZNDMK" },
    searchQuery: {
      fr: "barre lumineuse ecran led sans reflet",
      en: "led monitor light bar asymmetric glare free",
    },
    bundleSlugs: ["wool-felt-desk-mat", "magnetic-cable-organizer-clips"],
  },
  {
    slug: "digital-coffee-scale-timer",
    title: {
      fr: "Balance Café Précision 0,1g avec Minuteur",
      en: "0.1g Precision Digital Coffee Scale with Timer",
    },
    tagline: {
      fr: "Réussissez vos extractions espresso et V60 à chaque tasse",
      en: "Dial in consistent espresso shots and pour-overs every morning",
    },
    pitch: {
      fr: "Affichage LED invisible au repos, tapis silicone étanche, charge USB-C et chronomètre intégré au dixième de gramme.",
      en: "Sleek matte-black hidden LED display, waterproof silicone pad, USB-C rechargeable battery, and built-in brew timer.",
    },
    whyWePicked: {
      fr: [
        "Précision 0,1 g indispensable pour le café de spécialité",
        "Look minimaliste qui s'intègre devant n'importe quelle machine",
        "Cadeau bluffant sous 50 € pour un passionné de café",
      ],
      en: [
        "0.1g accuracy elevates any espresso or pour-over setup",
        "Minimalist hidden LED looks twice its price",
        "One of the highest-rated gifts for coffee lovers under $50",
      ],
    },
    category: "kitchen",
    recipients: ["him", "her"],
    budgetTier: 50,
    prices: { EUR: 32.99, USD: 34.99, GBP: 29.99, CAD: 44.99 },
    listPrices: { EUR: 44.99, USD: 46.99, GBP: 39.99, CAD: 59.99 },
    dealPercent: 27,
    isDeal: true,
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (6,100+)",
    badgeEmoji: "⚖️",
    imageUrl: "https://api.openverse.org/v1/images/6b019b32-e1e5-40d0-9fe9-e6c22ca964a4/thumb/",
    asins: { FR: "B0BNL5JCVR" },
    searchQuery: {
      fr: "balance cafe precision 0.1g minuteur usb c",
      en: "digital coffee scale 0.1g timer usb c",
    },
    bundleSlugs: ["double-wall-espresso-glasses", "milk-frother-handheld-usb"],
  },
  {
    slug: "lego-creator-3in1-space-astronaut",
    title: {
      fr: "Coffret Construction Espace 3-en-1 (647 pièces)",
      en: "3-in-1 Space Astronaut Building Set (647 Pieces)",
    },
    tagline: {
      fr: "3 modèles à construire : astronaute, chien spatial ou jet",
      en: "Rebuilds into an astronaut, space dog, or sleek viper jet",
    },
    pitch: {
      fr: "Un set articulé avec visière dorée et réacteur dorsal qui se reconstruit de trois façons différentes pour tripler la durée de jeu.",
      en: "Poseable astronaut with golden visor and jetpack that rebuilds into two extra models—hours of screen-free creativity for ages 9+.",
    },
    whyWePicked: {
      fr: [
        "3 constructions distinctes dans une seule boîte",
        "Superbe objet déco sur une étagère une fois monté",
        "Très forte note parents & collectionneurs",
      ],
      en: [
        "Triple replay value with 3 official builds in one box",
        "Display-worthy shelf piece when finished",
        "Loved by both kids 9+ and adult builders",
      ],
    },
    category: "kids",
    recipients: ["kids", "him"],
    budgetTier: 50,
    prices: { EUR: 44.99, USD: 47.99, GBP: 39.99, CAD: 59.99 },
    listPrices: { EUR: 49.99, USD: 54.99, GBP: 44.99, CAD: 69.99 },
    dealPercent: 13,
    isFavorite: true,
    rating: 4.9,
    reviewsLabel: "4.9 ★ (5,800+)",
    badgeEmoji: "🚀",
    imageUrl: "https://api.openverse.org/v1/images/1463548f-09ae-4648-b68f-70ce06969c65/thumb/",
    asins: { FR: "B0CFW2SH2H" },
    searchQuery: {
      fr: "lego creator 3 en 1 astronaute espace 31152",
      en: "lego creator 3 in 1 space astronaut 31152",
    },
  },
  {
    slug: "sherpa-weighted-throw-blanket",
    title: {
      fr: "Plaid Sherpa Réversible Ultra Doux 150×200 cm",
      en: "Ultra-Plush Reversible Sherpa Fleece Throw Blanket",
    },
    tagline: {
      fr: "Le confort absolu pour les soirées film d'hiver",
      en: "Instant couch comfort for movie nights & cold mornings",
    },
    pitch: {
      fr: "Flanelle velours d'un côté, laine sherpa moelleuse de l'autre—lavable en machine sans boulocher.",
      en: "Velvety micro-fleece on one side, cloud-soft sherpa on the other—machine washable and anti-pilling.",
    },
    whyWePicked: {
      fr: [
        "Cadeau cocooning sans prise de risque sur la taille",
        "Reste doux même après de nombreux lavages",
        "Très populaire pour Noël et les crémaillères",
      ],
      en: [
        "Zero sizing guesswork—every household loves an extra throw",
        "Stays fluffy without shedding after washing",
        "Holiday & housewarming bestseller under $50",
      ],
    },
    category: "home",
    recipients: ["her", "him", "coworker"],
    budgetTier: 50,
    prices: { EUR: 34.9, USD: 36.99, GBP: 29.99, CAD: 46.99 },
    isNew: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (12,400+)",
    badgeEmoji: "🛋️",
    imageUrl: "https://api.openverse.org/v1/images/60cbcaf0-7fa8-4ffd-8417-ae3cc7d79c22/thumb/",
    asins: { FR: "B0FK58HJQH" },
    searchQuery: {
      fr: "plaid sherpa reversible grand format canape",
      en: "reversible sherpa fleece throw blanket large",
    },
    bundleSlugs: ["wax-sealed-soy-candle-amber-jar"],
  },
  {
    slug: "automatic-cat-laser-motion-toy",
    title: {
      fr: "Jouet Chat Interactif Détecteur de Mouvement",
      en: "Rechargeable Motion-Activated Cat Laser & Feather Toy",
    },
    tagline: {
      fr: "Se déclenche tout seul quand votre chat passe devant",
      en: "Auto-activates when your cat walks by while you work",
    },
    pitch: {
      fr: "Trajectoires aléatoires silencieuses, arrêt automatique après 15 minutes pour préserver l'intérêt et batterie USB rechargeable.",
      en: "Whisper-quiet randomized motion patterns with smart auto-shutoff and USB-C charging so indoor cats stay active.",
    },
    whyWePicked: {
      fr: [
        "Sauve vos visioconférences quand votre chat réclame à jouer",
        "S'éteint seul pour ne pas épuiser l'animal",
        "Batterie rechargeable : zéro pile à racheter",
      ],
      en: [
        "Keeps indoor cats entertained during Zoom calls",
        "Smart 15-minute cycle prevents overstimulation",
        "USB rechargeable convenience",
      ],
    },
    category: "pets",
    recipients: ["petlover"],
    budgetTier: 50,
    prices: { EUR: 29.99, USD: 31.99, GBP: 26.99, CAD: 39.99 },
    listPrices: { EUR: 39.99, USD: 42.99, GBP: 34.99, CAD: 49.99 },
    dealPercent: 25,
    isDeal: true,
    rating: 4.5,
    reviewsLabel: "4.5 ★ (3,900+)",
    badgeEmoji: "🐈",
    imageUrl: "https://api.openverse.org/v1/images/765b8def-d611-4394-9a52-945cdd080f9a/thumb/",
    searchQuery: {
      fr: "jouet interactif chat rechargeable automatique",
      en: "rechargeable motion activated cat toy interactive",
    },
  },
  {
    slug: "magnetic-tiles-60-piece-starter",
    title: {
      fr: "Tuiles Magnétiques de Construction (60 pièces)",
      en: "Translucent Magnetic Building Tiles (60-Piece Set)",
    },
    tagline: {
      fr: "Le jouet STEM que les enfants utilisent de 3 à 9 ans",
      en: "The open-ended STEM toy kids keep playing with for years",
    },
    pitch: {
      fr: "Pièces translucides colorées aux aimants rivetés sécurisés pour bâtir châteaux, fusées et pistes à billes devant la fenêtre.",
      en: "Rivet-secured translucent magnetic tiles that catch sunlight—builds castles, garages, and geometric towers for years.",
    },
    whyWePicked: {
      fr: [
        "Plastique ABS renforcé et aimants scellés par ultrasons",
        "Encourage la géométrie et l'imagination sans écran",
        "Compatible avec les grandes marques de tuiles magnétiques",
      ],
      en: [
        "Ultrasonically sealed ABS tiles for safety",
        "Sparks spatial thinking and creative play",
        "Expands easily with other standard tile sets",
      ],
    },
    category: "kids",
    recipients: ["kids"],
    budgetTier: 50,
    prices: { EUR: 36.99, USD: 39.99, GBP: 33.99, CAD: 49.99 },
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (16,500+)",
    badgeEmoji: "🔷",
    imageUrl: "https://api.openverse.org/v1/images/57112c3d-0bb2-437c-9f4f-5a6981d4f431/thumb/",
    asins: { FR: "B0F2N9752K" },
    searchQuery: {
      fr: "tuiles magnetiques construction enfant 60 pieces",
      en: "magnetic building tiles 60 pieces kids stem",
    },
  },

  // ================= UNDER 100 =================
  {
    slug: "gan-65w-3port-fast-charger-kit",
    title: {
      fr: "Chargeur GaN 65W 3 Ports + Câble Tressé 100W",
      en: "65W GaN 3-Port Compact Charger + 100W Cable",
    },
    tagline: {
      fr: "Un seul mini bloc pour charger MacBook, iPhone et écouteurs",
      en: "One pocket charger powers your laptop, phone & earbuds",
    },
    pitch: {
      fr: "Technologie GaN haute efficacité qui chauffe peu et remplace trois chargeurs encombrants dans votre sac de voyage.",
      en: "Cool-running GaN tech replaces three bulky bricks with one pocket-sized 3-port powerhouse.",
    },
    whyWePicked: {
      fr: [
        "Indispensable pour voyageurs et télétravailleurs",
        "Délivre 65W réels en USB-C Power Delivery",
        "Cadeau tech ultra pratique que personne n'oublie dans un tiroir",
      ],
      en: [
        "Travel essential for laptops, tablets, and phones",
        "True 65W USB-C Power Delivery output",
        "Practical tech gift that gets daily use",
      ],
    },
    category: "tech",
    recipients: ["him", "her", "coworker"],
    budgetTier: 50,
    prices: { EUR: 35.99, USD: 37.99, GBP: 32.99, CAD: 49.99 },
    listPrices: { EUR: 49.99, USD: 54.99, GBP: 44.99, CAD: 64.99 },
    dealPercent: 28,
    isDeal: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (11,300+)",
    badgeEmoji: "⚡",
    imageUrl: "https://api.openverse.org/v1/images/5c1aa326-c277-4958-8f08-1891f548f4fd/thumb/",
    asins: { FR: "B091BRJSRN" },
    searchQuery: {
      fr: "chargeur gan 65w 3 ports usb c",
      en: "65w gan 3 port usb c charger",
    },
  },
  {
    slug: "smart-temperature-control-mug",
    title: {
      fr: "Mug Chauffant Intelligent avec Base Sans Fil",
      en: "Smart Temperature-Controlled Mug with Coaster",
    },
    tagline: {
      fr: "Votre café reste à la température idéale jusqu'à la dernière gorgée",
      en: "Keeps coffee at your exact preferred temperature for hours",
    },
    pitch: {
      fr: "En acier inoxydable mat avec base chauffante discrète qui maintient votre thé ou café à 55°C–65°C pendant toute la matinée.",
      en: "Matte ceramic-coated stainless mug + wireless coaster keeps coffee or tea at your ideal drinking temperature all morning.",
    },
    whyWePicked: {
      fr: [
        "Met fin au café froid oublié entre deux réunions",
        "Design premium sur un bureau",
        "Cadeau haut de gamme très apprécié sous 100 €",
      ],
      en: [
        "Solves the cold-coffee-during-meetings problem forever",
        "Looks sleek on any modern desk",
        "Memorable luxury-feel gift under $100",
      ],
    },
    category: "kitchen",
    recipients: ["her", "him", "coworker"],
    budgetTier: 100,
    prices: { EUR: 79.99, USD: 84.99, GBP: 74.99, CAD: 109.99 },
    listPrices: { EUR: 99.99, USD: 109.99, GBP: 89.99, CAD: 129.99 },
    dealPercent: 20,
    isDeal: true,
    isFavorite: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (4,200+)",
    badgeEmoji: "♨️",
    imageUrl: "https://api.openverse.org/v1/images/982b40d2-906a-4cfa-8591-6a5e5bd303d5/thumb/",
    searchQuery: {
      fr: "mug chauffant intelligent tasse cafe bureau",
      en: "smart temperature control coffee mug warmer",
    },
  },
  {
    slug: "portable-photo-printer-pocket",
    title: {
      fr: "Mini Imprimante Photo Poche Bluetooth",
      en: "Pocket Bluetooth Instant Photo Printer",
    },
    tagline: {
      fr: "Imprimez vos souvenirs smartphone en autocollants sans encre",
      en: "Print peel-and-stick smartphone memories anywhere, ink-free",
    },
    pitch: {
      fr: "Utilise la technologie thermique ZINK sans cartouche d'encre pour imprimer des photos résistantes en 45 secondes depuis iOS ou Android.",
      en: "Zero-ink ZINK thermal printing turns phone snapshots into smudge-proof 2×3\" sticker prints in seconds.",
    },
    whyWePicked: {
      fr: [
        "Carton plein auprès des ados, couples et voyageurs",
        "Pas d'encre à gérer, papier autocollant simple",
        "Très photogénique à offrir avec un paquet de papier photo",
      ],
      en: [
        "Huge favorite for teens, couples, and scrapbookers",
        "No messy ink cartridges required",
        "Easy bundle opportunity with extra ZINK photo paper",
      ],
    },
    category: "tech",
    recipients: ["her", "kids"],
    budgetTier: 100,
    prices: { EUR: 89.99, USD: 89.99, GBP: 79.99, CAD: 119.99 },
    isNew: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (7,900+)",
    badgeEmoji: "📸",
    imageUrl: "https://api.openverse.org/v1/images/132b5369-8c0f-4333-9f1b-8e3b5f5844df/thumb/",
    searchQuery: {
      fr: "mini imprimante photo poche bluetooth zink",
      en: "pocket bluetooth photo printer zink",
    },
  },
  {
    slug: "essential-oil-stone-diffuser",
    title: {
      fr: "Diffuseur Huiles Essentielles Céramique Mate",
      en: "Handcrafted Matte Ceramic Ultrasonic Diffuser",
    },
    tagline: {
      fr: "Objet déco apaisant avec brume ultra-fine et minuterie",
      en: "Sculptural home accent with whisper-quiet mist & timer",
    },
    pitch: {
      fr: "Coque en céramique artisanale, lumière d'ambiance optionnelle et arrêt automatique quand le réservoir est vide.",
      en: "Matte stoneware cover with subtle warm glow, continuous or intermittent misting, and automatic shutoff.",
    },
    whyWePicked: {
      fr: [
        "Ressemble à une pièce de créateur, pas à un gadget en plastique",
        "Silencieux pour chambre ou salon",
        "Cadeau bien-être élégant sous 100 €",
      ],
      en: [
        "Looks like artisanal ceramic decor rather than plastic tech",
        "Whisper-quiet for bedrooms and yoga corners",
        "Elevated wellness gift under $100",
      ],
    },
    category: "home",
    recipients: ["her", "coworker"],
    budgetTier: 100,
    prices: { EUR: 64.9, USD: 69.99, GBP: 59.99, CAD: 89.99 },
    rating: 4.7,
    reviewsLabel: "4.7 ★ (3,100+)",
    badgeEmoji: "🌿",
    imageUrl: "https://api.openverse.org/v1/images/02f2c4c5-a936-4673-8dd2-c0497f60a34b/thumb/",
    searchQuery: {
      fr: "diffuseur huiles essentielles ceramique mate",
      en: "matte ceramic ultrasonic essential oil diffuser",
    },
  },
  {
    slug: "pet-camera-treat-tosser-wifi",
    title: {
      fr: "Caméra Wi-Fi Animaux Full HD Audio Bidirectionnel",
      en: "Full HD Wi-Fi Pet Camera with Night Vision & Audio",
    },
    tagline: {
      fr: "Vérifiez que votre compagnon va bien et parlez-lui à distance",
      en: "Check in on your dog or cat and talk to them from anywhere",
    },
    pitch: {
      fr: "Grand angle 360°, vision nocturne nette, détection d'aboiement et audio clair sur smartphone sans abonnement obligatoire.",
      en: "360-degree pan-tilt view, crisp night vision, motion/bark alerts, and two-way audio with local microSD support.",
    },
    whyWePicked: {
      fr: [
        "Rassure immédiatement les propriétaires qui partent au bureau",
        "Fonctionne avec carte microSD sans abonnement mensuel forcé",
        "Cadeau mémorable pour amoureux des animaux",
      ],
      en: [
        "Peace of mind for pet parents returning to the office",
        "Works with microSD storage—no mandatory monthly fee",
        "Standout practical gift under $100",
      ],
    },
    category: "pets",
    recipients: ["petlover", "her", "him"],
    budgetTier: 100,
    prices: { EUR: 59.99, USD: 64.99, GBP: 54.99, CAD: 79.99 },
    listPrices: { EUR: 79.99, USD: 84.99, GBP: 69.99, CAD: 99.99 },
    dealPercent: 25,
    isDeal: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (19,400+)",
    badgeEmoji: "📷",
    imageUrl: "https://api.openverse.org/v1/images/d43ff38d-657e-4db4-afac-11fa87ff3aa4/thumb/",
    searchQuery: {
      fr: "camera surveillance animaux wifi 360 interieur",
      en: "360 wifi pet camera indoor two way audio",
    },
  },

  // ================= UNDER 150 =================
  {
    slug: "mechanical-keyboard-wireless-75",
    title: {
      fr: "Clavier Mécanique Compact 75% Sans Fil Hot-Swap",
      en: "75% Wireless Gasket-Mount Mechanical Keyboard",
    },
    tagline: {
      fr: "Frappe feutrée de studio, Bluetooth + 2,4 GHz, Mac & Windows",
      en: "Creamy acoustic typing with tri-mode wireless for Mac & PC",
    },
    pitch: {
      fr: "Format compact 75% avec molette de volume métal, mousses acoustiques et switchs lubrifiés remplaçables à chaud.",
      en: "Compact 75% layout with aluminum volume knob, layered sound-dampening foam, and hot-swappable pre-lubed switches.",
    },
    whyWePicked: {
      fr: [
        "Qualité de frappe digne des claviers custom à 250 €",
        "Compatible nativement macOS et Windows",
        "Le cadeau ultime pour développeur, rédacteur ou gamer",
      ],
      en: [
        "Custom-keyboard acoustics at half the boutique price",
        "Seamless Mac/Windows layout switch",
        "Dream gift for developers, writers, and gamers",
      ],
    },
    category: "tech",
    recipients: ["him", "her"],
    budgetTier: 150,
    prices: { EUR: 109.99, USD: 114.99, GBP: 99.99, CAD: 149.99 },
    listPrices: { EUR: 139.99, USD: 149.99, GBP: 124.99, CAD: 179.99 },
    dealPercent: 21,
    isDeal: true,
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (3,400+)",
    badgeEmoji: "⌨️",
    imageUrl: "https://api.openverse.org/v1/images/544eccf4-565a-4937-9a6c-dd3bb48ef027/thumb/",
    searchQuery: {
      fr: "clavier mecanique 75 sans fil gasket hot swap",
      en: "75 percent wireless gasket mechanical keyboard",
    },
    bundleSlugs: ["wool-felt-desk-mat", "led-monitor-light-bar"],
  },
  {
    slug: "compact-digital-air-fryer-5l",
    title: {
      fr: "Friteuse Sans Huile Compacte 5,5L avec Fenêtre",
      en: "5.5L Compact Air Fryer with Viewing Window",
    },
    tagline: {
      fr: "Croustillant express en 15 min avec fenêtre de contrôle",
      en: "Crispy weeknight meals in half the time with clear window",
    },
    pitch: {
      fr: "Panier antiadhésif sans PFOA compatible lave-vaisselle, 8 programmes prédéfinis et fenêtre éclairée pour surveiller la cuisson.",
      en: "Dishwasher-safe PFOA-free basket, 8 one-touch presets, and an illuminated window so you never over-crisp dinner.",
    },
    whyWePicked: {
      fr: [
        "La fenêtre évite d'ouvrir le tiroir toutes les 3 minutes",
        "Format familial parfait sans encombrer le plan de travail",
        "Meilleur cadeau maison pratique pour couple ou étudiant",
      ],
      en: [
        "Viewing window eliminates guesswork mid-cook",
        "Generous 5.5L basket with compact countertop footprint",
        "Most-gifted kitchen upgrade for couples and grads",
      ],
    },
    category: "kitchen",
    recipients: ["her", "him", "coworker"],
    budgetTier: 150,
    prices: { EUR: 119.99, USD: 119.99, GBP: 104.99, CAD: 149.99 },
    listPrices: { EUR: 149.99, USD: 149.99, GBP: 129.99, CAD: 189.99 },
    dealPercent: 20,
    isDeal: true,
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (22,100+)",
    badgeEmoji: "🍟",
    imageUrl: "https://api.openverse.org/v1/images/8fe657f4-ea3d-4bfc-b819-3605b5720eb9/thumb/",
    searchQuery: {
      fr: "air fryer friteuse sans huile 5l fenetre",
      en: "5.5 qt air fryer viewing window",
    },
  },
  {
    slug: "wooden-balance-board-kids-family",
    title: {
      fr: "Planche d'Équilibre Courbée Bois Hêtre + Feutrine",
      en: "Curved Beechwood Balance Board with Felt Base",
    },
    tagline: {
      fr: "Pont, toboggan, bascule ou planche de fitness jusqu'à 200 kg",
      en: "Open-ended rocker, bridge & balance trainer up to 440 lbs",
    },
    pitch: {
      fr: "Fabriquée en hêtre laminé avec feutrine antidérapante silencieuse dessous pour protéger le parquet et encourager le mouvement.",
      en: "Curved natural beechwood with acoustic floor-protecting felt underside—used for creative play by kids and mobility by adults.",
    },
    whyWePicked: {
      fr: [
        "Inspirée Montessori : sert autant aux enfants qu'aux parents",
        "Feutrine intégrée qui préserve le parquet et réduit le bruit",
        "Objet intemporel qui ne prend pas la poussière",
      ],
      en: [
        "Montessori classic loved by toddlers, tweens, and parents",
        "Protective felt bottom saves hardwood floors",
        "Heirloom-grade wood build for big birthdays",
      ],
    },
    category: "kids",
    recipients: ["kids"],
    budgetTier: 150,
    prices: { EUR: 104.9, USD: 109.99, GBP: 94.99, CAD: 139.99 },
    rating: 4.9,
    reviewsLabel: "4.9 ★ (2,700+)",
    badgeEmoji: "🪵",
    imageUrl: "https://api.openverse.org/v1/images/6ec6b535-f266-4d7d-8151-c21f9787fd1d/thumb/",
    searchQuery: {
      fr: "planche equilibre bois enfant feutrine montessori",
      en: "wooden balance board felt bottom kids",
    },
  },
  {
    slug: "automatic-wifi-pet-feeder-4l",
    title: {
      fr: "Distributeur Croquettes Automatique Wi-Fi 4L Inox",
      en: "4L Wi-Fi Smart Pet Feeder with Stainless Bowl",
    },
    tagline: {
      fr: "Programmez des portions exactes depuis votre téléphone",
      en: "Schedule exact meal portions from your phone anywhere",
    },
    pitch: {
      fr: "Réservoir hermétique anti-humidité, double alimentation secteur + piles de secours et bol inox hygiénique.",
      en: "Airtight desiccant hopper, backup battery power, app meal schedules, and hygienic stainless steel bowl.",
    },
    whyWePicked: {
      fr: [
        "Fini les réveils à 5h30 du matin pour les croquettes",
        "Secours sur piles en cas de coupure de courant",
        "Grand cadeau utile pour tout foyer avec chat ou petit chien",
      ],
      en: [
        "Stops 5 AM wake-up meows for breakfast",
        "Battery backup keeps meals running during outages",
        "Life-changing gift for cat or small-dog owners",
      ],
    },
    category: "pets",
    recipients: ["petlover"],
    budgetTier: 150,
    prices: { EUR: 109.99, USD: 114.99, GBP: 99.99, CAD: 144.99 },
    rating: 4.7,
    reviewsLabel: "4.7 ★ (8,800+)",
    badgeEmoji: "🥣",
    imageUrl: "https://api.openverse.org/v1/images/29b10f40-f304-4f0a-a5cd-de17e36577aa/thumb/",
    searchQuery: {
      fr: "distributeur croquettes automatique wifi chat inox",
      en: "wifi automatic cat feeder stainless steel bowl",
    },
  },
  // ================= EXTRA HIGH-CONVERSION BESTSELLERS =================
  {
    slug: "silicone-air-fryer-liners-set",
    title: {
      fr: "Lot de 2 Moules Silicone Réutilisables Air Fryer",
      en: "Reusable Silicone Air Fryer Basket Liners (2-Pack)",
    },
    tagline: {
      fr: "Fini de récurer le panier de l'air fryer après chaque repas",
      en: "Zero scrubbing—keeps your air fryer spotless every night",
    },
    pitch: {
      fr: "Silicone alimentaire épais avec rainures d'écoulement d'huile et poignées anti-brûlure, passe au lave-vaisselle.",
      en: "Thick food-grade silicone with grease-draining ridges and cool-touch handles—dishwasher safe and reusable.",
    },
    whyWePicked: {
      fr: [
        "L'accessoire n°1 le plus acheté par tous les propriétaires d'air fryer",
        "Économise des dizaines de feuilles de papier cuisson",
        "Cadeau cuisine malin à moins de 15 €",
      ],
      en: [
        "Top impulse add-on for every air fryer owner",
        "Replaces hundreds of disposable parchment liners",
        "Easy under-$15 kitchen stocking stuffer",
      ],
    },
    category: "kitchen",
    recipients: ["her", "him", "coworker"],
    budgetTier: 15,
    prices: { EUR: 11.99, USD: 12.99, GBP: 10.99, CAD: 16.99 },
    listPrices: { EUR: 16.99, USD: 17.99, GBP: 14.99, CAD: 21.99 },
    dealPercent: 29,
    isDeal: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (19,200+)",
    badgeEmoji: "🥘",
    imageUrl: "https://api.openverse.org/v1/images/cf658136-f73c-444d-b1d4-5bb2315a1ac1/thumb/",
    asins: { FR: "B0F9K9YNKH" },
    searchQuery: {
      fr: "moule silicone air fryer reutilisable lot de 2",
      en: "reusable silicone air fryer liners 2 pack",
    },
    bundleSlugs: ["compact-digital-air-fryer-5l"],
  },
  {
    slug: "electric-wine-opener-rechargeable",
    title: {
      fr: "Tire-Bouchon Électrique Inox + Coupe-Capsule",
      en: "Rechargeable Stainless Electric Wine Opener Set",
    },
    tagline: {
      fr: "Ouvre n'importe quelle bouteille en 6 secondes sans effort",
      en: "Uncorks any wine bottle effortlessly in 6 seconds",
    },
    pitch: {
      fr: "Corps en acier brossé élégant, base de charge compacte et coupe-capsule intégré : un classique imparable pour recevoir.",
      en: "Brushed stainless design with countertop charging dock and foil cutter—opens up to 30 bottles per charge.",
    },
    whyWePicked: {
      fr: [
        "Cadeau d'hôte ou crémaillère qui fait toujours son effet",
        "Beaucoup plus fiable que les modèles à piles",
        "Coffret élégant prêt à offrir sous 25 €",
      ],
      en: [
        "Effortless dinner-party host gift under $25",
        "Sleek stainless finish looks twice the price",
        "Arrives gift-ready with foil cutter",
      ],
    },
    category: "kitchen",
    recipients: ["him", "her", "coworker"],
    budgetTier: 25,
    prices: { EUR: 22.99, USD: 23.99, GBP: 19.99, CAD: 29.99 },
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (27,400+)",
    badgeEmoji: "🍷",
    imageUrl: "https://api.openverse.org/v1/images/791a6bc4-61f4-4511-aa25-d349e843d023/thumb/",
    asins: { FR: "B0BVQLRBXW" },
    searchQuery: {
      fr: "tire bouchon electrique rechargeable inox cadeau",
      en: "rechargeable electric wine opener stainless steel",
    },
  },
  {
    slug: "rechargeable-clip-book-reading-light",
    title: {
      fr: "Lampe de Lecture Pince Ambrée Anti-Lumière Bleue",
      en: "Amber Blue-Light-Free Clip-On Book Reading Light",
    },
    tagline: {
      fr: "Lisez au lit sans réveiller votre partenaire",
      en: "Read late at night without disturbing your partner",
    },
    pitch: {
      fr: "3 températures dont mode ambre apaisant, jusqu'à 80 heures d'autonomie USB-C et pince ultra légère qui n'abîme pas les pages.",
      en: "3 color modes including sleep-friendly amber glow, 80-hour USB-C battery, and featherweight clip for paperbacks or e-readers.",
    },
    whyWePicked: {
      fr: [
        "Coup de cœur absolu des lecteurs sur Amazon",
        "Lumière ambre qui préserve le sommeil avant de dormir",
        "Petit prix imbattable pour un cadeau utile",
      ],
      en: [
        "Cult favorite among book lovers on Amazon",
        "True amber LED mode avoids harsh sleep-disrupting blue light",
        "Easy under-$15 gift for travelers and readers",
      ],
    },
    category: "home",
    recipients: ["her", "him", "kids"],
    budgetTier: 15,
    prices: { EUR: 12.99, USD: 13.99, GBP: 11.99, CAD: 17.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (44,000+)",
    badgeEmoji: "📖",
    imageUrl: "https://api.openverse.org/v1/images/0415e2ee-aab0-4b8d-9707-55f5544f897c/thumb/",
    asins: { FR: "B0FW4G86L7" },
    searchQuery: {
      fr: "lampe de lecture pince livre rechargeable ambre",
      en: "amber clip on book reading light usb c rechargeable",
    },
  },
  {
    slug: "tech-cable-travel-organizer-pouch",
    title: {
      fr: "Trousse Organisateur Câbles & Chargeurs Voyage",
      en: "Water-Resistant Tech Cable & Charger Travel Pouch",
    },
    tagline: {
      fr: "Fini les chargeurs emmêlés au fond du sac à dos",
      en: "Keeps every charger, SSD, and adapter neatly separated",
    },
    pitch: {
      fr: "Ouverture accordéon à 180°, poches filet élastiques, tissu déperlant et format compact pour valise cabine ou sac de bureau.",
      en: "Wide origami-style opening, elastic mesh pockets, water-repellent shell—fits power bank, GaN charger, earbuds, and cords.",
    },
    whyWePicked: {
      fr: [
        "Indispensable en train, avion et télétravail nomade",
        "Tient debout tout seul sur un bureau ou une tablette d'avion",
        "Cadeau homme/femme ultra pratique sous 25 €",
      ],
      en: [
        "Stands upright on airplane trays and café tables",
        "Eliminates tangled cords forever",
        "Universal practical gift for commuters and travelers",
      ],
    },
    category: "tech",
    recipients: ["him", "her", "coworker"],
    budgetTier: 25,
    prices: { EUR: 19.9, USD: 21.99, GBP: 18.99, CAD: 27.99 },
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (15,100+)",
    badgeEmoji: "🎒",
    imageUrl: "https://api.openverse.org/v1/images/170d0daf-e149-49d9-b016-2369959b2cda/thumb/",
    searchQuery: {
      fr: "trousse organisateur cables voyage chargeur tech",
      en: "tech organizer pouch travel cable bag",
    },
    bundleSlugs: ["gan-65w-3port-fast-charger-kit", "magnetic-cable-organizer-clips"],
  },
  {
    slug: "magsafe-slim-powerbank-10000",
    title: {
      fr: "Batterie Externe Magnétique Fine 10 000 mAh",
      en: "Slim 10,000mAh Magnetic Wireless Power Bank",
    },
    tagline: {
      fr: "Se clipse au dos du smartphone sans aucun câble qui pend",
      en: "Snaps onto your phone for cable-free all-day power",
    },
    pitch: {
      fr: "Aimants puissants compatibles MagSafe, béquille intégrée pour regarder des vidéos et charge rapide USB-C 20W.",
      en: "Strong MagSafe-compatible magnets, built-in foldable kickstand, and 20W USB-C fast charging in a pocket-thin shell.",
    },
    whyWePicked: {
      fr: [
        "La batterie que les gens emportent vraiment partout",
        "Béquille intégrée géniale dans le train ou l'avion",
        "Valeur sûre tech sous 50 €",
      ],
      en: [
        "Zero dangling cables in your pocket or purse",
        "Fold-out kickstand doubles as a travel phone stand",
        "Top-converting tech gift under $50",
      ],
    },
    category: "tech",
    recipients: ["him", "her", "kids"],
    budgetTier: 50,
    prices: { EUR: 39.99, USD: 42.99, GBP: 35.99, CAD: 54.99 },
    listPrices: { EUR: 49.99, USD: 54.99, GBP: 44.99, CAD: 69.99 },
    dealPercent: 20,
    isDeal: true,
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (13,800+)",
    badgeEmoji: "🔋",
    imageUrl: "https://api.openverse.org/v1/images/4f4fd492-2eac-4bf7-b204-c804e42feda5/thumb/",
    asins: { FR: "B0CFDPQXN4" },
    searchQuery: {
      fr: "batterie externe magnetique magsafe 10000mah bequille",
      en: "magnetic magsafe power bank 10000mah kickstand",
    },
  },
  {
    slug: "smart-sunrise-wake-up-alarm-clock",
    title: {
      fr: "Réveil Simulateur d'Aube Lumière Douce & Sons Nature",
      en: "Sunrise Simulation Wake-Up Light Alarm Clock",
    },
    tagline: {
      fr: "Se réveiller en douceur l'hiver sans sursauter au téléphone",
      en: "Wake up gently on dark winter mornings without phone glare",
    },
    pitch: {
      fr: "Augmente progressivement la luminosité sur 30 minutes avant la sonnerie, avec sons apaisants et fonction lampe de chevet.",
      en: "Gradually brightens over 30 minutes like natural dawn, paired with soft nature sounds and warm bedside reading light.",
    },
    whyWePicked: {
      fr: [
        "Carton plein de novembre à mars contre la fatigue hivernale",
        "Permet enfin de laisser son smartphone hors de la chambre",
        "Superbe cadeau bien-être sous 50 €",
      ],
      en: [
        "Huge winter bestseller for gentler dark-morning wakeups",
        "Helps keep phones off the nightstand",
        "Thoughtful wellness gift under $50",
      ],
    },
    category: "home",
    recipients: ["her", "him", "kids"],
    budgetTier: 50,
    prices: { EUR: 38.99, USD: 39.99, GBP: 34.99, CAD: 52.99 },
    listPrices: { EUR: 49.99, USD: 52.99, GBP: 44.99, CAD: 64.99 },
    dealPercent: 22,
    isDeal: true,
    isNew: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (11,400+)",
    badgeEmoji: "🌤️",
    imageUrl: "https://api.openverse.org/v1/images/fcfebe50-0af4-45ad-970f-87ad14bfdbfb/thumb/",
    asins: { FR: "B0FJFM5YKN" },
    searchQuery: {
      fr: "reveil simulateur d aube lumiere douce",
      en: "sunrise alarm clock wake up light",
    },
  },
  {
    slug: "insulated-stainless-tumbler-900ml",
    title: {
      fr: "Gourde Mug Isotherme Inox 900 ml avec Paille & Poignée",
      en: "30oz Insulated Stainless Tumbler with Handle & Straw",
    },
    tagline: {
      fr: "Garde l'eau glacée 24h et rentre dans le porte-gobelet",
      en: "Keeps drinks ice-cold for 24 hours & fits car cup holders",
    },
    pitch: {
      fr: "Double paroi acier inoxydable sans BPA, couvercle anti-éclaboussures et poignée ergonomique pour le bureau, la salle de sport ou la voiture.",
      en: "Double-wall vacuum stainless steel with ergonomic handle, spill-resistant lid, and tapered cup-holder base.",
    },
    whyWePicked: {
      fr: [
        "L'objet tendance le plus recherché sur Pinterest et TikTok",
        "Aide à boire plus d'eau toute la journée au bureau",
        "Cadeau femme/ado ultra populaire sous 50 €",
      ],
      en: [
        "Massive Pinterest & TikTok favorite across all ages",
        "Fits standard car cup holders despite generous capacity",
        "Easy crowd-pleasing gift under $50",
      ],
    },
    category: "kitchen",
    recipients: ["her", "kids", "coworker"],
    budgetTier: 50,
    prices: { EUR: 29.99, USD: 32.99, GBP: 27.99, CAD: 42.99 },
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (38,000+)",
    badgeEmoji: "🥤",
    imageUrl: "https://api.openverse.org/v1/images/26a64abe-00dd-45ef-971b-2abc38eb4180/thumb/",
    asins: { FR: "B0F7F617T3" },
    searchQuery: {
      fr: "gourde mug isotherme inox paille poignee 900ml",
      en: "insulated stainless tumbler with handle and straw 30oz",
    },
  },
  {
    slug: "mini-electric-massage-gun-pocket",
    title: {
      fr: "Mini Pistolet de Massage Musculaire Silencieux USB-C",
      en: "Pocket-Sized Quiet Percussion Massage Gun (USB-C)",
    },
    tagline: {
      fr: "Détend nuque, épaules et jambes après le sport ou le bureau",
      en: "Melts away neck, shoulder & post-workout tightness",
    },
    pitch: {
      fr: "Format ultra compact dans son étui de transport avec 4 embouts interchangeables et moteur brushless silencieux.",
      en: "Travel-size brushless motor with 4 interchangeable heads and carrying case—quiet enough for the couch or gym bag.",
    },
    whyWePicked: {
      fr: [
        "Génial autant pour les sportifs que pour les douleurs de télétravail",
        "Format mini beaucoup plus pratique que les gros modèles lourds",
        "Cadeau bluffant sous 50 €",
      ],
      en: [
        "Loved by both runners and desk-bound remote workers",
        "Compact size actually gets used daily instead of sitting in a closet",
        "High perceived value under $50",
      ],
    },
    category: "home",
    recipients: ["him", "her"],
    budgetTier: 50,
    prices: { EUR: 44.99, USD: 46.99, GBP: 39.99, CAD: 59.99 },
    listPrices: { EUR: 59.99, USD: 64.99, GBP: 52.99, CAD: 79.99 },
    dealPercent: 25,
    isDeal: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (9,200+)",
    badgeEmoji: "💆",
    imageUrl: "https://api.openverse.org/v1/images/a424a480-0ebd-4a8e-9e50-1c4bb1ba0e81/thumb/",
    searchQuery: {
      fr: "mini pistolet de massage musculaire silencieux usb c",
      en: "mini percussion massage gun quiet usb c",
    },
  },
  {
    slug: "logic-maze-board-game-kids",
    title: {
      fr: "Jeu de Logique Solo & Défis Évolutifs (60 défis)",
      en: "60-Challenge Solo Brainteaser Logic Game",
    },
    tagline: {
      fr: "Captive les enfants de 7 à 12 ans sans aucun écran",
      en: "Keeps ages 7–12 absorbed through 60 progressive puzzles",
    },
    pitch: {
      fr: "De niveau débutant à expert, ce jeu de logique compact développe la réflexion spatiale et occupe des heures en autonomie.",
      en: "Compact travel case with 60 progressively harder spatial puzzles—builds problem-solving confidence on flights and rainy days.",
    },
    whyWePicked: {
      fr: [
        "Les enfants y jouent seuls sans demander d'écran",
        "Progression maline qui plaît aussi aux adultes",
        "Cadeau d'anniversaire malin sous 25 €",
      ],
      en: [
        "Genuinely holds kids' focus independently",
        "Harder levels stump parents too",
        "Smart birthday gift under $25",
      ],
    },
    category: "kids",
    recipients: ["kids"],
    budgetTier: 25,
    prices: { EUR: 18.9, USD: 19.99, GBP: 16.99, CAD: 25.99 },
    rating: 4.8,
    reviewsLabel: "4.8 ★ (11,900+)",
    badgeEmoji: "🧠",
    imageUrl: "https://api.openverse.org/v1/images/fe2b37bd-e601-40ab-8a49-386b194970b4/thumb/",
    searchQuery: {
      fr: "smartgames jeu de logique enfant 60 defis",
      en: "smartgames logic puzzle game kids travel",
    },
  },
  {
    slug: "stainless-cat-water-fountain-quiet",
    title: {
      fr: "Fontaine à Eau Chat & Petit Chien Inox Ultra Silencieuse",
      en: "Ultra-Quiet Stainless Steel Pet Water Fountain",
    },
    tagline: {
      fr: "Encourage votre chat à boire plus d'eau fraîche filtrée",
      en: "Keeps water fresh, filtered & encourages healthy hydration",
    },
    pitch: {
      fr: "Cuve en acier inoxydable 304 hygiénique (anti-acné féline), pompe silencieuse < 25 dB et double filtration charbon.",
      en: "Hygienic 304 stainless steel bowl, whisper-quiet sub-25dB pump, and multi-layer carbon filter—easy to clean in the dishwasher.",
    },
    whyWePicked: {
      fr: [
        "L'inox est bien plus hygiénique que les fontaines en plastique",
        "Pompe quasiment inaudible même dans un studio",
        "Meilleure vente animaux sous 50 €",
      ],
      en: [
        "Stainless steel avoids plastic slime and chin acne",
        "Whisper-quiet pump won't buzz in living rooms",
        "Bestselling cat parent upgrade under $50",
      ],
    },
    category: "pets",
    recipients: ["petlover"],
    budgetTier: 50,
    prices: { EUR: 31.99, USD: 33.99, GBP: 28.99, CAD: 43.99 },
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (16,300+)",
    badgeEmoji: "💧",
    imageUrl: "https://api.openverse.org/v1/images/aeadeb02-42d6-41bd-a07e-a52299a5d3f0/thumb/",
    asins: { FR: "B0FG2LQQLC" },
    searchQuery: {
      fr: "fontaine a eau chat inox silencieuse filtre",
      en: "stainless steel cat water fountain ultra quiet",
    },
  },
  // ================= TRENDING 2026 NICHES: DIGITAL DETOX, 3D PRINTING, AI DESK =================
  {
    slug: "phone-lock-box-digital-detox",
    title: {
      fr: "Boîte Verrouillable Minuteur Anti-Smartphone (Digital Detox)",
      en: "Timed Phone Lock Box for Digital Detox & Deep Focus",
    },
    tagline: {
      fr: "Verrouille ton téléphone 30 min à 12h pour retrouver ton attention",
      en: "Lock away distractions for 30 min to 12 hours of deep focus",
    },
    pitch: {
      fr: "Permet de répondre aux appels d'urgence par l'ouverture prévue tout en bloquant le scroll infini sur TikTok/Instagram pendant le travail ou les dîners.",
      en: "Lets emergency calls through while physically blocking mindless scrolling during deep work, study sessions, or family dinners.",
    },
    whyWePicked: {
      fr: [
        "Tendance déconnexion n°1 pour retrouver 2h de concentration par jour",
        "Batterie USB-C longue durée (plusieurs semaines par charge)",
        "Cadeau original et utile pour étudiant, entrepreneur ou couple",
      ],
      en: [
        "Fastest-growing digital detox tool for reclaiming focus",
        "USB-C rechargeable battery lasts weeks per charge",
        "Clever gift for students, founders, and families",
      ],
    },
    category: "home",
    recipients: ["him", "her", "kids"],
    budgetTier: 50,
    prices: { EUR: 34.99, USD: 36.99, GBP: 29.99, CAD: 48.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (4,100+)",
    badgeEmoji: "📵",
    imageUrl: "https://api.openverse.org/v1/images/9ed1e59b-2370-42da-bd3b-209bc542079b/thumb/",
    searchQuery: {
      fr: "boite verrouillable telephone minuteur digital detox",
      en: "timed phone lock box digital detox",
    },
  },
  {
    slug: "visual-pomodoro-desk-timer",
    title: {
      fr: "Minuteur Visuel Silencieux Pomodoro Bureau",
      en: "Silent Visual Pomodoro Desk Focus Timer",
    },
    tagline: {
      fr: "Visualise le temps qui passe sans jamais toucher ton téléphone",
      en: "See remaining focus time at a glance without touching your phone",
    },
    pitch: {
      fr: "Disque coloré silencieux (zéro tic-tac agaçant) idéal pour les sessions de 25 min, les devoirs ou le travail profond sans écran.",
      en: "Zero-tick silent countdown dial ideal for 25-minute deep work sprints, ADHD focus, and screen-free study sessions.",
    },
    whyWePicked: {
      fr: [
        "Remplace le minuteur du smartphone (qui fait replonger dans les notifs)",
        "Totalement silencieux, parfait en open-space ou bibliothèque",
        "Petit budget ultra efficace sous 25 €",
      ],
      en: [
        "Replaces phone timers that trigger notification spirals",
        "Completely silent for offices and study desks",
        "Simple high-impact focus tool under $25",
      ],
    },
    category: "home",
    recipients: ["him", "her", "kids", "coworker"],
    budgetTier: 25,
    prices: { EUR: 16.99, USD: 17.99, GBP: 15.99, CAD: 22.99 },
    isNew: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (12,800+)",
    badgeEmoji: "⏱️",
    imageUrl: "https://api.openverse.org/v1/images/1f497711-c2dc-452b-be60-adcd4ada8ab1/thumb/",
    searchQuery: {
      fr: "minuteur visuel silencieux pomodoro bureau",
      en: "silent visual countdown timer pomodoro desk",
    },
  },
  {
    slug: "pla-matte-filament-pack-3d-print",
    title: {
      fr: "Bobines Filament PLA Mat 1,75 mm (Finition Déco & Design)",
      en: "Matte PLA 1.75mm 3D Printer Filament Spool (Architectural Finish)",
    },
    tagline: {
      fr: "Rendu céramique mat sans lignes visibles pour objets déco 3D",
      en: "Velvety ceramic-like matte finish that hides layer lines",
    },
    pitch: {
      fr: "Enroulement soigné anti-nœuds, tolérance ±0,02 mm compatible Bambu Lab, Creality et Elegoo—parfait pour imprimer vases, lampes et organiseurs.",
      en: "Tangle-free precision winding (±0.02mm) compatible with Bambu Lab, Creality & Prusa—turns 3D prints into modern home decor.",
    },
    whyWePicked: {
      fr: [
        "Le PLA mat donne un look objet de designer (fini le plastique brillant)",
        "Achat récurrent n°1 de tous les passionnés d'impression 3D",
        "Cadeau parfait sous 25 € pour quelqu'un qui a une imprimante 3D",
      ],
      en: [
        "Matte finish makes 3D prints look like boutique ceramic decor",
        "Repeat-purchase essential for every 3D printer owner",
        "No-brainer gift under $25 for makers",
      ],
    },
    category: "tech",
    recipients: ["him", "her", "kids"],
    budgetTier: 25,
    prices: { EUR: 21.99, USD: 22.99, GBP: 19.99, CAD: 29.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (14,500+)",
    badgeEmoji: "🧵",
    imageUrl: "https://api.openverse.org/v1/images/537bece1-f5fc-4f3c-a68d-669e1178c780/thumb/",
    searchQuery: {
      fr: "filament pla mat 1.75mm imprimante 3d",
      en: "matte pla 1.75mm 3d printer filament",
    },
  },
  {
    slug: "filament-dryer-box-3d-printing",
    title: {
      fr: "Sécheur de Filament 3D Régulé avec Affichage Humidité",
      en: "Temperature-Controlled 3D Filament Dryer Box",
    },
    tagline: {
      fr: "Élimine les fils d'ange et les impressions ratées dues à l'humidité",
      en: "Stops stringing and brittle failed prints caused by moisture",
    },
    pitch: {
      fr: "Chauffe homogène 360° réglable (PLA, PETG, TPU) avec capteur d'humidité en temps réel—l'upgrade qui fait passer tes impressions 3D au niveau pro.",
      en: "360-degree even heating for PLA, PETG & TPU with live humidity readout—the #1 upgrade for crisp, reliable 3D prints.",
    },
    whyWePicked: {
      fr: [
        "Résout 80 % des problèmes de qualité d'impression 3D",
        "Permet d'imprimer directement depuis la boîte chauffante",
        "Gros best-seller maker sous 50 €",
      ],
      en: [
        "Solves the #1 hidden cause of messy 3D prints",
        "Feed filament straight from the dryer into your printer",
        "High-value maker gift under $50",
      ],
    },
    category: "tech",
    recipients: ["him", "her"],
    budgetTier: 50,
    prices: { EUR: 44.99, USD: 46.99, GBP: 39.99, CAD: 59.99 },
    isNew: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (5,400+)",
    badgeEmoji: "🔥",
    imageUrl: "https://api.openverse.org/v1/images/3adb2651-3ce1-4ff1-8302-208ebc413910/thumb/",
    searchQuery: {
      fr: "secheur filament imprimante 3d sunlu",
      en: "3d printer filament dryer box sunlu",
    },
  },
  {
    slug: "studio-usb-microphone-ai-voice",
    title: {
      fr: "Micro USB Studio Compact pour Dictée IA, Visio & Podcasts",
      en: "Compact Studio USB-C Microphone for AI Voice, Calls & Podcasts",
    },
    tagline: {
      fr: "Parle à l'IA et en visio avec une voix claire de studio",
      en: "Crystal-clear voice for AI dictation, Zoom & content creation",
    },
    pitch: {
      fr: "Plug-and-play USB-C sans carte son, bouton mute tactile instantané et filtre anti-pop intégré pour dicter 3× plus vite qu'au clavier.",
      en: "Plug-and-play USB-C with instant tap-to-mute and crisp cardioid pickup—perfect for AI voice workflows, Looms, and podcasts.",
    },
    whyWePicked: {
      fr: [
        "Dicter ses prompts IA à la voix fait gagner un temps fou",
        "Qualité audio pro immédiatement sans aucun réglage technique",
        "Carton plein créateurs & télétravailleurs sous 100 €",
      ],
      en: [
        "Voice-prompting AI tools is 3× faster than typing",
        "Zero audio setup—plugs straight into Mac or Windows",
        "Bestseller for remote pros and creators under $100",
      ],
    },
    category: "tech",
    recipients: ["him", "her", "coworker"],
    budgetTier: 100,
    prices: { EUR: 59.99, USD: 64.99, GBP: 54.99, CAD: 84.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (24,000+)",
    badgeEmoji: "🎙️",
    imageUrl: "https://api.openverse.org/v1/images/5710b169-67b9-41da-b9c8-e7eb8b1ec863/thumb/",
    searchQuery: {
      fr: "micro usb studio podcast fifine hyperx",
      en: "usb c studio podcast microphone desk",
    },
  },
  {
    slug: "programmable-macro-pad-ai-shortcuts",
    title: {
      fr: "Mini Clavier Macro Programmable + Molette (Raccourcis IA & Montage)",
      en: "Programmable Macro Pad with Knob for AI Prompts & Shortcuts",
    },
    tagline: {
      fr: "Lance tes prompts IA, captures et automations en 1 touche",
      en: "Trigger AI prompts, scripts & editing shortcuts in one press",
    },
    pitch: {
      fr: "Touches mécaniques personnalisables + molette rotative métal pour déclencher tes raccourcis ChatGPT/Gemini, Notion, Figma ou montage vidéo.",
      en: "Customizable mechanical keys + metal rotary dial to fire AI workflows, Notion templates, or video editing cuts effortlessly.",
    },
    whyWePicked: {
      fr: [
        "L'accessoire productivité IA qui fait sensation sur un bureau",
        "Switchs mécaniques remplaçables + molette volume/zoom",
        "Cadeau geek/créateur ultra original sous 50 €",
      ],
      en: [
        "Turns repetitive AI prompts into 1-button physical triggers",
        "Tactile rotary knob for timeline scrubbing or volume",
        "Standout tech gift under $50",
      ],
    },
    category: "tech",
    recipients: ["him", "her"],
    budgetTier: 50,
    prices: { EUR: 34.99, USD: 36.99, GBP: 31.99, CAD: 47.99 },
    isNew: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (3,200+)",
    badgeEmoji: "🎛️",
    imageUrl: "https://api.openverse.org/v1/images/e1246fe4-27aa-435f-a0b5-aa08481c3b38/thumb/",
    searchQuery: {
      fr: "mini clavier macro programmable molette usb",
      en: "programmable macro pad knob mechanical keyboard",
    },
  },
  // ================= SLOW TECH, MAKERS, ANALOG & SLEEP NICHES =================
  {
    slug: "nokia-2660-flip-dumbphone",
    title: { fr: "Nokia 2660 Flip — Téléphone à Clapet 4G (Dumbphone)", en: "Nokia 2660 Flip 4G Flip Phone (Dumbphone)" },
    tagline: { fr: "Appels, SMS, réveil. Et c'est tout — exprès.", en: "Calls, texts, alarm. That's it — on purpose." },
    pitch: {
      fr: "Le dumbphone à clapet le plus simple pour décrocher des réseaux sociaux : grandes touches, batterie de plusieurs jours et 4G pour garder WhatsApp hors de portée.",
      en: "The easiest flip dumbphone to quit social media: big keys, multi-day battery and 4G calling without the infinite scroll.",
    },
    whyWePicked: {
      fr: ["Symbole n°1 de la tendance dumbphone et « digital minimalism »", "Autonomie de plusieurs jours, zéro notification addictive", "Parfait en second téléphone pour les week-ends déconnectés"],
      en: ["Poster child of the dumbphone & digital minimalism trend", "Multi-day battery and zero addictive notifications", "Great as a weekend-only second phone"],
    },
    category: "tech",
    recipients: ["him", "her", "kids"],
    budgetTier: 100,
    prices: { EUR: 79.99, USD: 79.99, GBP: 69.99, CAD: 109.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.3,
    reviewsLabel: "4.3 ★",
    badgeEmoji: "📱",
    imageUrl: "https://api.openverse.org/v1/images/db215eb9-a1b3-4b7d-a4f4-5c2a41e7aa2b/thumb/",
    searchQuery: { fr: "nokia 2660 flip", en: "nokia 2660 flip" },
  },
  {
    slug: "nokia-3210-4g-dumbphone",
    title: { fr: "Nokia 3210 4G (Réédition) — Le Dumbphone Culte", en: "Nokia 3210 4G Reissue — The Cult Dumbphone" },
    tagline: { fr: "Le retour du téléphone indestructible… avec Snake", en: "The indestructible icon is back… with Snake" },
    pitch: {
      fr: "Réédition 4G du mythique 3210 : couleurs pop, USB-C, appareil photo basique et batterie qui tient des jours. Idéal pour une cure de déconnexion stylée.",
      en: "4G reissue of the legendary 3210: bold colours, USB-C, basic camera and a battery that lasts for days. Stylish detox in your pocket.",
    },
    whyWePicked: {
      fr: ["Effet nostalgie garanti, gros succès auprès des 18-30 ans", "USB-C et 4G : vraiment utilisable au quotidien", "Cadeau original pour quelqu'un qui veut moins d'écran"],
      en: ["Huge nostalgia appeal with Gen Z and millennials", "USB-C and 4G make it genuinely usable daily", "Original gift for anyone cutting screen time"],
    },
    category: "tech",
    recipients: ["him", "her", "kids"],
    budgetTier: 100,
    prices: { EUR: 79.99, USD: 89.99, GBP: 74.99, CAD: 119.99 },
    isNew: true,
    rating: 4.2,
    reviewsLabel: "4.2 ★",
    badgeEmoji: "📟",
    imageUrl: "https://api.openverse.org/v1/images/103f08f9-6f0e-44b2-968d-2f2962169df6/thumb/",
    searchQuery: { fr: "nokia 3210 4g", en: "nokia 3210 4g" },
  },
  {
    slug: "kindle-paperwhite-e-reader",
    title: { fr: "Kindle Paperwhite — Liseuse Écran E-Ink Anti-Reflet", en: "Kindle Paperwhite — Glare-Free E-Ink E-Reader" },
    tagline: { fr: "Lire le soir sans lumière bleue ni notifications", en: "Read at night with no blue light and no notifications" },
    pitch: {
      fr: "Écran papier électronique sans reflet, éclairage chaud réglable, étanche et des semaines d'autonomie : le meilleur remplaçant du scroll au lit.",
      en: "Paper-like glare-free display, adjustable warm light, waterproof and weeks of battery: the best replacement for bedtime scrolling.",
    },
    whyWePicked: {
      fr: ["Remplace le téléphone au lit par la lecture", "Éclairage chaud réglable, confortable pour les yeux", "Cadeau premium qui sert tous les jours"],
      en: ["Swaps bedtime phone time for reading", "Adjustable warm light, easy on the eyes", "Premium gift used every single day"],
    },
    category: "tech",
    recipients: ["her", "him", "kids"],
    budgetTier: 300,
    prices: { EUR: 169.99, USD: 159.99, GBP: 159.99, CAD: 209.99 },
    isFavorite: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★",
    badgeEmoji: "📖",
    imageUrl: "https://api.openverse.org/v1/images/46695ad2-7387-4e10-b811-dec4140ea2b1/thumb/",
    searchQuery: { fr: "kindle paperwhite", en: "kindle paperwhite" },
  },
  {
    slug: "bambu-lab-a1-mini-3d-printer",
    title: { fr: "Bambu Lab A1 Mini — Imprimante 3D Débutant Ultra Simple", en: "Bambu Lab A1 Mini — Beginner-Friendly 3D Printer" },
    tagline: { fr: "Calibration automatique : tu imprimes dès le premier jour", en: "Fully automatic calibration: print on day one" },
    pitch: {
      fr: "L'imprimante 3D la plus recommandée pour débuter : calibrage et nivellement automatiques, impression rapide et silencieuse, appli simple pour lancer des modèles gratuits.",
      en: "The most recommended starter 3D printer: automatic levelling and calibration, fast quiet printing and a simple app full of free models.",
    },
    whyWePicked: {
      fr: ["Zéro réglage technique compliqué pour un débutant", "Qualité d'impression bluffante pour la taille", "Écosystème de modèles gratuits énorme (MakerWorld)"],
      en: ["No fiddly setup for beginners", "Stunning print quality for its size", "Huge free model ecosystem (MakerWorld)"],
    },
    category: "tech",
    recipients: ["him", "her", "kids"],
    budgetTier: 300,
    prices: { EUR: 199.0, USD: 249.0, GBP: 199.0, CAD: 299.0 },
    isNew: true,
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★",
    badgeEmoji: "🖨️",
    imageUrl: "https://api.openverse.org/v1/images/b110a181-6d0a-43d0-9df1-61b9691bfa6b/thumb/",
    searchQuery: { fr: "bambu lab a1 mini", en: "bambu lab a1 mini" },
    bundleSlugs: ["pla-matte-filament-pack-3d-print", "filament-dryer-box-3d-printing"],
  },
  {
    slug: "creality-ender-3-v3-se-3d-printer",
    title: { fr: "Creality Ender 3 V3 SE — Imprimante 3D Petit Budget", en: "Creality Ender 3 V3 SE — Budget 3D Printer" },
    tagline: { fr: "La porte d'entrée la moins chère dans l'impression 3D", en: "The cheapest serious way into 3D printing" },
    pitch: {
      fr: "Nivellement automatique, montage en 20 minutes et vitesse d'impression élevée : l'imprimante idéale pour tester l'impression 3D sans se ruiner.",
      en: "Auto-levelling, 20-minute assembly and fast print speeds: the ideal printer to try 3D printing without breaking the bank.",
    },
    whyWePicked: {
      fr: ["Excellent rapport qualité-prix sous 200 €", "Communauté énorme et tutos partout", "Pièces et upgrades faciles à trouver"],
      en: ["Great value under $200", "Massive community and tutorials", "Parts and upgrades easy to find"],
    },
    category: "tech",
    recipients: ["him", "kids"],
    budgetTier: 300,
    prices: { EUR: 179.0, USD: 199.0, GBP: 169.0, CAD: 259.0 },
    isNew: true,
    rating: 4.4,
    reviewsLabel: "4.4 ★",
    badgeEmoji: "🛠️",
    imageUrl: "https://api.openverse.org/v1/images/b4bc61a2-9150-4de3-8356-b588facd9cdf/thumb/",
    searchQuery: { fr: "creality ender 3 v3 se", en: "creality ender 3 v3 se" },
    bundleSlugs: ["pla-matte-filament-pack-3d-print", "filament-dryer-box-3d-printing"],
  },
  {
    slug: "instax-mini-12-instant-camera",
    title: { fr: "Fujifilm Instax Mini 12 — Appareil Photo Instantané", en: "Fujifilm Instax Mini 12 Instant Camera" },
    tagline: { fr: "Des vraies photos à tenir en main, pas dans le cloud", en: "Real photos to hold, not to lose in the cloud" },
    pitch: {
      fr: "Exposition automatique, mode selfie et tirages instantanés au format carte : l'appareil parfait pour les soirées, voyages et albums souvenirs.",
      en: "Automatic exposure, selfie mode and credit-card-size instant prints: perfect for parties, trips and memory albums.",
    },
    whyWePicked: {
      fr: ["Tendance « analog revival » en pleine explosion", "Utilisable par tout le monde, zéro réglage", "Cadeau qui crée des souvenirs physiques"],
      en: ["Riding the booming analog revival trend", "Anyone can use it, zero settings", "A gift that creates physical memories"],
    },
    category: "tech",
    recipients: ["her", "kids", "him"],
    budgetTier: 100,
    prices: { EUR: 79.99, USD: 79.95, GBP: 69.99, CAD: 99.99 },
    isFavorite: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★",
    badgeEmoji: "📸",
    imageUrl: "https://api.openverse.org/v1/images/6a704ae8-d974-4e43-8099-8aacae30af23/thumb/",
    searchQuery: { fr: "instax mini 12", en: "instax mini 12" },
  },
  {
    slug: "kodak-ektar-h35-half-frame-camera",
    title: { fr: "Kodak Ektar H35 — Appareil Argentique Demi-Format", en: "Kodak Ektar H35 Half-Frame Film Camera" },
    tagline: { fr: "72 photos par pellicule pour se lancer dans l'argentique", en: "72 shots per roll to start shooting film" },
    pitch: {
      fr: "Appareil argentique réutilisable ultra léger avec flash intégré : le demi-format double le nombre de photos par pellicule et rend l'argentique abordable.",
      en: "Ultra-light reusable film camera with built-in flash: half-frame doubles shots per roll and makes film affordable.",
    },
    whyWePicked: {
      fr: ["La meilleure porte d'entrée dans la photo argentique", "Deux fois plus de photos par pellicule", "Look rétro très instagrammable"],
      en: ["Best entry point into film photography", "Twice the shots per roll", "Retro look people love"],
    },
    category: "tech",
    recipients: ["her", "him"],
    budgetTier: 100,
    prices: { EUR: 54.99, USD: 54.99, GBP: 49.99, CAD: 69.99 },
    isNew: true,
    rating: 4.3,
    reviewsLabel: "4.3 ★",
    badgeEmoji: "🎞️",
    imageUrl: "https://api.openverse.org/v1/images/a9d5bf41-2c5a-4c7f-b895-d27f4cae284a/thumb/",
    searchQuery: { fr: "kodak ektar h35", en: "kodak ektar h35" },
    bundleSlugs: ["kodak-gold-200-film-roll"],
  },
  {
    slug: "kodak-gold-200-film-roll",
    title: { fr: "Pellicule Kodak Gold 200 (35 mm, 36 poses)", en: "Kodak Gold 200 35mm Film (36 exposures)" },
    tagline: { fr: "Les couleurs chaudes iconiques de l'argentique", en: "The iconic warm colours of film" },
    pitch: {
      fr: "La pellicule couleur la plus populaire : tons chauds, grain doux, parfaite en extérieur. L'achat récurrent de tout photographe argentique.",
      en: "The most popular colour film: warm tones, soft grain, ideal outdoors. A repeat purchase for every film shooter.",
    },
    whyWePicked: {
      fr: ["Indispensable avec un appareil argentique", "Petit cadeau parfait sous 15 €", "Rendu vintage très recherché"],
      en: ["Essential with any film camera", "Perfect stocking stuffer under $15", "Sought-after vintage look"],
    },
    category: "tech",
    recipients: ["her", "him", "coworker"],
    budgetTier: 15,
    prices: { EUR: 13.99, USD: 12.99, GBP: 11.99, CAD: 17.99 },
    rating: 4.7,
    reviewsLabel: "4.7 ★",
    badgeEmoji: "🎞️",
    imageUrl: "https://api.openverse.org/v1/images/90fd62a2-4c0f-4bdd-b046-ac354eaa5a45/thumb/",
    searchQuery: { fr: "pellicule kodak gold 200 35mm", en: "kodak gold 200 35mm film" },
  },
  {
    slug: "white-noise-sound-machine",
    title: { fr: "Machine à Bruit Blanc pour Mieux Dormir", en: "White Noise Sound Machine for Better Sleep" },
    tagline: { fr: "Couvre les bruits de la rue et du voisinage", en: "Masks street and neighbour noise" },
    pitch: {
      fr: "Plusieurs sons apaisants (bruit blanc, pluie, ventilateur), minuterie et veilleuse douce : l'allié simple de la tendance « sleepmaxxing ».",
      en: "Multiple soothing sounds (white noise, rain, fan), timer and soft night light: the simple ally of the sleepmaxxing trend.",
    },
    whyWePicked: {
      fr: ["Aide à s'endormir sans écouter son téléphone", "Très utile en ville, en voyage ou pour bébé", "Petit prix pour un vrai gain de sommeil"],
      en: ["Fall asleep without your phone playing sounds", "Great in cities, travel or nurseries", "Small price, real sleep gains"],
    },
    category: "home",
    recipients: ["her", "him", "kids"],
    budgetTier: 50,
    prices: { EUR: 29.99, USD: 29.99, GBP: 26.99, CAD: 39.99 },
    isNew: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★",
    badgeEmoji: "🌙",
    imageUrl: "https://api.openverse.org/v1/images/1eb7e571-5d6e-4dc8-9228-4db21a953128/thumb/",
    searchQuery: { fr: "machine bruit blanc sommeil", en: "white noise machine sleep" },
  },
  {
    slug: "contoured-3d-sleep-mask",
    title: { fr: "Masque de Sommeil 3D 100 % Occultant", en: "Contoured 3D Blackout Sleep Mask" },
    tagline: { fr: "Noir total sans appuyer sur les yeux", en: "Total darkness with zero eye pressure" },
    pitch: {
      fr: "Coques 3D qui ne touchent pas les paupières, mousse douce et sangle réglable : idéal pour les siestes, l'avion et les matins trop lumineux.",
      en: "3D cups that never touch your eyelids, soft foam and adjustable strap: perfect for naps, flights and bright mornings.",
    },
    whyWePicked: {
      fr: ["Accessoire star de la tendance sleepmaxxing", "Confortable même pour dormir sur le côté", "Petit cadeau utile sous 25 €"],
      en: ["Star accessory of the sleepmaxxing trend", "Comfortable even for side sleepers", "Useful small gift under $25"],
    },
    category: "home",
    recipients: ["her", "him", "coworker"],
    budgetTier: 25,
    prices: { EUR: 19.99, USD: 19.99, GBP: 16.99, CAD: 26.99 },
    rating: 4.5,
    reviewsLabel: "4.5 ★",
    badgeEmoji: "😴",
    imageUrl: "https://api.openverse.org/v1/images/6e266559-7c2b-4048-99c5-c4d5ac0b63a6/thumb/",
    searchQuery: { fr: "masque de sommeil 3d occultant", en: "contoured 3d sleep mask blackout" },
  },
  // ================= EDC, REPAIR / DIY & RETRO AUDIO NICHES =================
  {
    slug: "electric-precision-screwdriver-kit",
    title: { fr: "Tournevis Électrique de Précision 48 Embouts Alu USB-C", en: "48-in-1 Aluminum Electric Precision Screwdriver Kit (USB-C)" },
    tagline: { fr: "Répare PC, consoles, lunettes et objets 3D sans effort", en: "Effortlessly repair laptops, consoles, glasses & 3D prints" },
    pitch: {
      fr: "Étui en aluminium anodisé à ouverture magnétique pop-up, embouts acier S2 aimantés, éclairage LED circulaire et recharge USB-C.",
      en: "Magnetic pop-up anodized aluminum case, S2 steel bits, shadow-free LED ring light and USB-C charging.",
    },
    whyWePicked: {
      fr: ["Outil culte des makers, réparateurs et fans d'impression 3D", "Design minimaliste digne d'un objet Apple sur le bureau", "Cadeau utile qui dure 10 ans sous 50 €"],
      en: ["Cult tool for makers, tinkerers and 3D printer owners", "Sleek aluminum case looks like boutique industrial design", "Practical gift under $50 that lasts years"],
    },
    category: "tech",
    recipients: ["him", "her", "coworker"],
    budgetTier: 50,
    prices: { EUR: 39.99, USD: 42.99, GBP: 36.99, CAD: 54.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★",
    badgeEmoji: "🪛",
    imageUrl: "https://api.openverse.org/v1/images/13c55ed3-c1d9-4474-8b31-27541935e653/thumb/",
    searchQuery: { fr: "tournevis electrique precision usb c aluminium", en: "electric precision screwdriver kit aluminum usb c" },
  },
  {
    slug: "bluetooth-thermal-label-maker",
    title: { fr: "Étiqueteuse Thermique Poche Bluetooth Sans Encre", en: "Pocket Inkless Bluetooth Thermal Label Maker" },
    tagline: { fr: "Range cuisine, câbles, bobines 3D et boîtes en 10 secondes", en: "Organize jars, cables, 3D spools & boxes in 10 seconds" },
    pitch: {
      fr: "Imprime des étiquettes étanches et résistantes sans aucune cartouche d'encre depuis ton téléphone—l'arme secrète d'organisation maison et atelier.",
      en: "Prints waterproof, tear-resistant labels with zero ink cartridges straight from your phone.",
    },
    whyWePicked: {
      fr: ["Zéro encre à racheter, fonctionne par impression thermique", "Ultra populaire pour organiser cuisine, câbles et atelier", "Petit prix malin sous 25 €"],
      en: ["Zero ink cartridges needed ever", "Huge hit for pantry, cable and workshop organization", "Easy crowd-pleaser under $25"],
    },
    category: "home",
    recipients: ["her", "him", "coworker"],
    budgetTier: 25,
    prices: { EUR: 21.99, USD: 22.99, GBP: 19.99, CAD: 29.99 },
    isNew: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★",
    badgeEmoji: "🏷️",
    imageUrl: "https://api.openverse.org/v1/images/87e5a866-a9fd-4e68-8925-2908e0aae386/thumb/",
    searchQuery: { fr: "etiqueteuse thermique bluetooth portable niimbot", en: "niimbot d110 bluetooth thermal label maker" },
  },
  {
    slug: "compact-usbc-soldering-iron",
    title: { fr: "Fer à Souder Intelligent Format Stylo USB-C 65W", en: "Smart Pocket USB-C PD 65W Soldering Iron" },
    tagline: { fr: "Chauffe à 350 °C en 8 secondes sur un simple chargeur USB-C", en: "Heats up to 350°C in 8 seconds off any 65W USB-C charger" },
    pitch: {
      fr: "Écran OLED précis, mise en veille automatique dès qu'on le pose et format stylo léger : indispensable pour réparer l'électronique et insérer des écrous chauffants en 3D.",
      en: "Crisp OLED temp control, auto-sleep safety and pen-sized body—loved for electronics repair and 3D print heat-set inserts.",
    },
    whyWePicked: {
      fr: ["Remplace les grosses stations à souder encombrantes", "Fonctionne directement avec un chargeur GaN 65W ou batterie", "Parfait pour l'impression 3D et le DIY électronique"],
      en: ["Replaces bulky benchtop soldering stations", "Runs off standard 65W GaN chargers", "Essential for 3D printing heat-set inserts"],
    },
    category: "tech",
    recipients: ["him", "her"],
    budgetTier: 50,
    prices: { EUR: 38.99, USD: 39.99, GBP: 34.99, CAD: 52.99 },
    isNew: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★",
    badgeEmoji: "⚡",
    imageUrl: "https://api.openverse.org/v1/images/4f938e64-80cf-4499-8f2e-1256661f5ae2/thumb/",
    searchQuery: { fr: "fer a souder usb c 65w ecran oled", en: "smart usb c soldering iron 65w oled" },
  },
  {
    slug: "audio-technica-lp60x-turntable",
    title: { fr: "Audio-Technica AT-LP60X — Platine Vinyle Automatique", en: "Audio-Technica AT-LP60X Automatic Belt-Drive Turntable" },
    tagline: { fr: "Redécouvre le plaisir d'écouter un album entier sans écran", en: "Rediscover listening to a full album from start to finish" },
    pitch: {
      fr: "Préampli phono intégré (se branche directement sur n'importe quelle enceinte active), lecture automatique 33/45 tours et cellule diamant remplaçable.",
      en: "Built-in switchable phono preamp connects straight to powered speakers, fully automatic 33/45 RPM operation.",
    },
    whyWePicked: {
      fr: ["La platine débutant la plus recommandée par les audiophiles (n'abîme pas les vinyles)", "Rituel slow-tech ultime loin des algorithmes Spotify", "Grand cadeau marquant sous 200 €"],
      en: ["The #1 audiophile-approved starter turntable that protects records", "Ultimate slow-tech ritual away from algorithms", "Unforgettable milestone gift"],
    },
    category: "home",
    recipients: ["him", "her"],
    budgetTier: 300,
    prices: { EUR: 169.0, USD: 149.0, GBP: 139.0, CAD: 199.0 },
    isNew: true,
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★",
    badgeEmoji: "💿",
    imageUrl: "https://api.openverse.org/v1/images/2638f7de-377d-4c9c-8b10-c30f45344316/thumb/",
    searchQuery: { fr: "audio technica at lp60x platine vinyle", en: "audio technica at lp60x turntable" },
  },
  {
    slug: "offline-hifi-mp3-music-player",
    title: { fr: "Baladeur Audio Hi-Fi Déconnecté (MP3 / FLAC + Bluetooth)", en: "Offline Hi-Fi Digital Music Player (MP3 / FLAC + Bluetooth)" },
    tagline: { fr: "Toute ta musique dans la poche, zéro notification ni scroll", en: "All your music in your pocket, zero apps or notifications" },
    pitch: {
      fr: "Boîtier métal compact, port microSD jusqu'à 128 Go, prise casque filaire + Bluetooth 5.3 et 50 heures d'autonomie pour courir, voyager ou réviser déconnecté.",
      en: "Compact metal body, microSD slot, wired headphone jack + Bluetooth 5.3 and 50-hour battery for phone-free walks and workouts.",
    },
    whyWePicked: {
      fr: ["Le duo parfait avec un dumbphone pour écouter sa musique sans smartphone", "Vraie prise jack 3,5 mm + Bluetooth moderne", "Très recherché chez les étudiants et coureurs"],
      en: ["Perfect companion to a dumbphone for offline music & podcasts", "Includes both 3.5mm jack and Bluetooth", "Booming retro-tech favorite under $65"],
    },
    category: "tech",
    recipients: ["him", "her", "kids"],
    budgetTier: 100,
    prices: { EUR: 58.99, USD: 59.99, GBP: 52.99, CAD: 79.99 },
    isNew: true,
    rating: 4.5,
    reviewsLabel: "4.5 ★",
    badgeEmoji: "🎧",
    imageUrl: "https://api.openverse.org/v1/images/a91af2ba-b6d3-4a3a-8973-79f2ae9b79b3/thumb/",
    searchQuery: { fr: "baladeur mp3 hifi bluetooth metal flac", en: "hifi mp3 player bluetooth metal lossless" },
  },
  {
    slug: "retro-wood-bluetooth-fm-radio",
    title: { fr: "Radio FM & Enceinte Bluetooth Rétro Boîtier Bois Noyer", en: "Retro Walnut Wood FM Radio & Bluetooth Speaker" },
    tagline: { fr: "Vrai bouton rotatif analogique pour la cuisine ou le chevet", en: "Tactile analog tuning dial for kitchen mornings & bedside" },
    pitch: {
      fr: "Caisse acoustique en bois véritable avec molette rétroéclairée pour capter la radio FM d'un geste sans sortir son téléphone.",
      en: "Real walnut wood cabinet with warm backlit analog tuning dial—listen to morning radio without touching a screen.",
    },
    whyWePicked: {
      fr: ["Objet déco chaleureux qui remplace l'enceinte connectée intrusive", "Son rond et surprenant pour son format compact", "Superbe idée cadeau sous 50 €"],
      en: ["Warm tactile alternative to voice-assistant smart speakers", "Rich acoustic sound in a compact footprint", "Charming gift under $50"],
    },
    category: "home",
    recipients: ["her", "him", "coworker"],
    budgetTier: 50,
    prices: { EUR: 39.99, USD: 42.99, GBP: 36.99, CAD: 54.99 },
    isNew: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★",
    badgeEmoji: "📻",
    imageUrl: "https://api.openverse.org/v1/images/50489012-1105-481e-963f-8fcf9269405f/thumb/",
    searchQuery: { fr: "radio fm enceinte bluetooth bois retro", en: "retro walnut wood fm radio bluetooth speaker" },
  },
];

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GiftGuide {
  slug: string;
  emoji: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  intro: Record<Locale, string>;
  accentBg: string;
  faqs?: Record<Locale, GuideFaq[]>;
  filter: {
    maxBudget?: BudgetTier;
    category?: CategoryId;
    recipient?: RecipientId;
    productSlugs?: string[];
  };
}

export const GIFT_GUIDES: GiftGuide[] = [
  {
    slug: "secret-santa-under-15",
    emoji: "🎅",
    title: {
      fr: "Idées Secret Santa à moins de 15 €",
      en: "Secret Santa Gifts Under $15",
    },
    subtitle: {
      fr: "Utiles, malins et jamais gênants pour collègues ou amis",
      en: "Clever, crowd-pleasing picks coworkers & friends actually keep",
    },
    intro: {
      fr: "Oubliez les mugs impersonnels qui finissent au fond du placard. Voici des petites attentions à moins de 15 € qui surprennent et servent tous les jours.",
      en: "Skip forgettable novelty mugs. Every under-$15 pick below solves a small daily annoyance or brings instant joy.",
    },
    accentBg: "from-rose-50 to-amber-50",
    faqs: {
      fr: [
        {
          question: "Quel cadeau Secret Santa offrir à un collègue qu'on connaît peu ?",
          answer:
            "Privilégiez un objet utile au quotidien qui ne dépend ni d'une taille ni d'un goût trop précis : clips range-câbles aimantés, mousseur à lait USB-C, lampe de lecture ambrée ou bougie cire de soja.",
        },
        {
          question: "Peut-on combiner deux petits articles pour un budget de 20–25 € ?",
          answer:
            "Oui : cliquez sur « + Coffret » sur chaque produit pour vérifier votre total en direct et composer un duo sur mesure.",
        },
      ],
      en: [
        {
          question: "What is the safest Secret Santa gift under $15 for a coworker?",
          answer:
            "Stick to universally useful upgrades that require no sizing: magnetic desk cable clips, a USB-C milk frother, an amber reading light, or a gift-boxed soy candle.",
        },
      ],
    },
    filter: { maxBudget: 15 },
  },
  {
    slug: "wfh-desk-setup-upgrades",
    emoji: "💻",
    title: {
      fr: "Upgrades Bureau & Télétravail (15 € – 150 €)",
      en: "WFH & Desk Setup Upgrades",
    },
    subtitle: {
      fr: "Éclairage sans reflet, ergonomie et claviers qui donnent envie de bosser",
      en: "Glare-free lighting, ergonomics, and tactile gear for cleaner workdays",
    },
    intro: {
      fr: "Des accessoires qui transforment un simple coin de table en poste de travail confortable, lumineux et ultra propre.",
      en: "High-ROI workspace upgrades—from a $10 magnetic cable clip to a 75% gasket mechanical keyboard.",
    },
    accentBg: "from-sky-50 to-indigo-50",
    faqs: {
      fr: [
        {
          question: "Quel est l'accessoire bureau le plus rentable sous 50 € ?",
          answer:
            "La barre lumineuse LED d'écran sans reflet combinée à un support PC aluminium pliable : gain immédiat en confort visuel et en posture.",
        },
      ],
      en: [
        {
          question: "What is the single best WFH desk upgrade under $50?",
          answer:
            "An asymmetric LED monitor light bar paired with a foldable aluminum laptop stand immediately improves eye comfort and posture.",
        },
      ],
    },
    filter: { category: "tech" },
  },
  {
    slug: "coffee-kitchen-lover-gifts",
    emoji: "☕",
    title: {
      fr: "Cadeaux Café & Cuisine qui font sensation",
      en: "Coffee & Kitchen Lover Favorites",
    },
    subtitle: {
      fr: "Barista à la maison, tasses design et équipements malins",
      en: "Home-barista essentials, insulated glassware & smart cooking gear",
    },
    intro: {
      fr: "Que ce soit pour un fan d'espresso ou quelqu'un qui adore équiper sa cuisine, ces valeurs sûres déclenchent toujours un sourire.",
      en: "From 0.1g precision brew scales to double-wall glasses, these kitchen gifts punch way above their price tag.",
    },
    accentBg: "from-amber-50 to-orange-50",
    filter: { category: "kitchen" },
  },
  {
    slug: "screen-free-kids-gifts",
    emoji: "🧸",
    title: {
      fr: "Cadeaux Enfants Sans Écran (3 à 12 ans)",
      en: "Screen-Free Kids Gifts (Ages 3–12)",
    },
    subtitle: {
      fr: "Construction, logique, jeu actif et créativité durable",
      en: "Magnetic tiles, quick card games & heirloom wooden movement",
    },
    intro: {
      fr: "Des jeux validés par les parents qui tiennent plus de deux jours sans piles bruyantes ni écran.",
      en: "Parent-vetted toys that spark creativity and survive real playrooms without noisy screens.",
    },
    accentBg: "from-pink-50 to-violet-50",
    filter: { category: "kids" },
  },
  {
    slug: "cozy-home-housewarming",
    emoji: "🕯️",
    title: {
      fr: "Maison Cosy & Idées Crémaillère",
      en: "Cozy Home & Housewarming Picks",
    },
    subtitle: {
      fr: "Lumières douces, plaids moelleux et bougies prêtes à offrir",
      en: "Warm lighting, plush throws, and artisanal scent diffusers",
    },
    intro: {
      fr: "Pas besoin de connaître les dimensions du salon : ces valeurs sûres réchauffent n'importe quel intérieur.",
      en: "Zero sizing guesswork—elevated comfort gifts that fit seamlessly into any living space.",
    },
    accentBg: "from-violet-50 to-fuchsia-50",
    filter: { category: "home" },
  },
  {
    slug: "pet-lovers-gift-guide",
    emoji: "🐾",
    title: {
      fr: "Le Meilleur pour Chiens, Chats & Leurs Humains",
      en: "Best Gifts for Dogs, Cats & Pet Parents",
    },
    subtitle: {
      fr: "Jeux d'intelligence, fontaines inox et caméras rassurantes",
      en: "Enrichment puzzles, stainless fountains & peace-of-mind cameras",
    },
    intro: {
      fr: "Les propriétaires d'animaux adorent recevoir des cadeaux qui facilitent leur quotidien ou amusent leur compagnon.",
      en: "Thoughtful, durable picks that fight pet boredom and simplify daily routines for owners.",
    },
    accentBg: "from-emerald-50 to-teal-50",
    filter: { category: "pets" },
  },
  // ================= NEW HIGH-INTENT SEO GUIDES =================
  {
    slug: "cadeaux-homme-moins-25",
    emoji: "🎁",
    title: {
      fr: "Idées Cadeaux Homme à moins de 25 €",
      en: "Best Gifts for Him Under $25",
    },
    subtitle: {
      fr: "Utiles, bien pensés et jamais clichés pour un ami, frère ou papa",
      en: "Practical everyday upgrades he will actually use",
    },
    intro: {
      fr: "Trouver un bon cadeau homme sous 25 € sans tomber dans les coffrets génériques : voici nos trouvailles tech, café et maison les mieux notées sur Amazon.",
      en: "Skip novelty socks—these under-$25 picks for men cover desk gear, coffee tools, and travel essentials.",
    },
    accentBg: "from-slate-50 to-stone-100",
    faqs: {
      fr: [
        {
          question: "Que offrir à un homme qui a déjà tout pour moins de 25 € ?",
          answer:
            "Misez sur un consommable ou un accessoire qui améliore un geste quotidien : trousse range-câbles de voyage, tire-bouchon électrique inox ou lot de verres espresso double paroi.",
        },
      ],
      en: [
        {
          question: "What do you buy a guy who has everything under $25?",
          answer:
            "Focus on daily friction-removers: a structured travel cable pouch, stainless electric wine opener, or double-wall espresso glassware.",
        },
      ],
    },
    filter: { maxBudget: 25, recipient: "him" },
  },
  {
    slug: "cadeaux-femme-moins-25",
    emoji: "✨",
    title: {
      fr: "Idées Cadeaux Femme à moins de 25 €",
      en: "Thoughtful Gifts for Her Under $25",
    },
    subtitle: {
      fr: "Cocooning, lecture, café et belles attentions prêtes à offrir",
      en: "Cozy home, reading, coffee & aesthetic picks under $25",
    },
    intro: {
      fr: "Des cadeaux élégants et utiles sous 25 € qui font plaisir dès l'ouverture : lumière chaude, pause café barista ou soirée lecture.",
      en: "Elevated, gift-ready finds under $25 that feel far more personal than a generic gift card.",
    },
    accentBg: "from-rose-50 to-orange-50",
    filter: { maxBudget: 25, recipient: "her" },
  },
  {
    slug: "cadeaux-noel-moins-50",
    emoji: "🎄",
    title: {
      fr: "Meilleurs Cadeaux de Noël à moins de 50 €",
      en: "Best Holiday & Christmas Gifts Under $50",
    },
    subtitle: {
      fr: "Notre sélection phare pour gâter toute la famille sans dépasser 50 €",
      en: "Our top crowd-pleasing holiday picks under $50",
    },
    intro: {
      fr: "Le budget 25–50 € est le plus efficace à Noël : assez élevé pour offrir un objet vraiment marquant (simulateur d'aube, batterie magnétique, barre LED, plaid sherpa) tout en maîtrisant son budget.",
      en: "The $25–$50 sweet spot delivers standout gifts—sunrise alarms, magnetic power banks, plush throws, and STEM toys.",
    },
    accentBg: "from-amber-50 to-emerald-50",
    filter: { maxBudget: 50 },
  },
  {
    slug: "gadgets-tech-moins-25",
    emoji: "⚡",
    title: {
      fr: "Gadgets Tech & Bureau Utiles à moins de 25 €",
      en: "Smart Tech & Desk Gadgets Under $25",
    },
    subtitle: {
      fr: "Petits accessoires malins qui règlent un vrai problème chaque jour",
      en: "Clever everyday tech upgrades that cost less than lunch",
    },
    intro: {
      fr: "Pas de gadgets en plastique jetables : uniquement des accessoires tech solides, bien notés et utilisés tous les jours.",
      en: "Zero novelty junk—only durable, highly rated desk and travel tech under $25.",
    },
    accentBg: "from-sky-50 to-cyan-50",
    filter: { maxBudget: 25, category: "tech" },
  },
  {
    slug: "cadeaux-voyage-pratique",
    emoji: "✈️",
    title: {
      fr: "Cadeaux Voyage & Télétravail Nomade",
      en: "Smart Travel & Commuter Gifts",
    },
    subtitle: {
      fr: "Batterie magnétique, chargeur GaN 65W, trousse câbles et lampe lecture",
      en: "Magnetic power, 65W GaN charging, cable pouches & travel games",
    },
    intro: {
      fr: "Les indispensables testés pour voyager léger en train ou en avion sans jamais manquer de batterie ni chercher un câble.",
      en: "Compact essentials for frequent flyers, commuters, and digital nomads.",
    },
    accentBg: "from-indigo-50 to-sky-50",
    filter: {
      productSlugs: [
        "tech-cable-travel-organizer-pouch",
        "magsafe-slim-powerbank-10000",
        "gan-65w-3port-fast-charger-kit",
        "rechargeable-clip-book-reading-light",
        "foldable-aluminum-laptop-stand",
        "dobble-classic-card-game",
      ],
    },
  },
  {
    slug: "cadeaux-bien-etre-hiver",
    emoji: "🧣",
    title: {
      fr: "Cadeaux Bien-Être & Cocooning d'Hiver",
      en: "Winter Wellness & Self-Care Gifts",
    },
    subtitle: {
      fr: "Simulateur d'aube, mini pistolet de massage, plaid sherpa et bougie",
      en: "Sunrise wake-up light, pocket massage gun, plush throw & diffuser",
    },
    intro: {
      fr: "Tout pour affronter les journées courtes avec plus de confort, de lumière douce et de détente à la maison.",
      en: "Thoughtful winter upgrades for better sleep, muscle recovery, and cozy evenings.",
    },
    accentBg: "from-orange-50 to-amber-50",
    filter: {
      productSlugs: [
        "smart-sunrise-wake-up-alarm-clock",
        "mini-electric-massage-gun-pocket",
        "sherpa-weighted-throw-blanket",
        "essential-oil-stone-diffuser",
        "wax-sealed-soy-candle-amber-jar",
        "rechargeable-clip-book-reading-light",
      ],
    },
  },
  // ================= 2026 TREND GUIDES: DIGITAL DETOX, 3D PRINTING, AI DESK =================
  {
    slug: "deconnexion-sans-ecran",
    emoji: "📵",
    title: {
      fr: "L'Art de la Déconnexion : 6 Objets pour Lâcher son Écran",
      en: "Digital Detox: 6 Objects to Break Phone Addiction",
    },
    subtitle: {
      fr: "Boîte anti-smartphone, simulateur d'aube, minuteur visuel et lecture ambrée",
      en: "Timed phone lock box, sunrise alarm, visual timer & amber book light",
    },
    intro: {
      fr: "La déconnexion est la grande tendance bien-être de 2026. Voici des objets simples et concrets pour bannir le téléphone de la chambre, retrouver sa concentration et dormir mieux.",
      en: "Reclaim your focus and evenings: physical tools that replace your smartphone on your nightstand and desk.",
    },
    accentBg: "from-emerald-50 to-amber-50",
    faqs: {
      fr: [
        {
          question: "Comment arrêter de scroller au lit le soir ?",
          answer:
            "Remplacez votre téléphone sur la table de chevet par un réveil simulateur d'aube et une lampe de lecture pince à lumière ambrée, et laissez le smartphone charger dans une autre pièce (ou dans une boîte à minuteur).",
        },
      ],
      en: [
        {
          question: "How do I keep my phone out of the bedroom?",
          answer:
            "Swap your phone alarm for a sunrise wake-up light and an amber clip-on reading light so you never need a screen on your nightstand.",
        },
      ],
    },
    filter: {
      productSlugs: [
        "phone-lock-box-digital-detox",
        "visual-pomodoro-desk-timer",
        "smart-sunrise-wake-up-alarm-clock",
        "rechargeable-clip-book-reading-light",
        "wax-sealed-soy-candle-amber-jar",
        "dobble-classic-card-game",
      ],
    },
  },
  {
    slug: "impression-3d-debutant",
    emoji: "🧵",
    title: {
      fr: "Impression 3D Débutant : Les Indispensables Malins",
      en: "3D Printing Starter Kit: Essential Upgrades & Filaments",
    },
    subtitle: {
      fr: "Filaments PLA mat design, sécheur anti-humidité et éclairage atelier",
      en: "Architectural matte PLA filaments, filament dryer box & desk lighting",
    },
    intro: {
      fr: "L'impression 3D explose pour créer sa propre déco, ses rangements bureau et ses cadeaux. Voici les accessoires essentiels qui garantissent des impressions propres dès le premier jour.",
      en: "Everything a beginner or maker needs to get crisp, designer-looking 3D prints without failed spools.",
    },
    accentBg: "from-orange-50 to-stone-100",
    faqs: {
      fr: [
        {
          question: "Quel est le meilleur accessoire à offrir à quelqu'un qui a une imprimante 3D ?",
          answer:
            "Un sécheur de filament régulé (qui résout la majorité des impressions ratées) ou une bobine de PLA mat effet céramique pour imprimer des objets déco sans lignes visibles.",
        },
      ],
      en: [
        {
          question: "What is the best gift for someone with a 3D printer?",
          answer:
            "A temperature-controlled filament dryer box or architectural matte PLA filament spools—both get used constantly.",
        },
      ],
    },
    filter: {
      productSlugs: [
        "bambu-lab-a1-mini-3d-printer",
        "creality-ender-3-v3-se-3d-printer",
        "pla-matte-filament-pack-3d-print",
        "filament-dryer-box-3d-printing",
        "led-monitor-light-bar",
        "magnetic-cable-organizer-clips",
        "gan-65w-3port-fast-charger-kit",
      ],
    },
  },
  {
    slug: "setup-ia-productivite",
    emoji: "🤖",
    title: {
      fr: "Setup IA & Productivité 2026 : Travailler 2× Plus Vite",
      en: "AI Productivity Desk Setup 2026: Best Hardware Tools",
    },
    subtitle: {
      fr: "Micro USB pour dicter à l'IA, clavier macro programmable, clavier 75% & barre LED",
      en: "Studio USB mic for AI dictation, programmable macro pad, 75% keyboard & glare-free light",
    },
    intro: {
      fr: "Les outils IA ne se limitent pas aux logiciels : un bon micro pour dicter ses prompts, un mini clavier macro pour lancer ses workflows et un bureau ergonomique multiplient ta vitesse au quotidien.",
      en: "Pair your AI tools with physical hardware that speeds up voice prompting, shortcuts, and long creative sessions.",
    },
    accentBg: "from-sky-50 to-emerald-50",
    filter: {
      productSlugs: [
        "studio-usb-microphone-ai-voice",
        "programmable-macro-pad-ai-shortcuts",
        "mechanical-keyboard-wireless-75",
        "led-monitor-light-bar",
        "foldable-aluminum-laptop-stand",
        "wool-felt-desk-mat",
      ],
    },
  },
  {
    slug: "dumbphones-slow-tech",
    emoji: "📵",
    title: {
      fr: "Dumbphones & Slow Tech : Vivre Mieux avec Moins d'Écran",
      en: "Dumbphones & Slow Tech: Live Better with Less Screen",
    },
    subtitle: {
      fr: "Téléphones simples, liseuse, boîte anti-smartphone et réveil sans écran",
      en: "Simple phones, e-reader, phone lock box and screen-free alarm",
    },
    intro: {
      fr: "Le dumbphone est la tendance phare de la génération qui veut reprendre le contrôle de son attention. Voici les meilleurs téléphones simples et objets slow tech pour réduire son temps d'écran sans se couper du monde.",
      en: "Dumbphones are the go-to move for people reclaiming their attention. Here are the best simple phones and slow tech tools to cut screen time without going off the grid.",
    },
    accentBg: "from-stone-100 to-emerald-50",
    faqs: {
      fr: [
        {
          question: "C'est quoi un dumbphone ?",
          answer:
            "Un téléphone simple (appels, SMS, réveil) sans réseaux sociaux ni applis addictives, comme le Nokia 2660 Flip ou le Nokia 3210 4G. Beaucoup l'utilisent en second téléphone le soir et le week-end.",
        },
        {
          question: "Peut-on garder WhatsApp avec un dumbphone ?",
          answer:
            "Sur la plupart des dumbphones, non — et c'est souvent le but. Une solution courante : garder son smartphone à la maison dans une boîte à minuteur et sortir avec le dumbphone.",
        },
      ],
      en: [
        {
          question: "What is a dumbphone?",
          answer:
            "A simple phone (calls, texts, alarm) with no social media or addictive apps, like the Nokia 2660 Flip or Nokia 3210 4G. Many people use one as a second phone for evenings and weekends.",
        },
      ],
    },
    filter: {
      productSlugs: [
        "nokia-2660-flip-dumbphone",
        "nokia-3210-4g-dumbphone",
        "kindle-paperwhite-e-reader",
        "phone-lock-box-digital-detox",
        "visual-pomodoro-desk-timer",
        "smart-sunrise-wake-up-alarm-clock",
      ],
    },
  },
  {
    slug: "photo-argentique-instantane",
    emoji: "🎞️",
    title: {
      fr: "Photo Argentique & Instantanée : le Grand Retour",
      en: "Film & Instant Photography: The Analog Revival",
    },
    subtitle: {
      fr: "Instax Mini 12, Kodak Ektar H35 demi-format et pellicules Kodak Gold",
      en: "Instax Mini 12, Kodak Ektar H35 half-frame and Kodak Gold film",
    },
    intro: {
      fr: "Les photos qu'on peut tenir en main reviennent en force. Voici le kit le plus simple pour se lancer dans l'instantané ou l'argentique sans être photographe.",
      en: "Photos you can hold are back. Here is the simplest kit to get into instant or film photography — no expertise needed.",
    },
    accentBg: "from-amber-50 to-rose-50",
    filter: {
      productSlugs: [
        "instax-mini-12-instant-camera",
        "kodak-ektar-h35-half-frame-camera",
        "kodak-gold-200-film-roll",
        "portable-photo-printer-pocket",
      ],
    },
  },
  {
    slug: "mieux-dormir-sleepmaxxing",
    emoji: "🌙",
    title: {
      fr: "Mieux Dormir (Sleepmaxxing) : les Objets qui Changent tout",
      en: "Sleepmaxxing: Objects That Actually Improve Your Sleep",
    },
    subtitle: {
      fr: "Bruit blanc, masque 3D occultant, simulateur d'aube et zéro écran au lit",
      en: "White noise, 3D blackout mask, sunrise alarm and no screens in bed",
    },
    intro: {
      fr: "Le sommeil est devenu la nouvelle obsession bien-être. Ces objets simples aident à s'endormir plus vite, dormir dans le noir complet et se réveiller en douceur — sans téléphone sur la table de nuit.",
      en: "Sleep is the new wellness obsession. These simple tools help you fall asleep faster, sleep in total darkness and wake gently — with no phone on the nightstand.",
    },
    accentBg: "from-indigo-50 to-slate-100",
    filter: {
      productSlugs: [
        "white-noise-sound-machine",
        "contoured-3d-sleep-mask",
        "smart-sunrise-wake-up-alarm-clock",
        "rechargeable-clip-book-reading-light",
        "phone-lock-box-digital-detox",
        "sherpa-weighted-throw-blanket",
      ],
    },
  },
  {
    slug: "edc-reparation-diy",
    emoji: "🪛",
    title: {
      fr: "EDC, Réparation & Atelier Maison : Les Outils Malins",
      en: "EDC, Repair & Home Workshop: Smart Everyday Tools",
    },
    subtitle: {
      fr: "Tournevis électrique précision, fer à souder USB-C et étiqueteuse sans encre",
      en: "Electric precision screwdriver, USB-C soldering iron & inkless label maker",
    },
    intro: {
      fr: "Réparer plutôt que jeter, organiser son atelier et bricoler proprement : ces outils compacts au design soigné font partie des meilleures ventes Amazon chez les makers.",
      en: "Repair instead of replace: compact, industrial-design tools that turn desk drawers into capable micro-workshops.",
    },
    accentBg: "from-zinc-100 to-amber-50",
    filter: {
      productSlugs: [
        "electric-precision-screwdriver-kit",
        "compact-usbc-soldering-iron",
        "bluetooth-thermal-label-maker",
        "pla-matte-filament-pack-3d-print",
        "gan-65w-3port-fast-charger-kit",
      ],
    },
  },
  {
    slug: "audio-retro-vinyle",
    emoji: "💿",
    title: {
      fr: "Audio Rétro, Vinyle & Musique Déconnectée",
      en: "Retro Audio, Vinyl & Offline Music Listening",
    },
    subtitle: {
      fr: "Platine Audio-Technica, baladeur Hi-Fi sans applis et radio FM bois noyer",
      en: "Audio-Technica turntable, offline Hi-Fi player & walnut FM radio",
    },
    intro: {
      fr: "Écouter de la musique sans être interrompu par 15 notifications : du vinyle de salon au baladeur Hi-Fi de poche, le retour de l'écoute intentionnelle.",
      en: "Listen to albums and morning radio without notification interruptions—tactile audio gear built to last.",
    },
    accentBg: "from-stone-100 to-orange-50",
    filter: {
      productSlugs: [
        "audio-technica-lp60x-turntable",
        "offline-hifi-mp3-music-player",
        "retro-wood-bluetooth-fm-radio",
        "nokia-3210-4g-dumbphone",
      ],
    },
  },
];

export function getGuideProducts(guide: GiftGuide): Product[] {
  return PRODUCTS.filter((p) => {
    if (guide.filter.productSlugs && !guide.filter.productSlugs.includes(p.slug)) {
      return false;
    }
    if (guide.filter.maxBudget && p.budgetTier > guide.filter.maxBudget) {
      return false;
    }
    if (guide.filter.category && p.category !== guide.filter.category) {
      return false;
    }
    if (guide.filter.recipient && !p.recipients.includes(guide.filter.recipient)) {
      return false;
    }
    return true;
  });
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getGuidesForProduct(product: Product): GiftGuide[] {
  return GIFT_GUIDES.filter((g) => getGuideProducts(g).some((item) => item.slug === product.slug));
}
