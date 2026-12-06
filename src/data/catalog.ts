import type { Locale, StorefrontCode } from "@/config/affiliates";

export type BudgetTier = 15 | 25 | 50 | 100 | 150 | 300;

export type CategoryId =
  | "slowtech"
  | "maker3d"
  | "aidesk"
  | "analog"
  | "edc"
  | "calmhome";

export type RecipientId =
  | "minimalist"
  | "maker"
  | "creator"
  | "analoglover"
  | "gift";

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
    bgClass: "bg-[#1C1B19]",
    borderClass: "border-[#E5DFD3]",
    badgeClass: "bg-[#EDE8DD] text-[#1C1B19]",
    textClass: "text-[#C65D3B]",
    subtitle: {
      fr: "Petites pièces utiles : pellicule 35 mm, lecture ambrée, finition 3D & câbles",
      en: "Tactile essentials: 35mm film, amber book light, 3D finishing & cable anchors",
    },
  },
  {
    tier: 25,
    bgClass: "bg-[#1C1B19]",
    borderClass: "border-[#E5DFD3]",
    badgeClass: "bg-[#EDE8DD] text-[#1C1B19]",
    textClass: "text-[#C65D3B]",
    subtitle: {
      fr: "Bobines PLA mat, réveil bois silencieux, minuteur visuel & pied à coulisse",
      en: "Matte PLA spools, silent oak clock, visual timer & precision calipers",
    },
  },
  {
    tier: 50,
    bgClass: "bg-[#1C1B19]",
    borderClass: "border-[#E5DFD3]",
    badgeClass: "bg-[#EDE8DD] text-[#1C1B19]",
    textClass: "text-[#C65D3B]",
    subtitle: {
      fr: "Boîte détox, sécheur de filament, tournevis précision, barre LED & clavier macro",
      en: "Phone lock box, filament dryer, precision driver, monitor bar & macro pad",
    },
  },
  {
    tier: 100,
    bgClass: "bg-[#1C1B19]",
    borderClass: "border-[#E5DFD3]",
    badgeClass: "bg-[#EDE8DD] text-[#1C1B19]",
    textClass: "text-[#C65D3B]",
    subtitle: {
      fr: "Dumbphones 4G, Kodak Ektar demi-format, Instax Mini 12 & micro studio IA",
      en: "4G dumbphones, Kodak Ektar half-frame, Instax Mini 12 & studio AI mic",
    },
  },
  {
    tier: 150,
    bgClass: "bg-[#1C1B19]",
    borderClass: "border-[#E5DFD3]",
    badgeClass: "bg-[#EDE8DD] text-[#1C1B19]",
    textClass: "text-[#C65D3B]",
    subtitle: {
      fr: "Claviers mécaniques 75 % acoustiques & pièces maîtresses de bureau",
      en: "75% gasket mechanical keyboards & flagship workspace hardware",
    },
  },
  {
    tier: 300,
    bgClass: "bg-[#1C1B19]",
    borderClass: "border-[#E5DFD3]",
    badgeClass: "bg-[#EDE8DD] text-[#1C1B19]",
    textClass: "text-[#C65D3B]",
    subtitle: {
      fr: "Imprimantes 3D Bambu Lab / Creality, liseuse Kindle & platine vinyle Audio-Technica",
      en: "Bambu Lab / Creality 3D printers, Kindle Paperwhite & Audio-Technica turntable",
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
    id: "slowtech",
    emoji: "📵",
    label: { fr: "Slow Tech & Dumbphones", en: "Slow Tech & Dumbphones" },
    accentBg: "bg-[#EDE8DD]",
    accentText: "text-[#1C1B19]",
  },
  {
    id: "maker3d",
    emoji: "🖨️",
    label: { fr: "Impression 3D & Makers", en: "3D Printing & Makers" },
    accentBg: "bg-[#EDE8DD]",
    accentText: "text-[#1C1B19]",
  },
  {
    id: "aidesk",
    emoji: "🎛️",
    label: { fr: "Setup IA & Bureau", en: "AI & Desk Setup" },
    accentBg: "bg-[#EDE8DD]",
    accentText: "text-[#1C1B19]",
  },
  {
    id: "analog",
    emoji: "🎞️",
    label: { fr: "Argentique & Audio Rétro", en: "Film & Retro Audio" },
    accentBg: "bg-[#EDE8DD]",
    accentText: "text-[#1C1B19]",
  },
  {
    id: "edc",
    emoji: "🪛",
    label: { fr: "EDC & Réparation DIY", en: "EDC & DIY Repair" },
    accentBg: "bg-[#EDE8DD]",
    accentText: "text-[#1C1B19]",
  },
  {
    id: "calmhome",
    emoji: "☕",
    label: { fr: "Sommeil, Café & Calme", en: "Sleep, Coffee & Calm" },
    accentBg: "bg-[#EDE8DD]",
    accentText: "text-[#1C1B19]",
  },
];

export interface RecipientMeta {
  id: RecipientId;
  emoji: string;
  label: Record<Locale, string>;
}

export const RECIPIENTS: RecipientMeta[] = [
  {
    id: "minimalist",
    emoji: "🌿",
    label: { fr: "Déconnexion & Calme", en: "Digital Minimalist" },
  },
  {
    id: "maker",
    emoji: "🛠️",
    label: { fr: "Maker, 3D & Atelier", en: "Maker & 3D Tinkerer" },
  },
  {
    id: "creator",
    emoji: "💻",
    label: { fr: "Bureau IA & Créatif", en: "AI & Desk Creator" },
  },
  {
    id: "analoglover",
    emoji: "💿",
    label: { fr: "Argentique, Vinyle & Café", en: "Film, Vinyl & Coffee" },
  },
  {
    id: "gift",
    emoji: "🎁",
    label: { fr: "Idée Cadeau Universelle", en: "Universal Gift" },
  },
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
  imageUrl?: string;
  asins?: Partial<Record<StorefrontCode, string>>;
  searchQuery: Record<Locale, string>;
  bundleSlugs?: string[];
}

export const PRODUCTS: Product[] = [
  // ================= 1. SLOW TECH & DUMBPHONES =================
  {
    slug: "nokia-2660-flip-dumbphone",
    title: {
      fr: "Nokia 2660 Flip — Téléphone à Clapet 4G (Dumbphone)",
      en: "Nokia 2660 Flip 4G Feature Phone (Dumbphone)",
    },
    tagline: {
      fr: "Appels, SMS, réveil. Et rien d'autre — volontairement.",
      en: "Calls, texts, alarm. Nothing else — by design.",
    },
    pitch: {
      fr: "Le téléphone à clapet emblématique du minimalisme numérique : vraies touches tactiles, autonomie de plusieurs jours et 4G claire pour couper avec le scroll infini le soir et le week-end.",
      en: "The flagship flip phone of digital minimalism: tactile physical buttons, multi-day battery life, and crisp 4G voice calls without social feeds.",
    },
    whyWePicked: {
      fr: [
        "Pièce phare du mouvement dumbphone & week-ends déconnectés",
        "Fermer le clapet met physiquement fin à la conversation",
        "Batterie longue durée et recharge simple",
      ],
      en: [
        "Poster child of the modern dumbphone movement",
        "Tactile flip-shut gesture ends calls decisively",
        "Days of standby without notification anxiety",
      ],
    },
    category: "slowtech",
    recipients: ["minimalist", "gift"],
    budgetTier: 100,
    prices: { EUR: 69.99, USD: 79.99, GBP: 64.99, CAD: 99.99 },
    listPrices: { EUR: 79.99, USD: 89.99, GBP: 74.99, CAD: 114.99 },
    dealPercent: 13,
    isDeal: true,
    isNew: true,
    isFavorite: true,
    rating: 4.5,
    reviewsLabel: "4.5 ★ (3,800+)",
    badgeEmoji: "📱",
    imageUrl: "https://api.openverse.org/v1/images/db215eb9-a1b3-4b7d-a4f4-5c2a41e7aa2b/thumb/",
    searchQuery: { fr: "nokia 2660 flip 4g telephone clapet", en: "nokia 2660 flip 4g unlocked" },
    bundleSlugs: ["wooden-silent-analog-alarm-clock", "offline-hifi-mp3-music-player"],
  },
  {
    slug: "nokia-3210-4g-dumbphone",
    title: {
      fr: "Nokia 3210 4G (Réédition) — Le Classique Déconnecté USB-C",
      en: "Nokia 3210 4G Reissue — Classic USB-C Dumbphone",
    },
    tagline: {
      fr: "L'icône de 1999 rééditée en 4G et USB-C, zéro réseau social",
      en: "The 1999 icon rebuilt with 4G & USB-C, zero social apps",
    },
    pitch: {
      fr: "Format monobloc ultra compact qui tient au creux de la main, port USB-C universel, Bluetooth pour écouteurs et autonomie de plusieurs jours loin des algorithmes.",
      en: "Pocket-sized candybar silhouette updated with USB-C charging, Bluetooth audio, and multi-day battery life free from algorithmic feeds.",
    },
    whyWePicked: {
      fr: [
        "Port USB-C : utilise le même câble que votre ordinateur",
        "Format indestructible idéal pour concerts, randonnées et vacances",
        "Design rétro sobre plébiscité par les 18–35 ans",
      ],
      en: [
        "Modern USB-C port shares your standard laptop cable",
        "Ideal companion for travel, hikes, and offline weekends",
        "Timeless industrial design without app clutter",
      ],
    },
    category: "slowtech",
    recipients: ["minimalist", "analoglover", "gift"],
    budgetTier: 100,
    prices: { EUR: 74.99, USD: 84.99, GBP: 69.99, CAD: 109.99 },
    isNew: true,
    rating: 4.4,
    reviewsLabel: "4.4 ★ (1,900+)",
    badgeEmoji: "📟",
    imageUrl: "https://api.openverse.org/v1/images/103f08f9-6f0e-44b2-968d-2f2962169df6/thumb/",
    searchQuery: { fr: "nokia 3210 4g usb c", en: "nokia 3210 4g phone" },
    bundleSlugs: ["casio-retro-minimalist-watch", "offline-hifi-mp3-music-player"],
  },
  {
    slug: "kindle-paperwhite-e-reader",
    title: {
      fr: "Kindle Paperwhite — Liseuse E-Ink 300 ppp Lumière Chaude",
      en: "Kindle Paperwhite — 300 ppi Warm-Light E-Ink Reader",
    },
    tagline: {
      fr: "Le confort du papier mat, sans reflets ni notifications",
      en: "Matte paper-like ink with warm light and zero notifications",
    },
    pitch: {
      fr: "Écran E-Ink haute définition 300 ppp à température ambrée réglable, étanchéité IPX8 et jusqu'à 10 semaines d'autonomie : l'outil ultime pour remplacer le scroll du soir par la lecture.",
      en: "Crisp 300 ppi glare-free E-Ink display with adjustable warm amber tone, IPX8 waterproofing, and up to 10 weeks of battery life.",
    },
    whyWePicked: {
      fr: [
        "Zéro notification, zéro navigateur distrayant : pure lecture",
        "Éclairage chaud ambré respectueux de la mélatonine le soir",
        "Se lit en plein soleil comme sur une vraie feuille de papier",
      ],
      en: [
        "Single-purpose device built strictly for deep reading",
        "Warm amber front-light protects evening sleep quality",
        "Reads effortlessly in direct sunlight like real paper",
      ],
    },
    category: "slowtech",
    recipients: ["minimalist", "gift"],
    budgetTier: 300,
    prices: { EUR: 169.99, USD: 159.99, GBP: 159.99, CAD: 209.99 },
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (42,000+)",
    badgeEmoji: "📖",
    imageUrl: "https://api.openverse.org/v1/images/46695ad2-7387-4e10-b811-dec4140ea2b1/thumb/",
    searchQuery: { fr: "kindle paperwhite liseuse", en: "kindle paperwhite e-reader" },
    bundleSlugs: ["wooden-silent-analog-alarm-clock", "wax-sealed-soy-candle-amber-jar"],
  },
  {
    slug: "wooden-silent-analog-alarm-clock",
    title: {
      fr: "Réveil Analogique Rond en Bois Massif (Silencieux Sans Tic-Tac)",
      en: "Solid Oak Silent Sweep Analog Bedside Alarm Clock",
    },
    tagline: {
      fr: "L'objet de chevet qui permet de bannir le téléphone de la chambre",
      en: "The warm wooden bedside piece that banishes phones from the bedroom",
    },
    pitch: {
      fr: "Taillé dans du bois naturel de hêtre/chêne avec mouvement à balayage continu 100 % silencieux et rétroéclairage chaud par simple pression sur le dessus.",
      en: "Carved natural beech & oak casing with a completely silent non-ticking sweep movement and soft warm backlight button on top.",
    },
    whyWePicked: {
      fr: [
        "Pièce maîtresse de notre dossier visuel « L'Art de la Déconnexion »",
        "Aucun tic-tac mécanique : silence absolu toute la nuit",
        "Esthétique scandinave intemporelle à moins de 25 €",
      ],
      en: [
        "Signature bedside object featured in our Digital Detox visual dossier",
        "Zero audible ticking for light sleepers",
        "Warm Scandinavian wood aesthetic under $25",
      ],
    },
    category: "slowtech",
    recipients: ["minimalist", "analoglover", "gift"],
    budgetTier: 25,
    prices: { EUR: 22.99, USD: 24.99, GBP: 19.99, CAD: 31.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (5,200+)",
    badgeEmoji: "🕰️",
    imageUrl: "/editorial/clock-oak.svg",
    searchQuery: {
      fr: "reveil analogique bois massif silencieux sans tic tac",
      en: "solid wood analog alarm clock silent non ticking",
    },
    bundleSlugs: ["rechargeable-clip-book-reading-light", "phone-lock-box-digital-detox"],
  },
  {
    slug: "rechargeable-clip-book-reading-light",
    title: {
      fr: "Lampe de Lecture Pince Ambrée Anti-Lumière Bleue USB-C",
      en: "Amber Blue-Light-Free Clip-On Reading Lamp (USB-C)",
    },
    tagline: {
      fr: "Éclairage ambré 1800K doux pour lire sur papier le soir",
      en: "Warm 1800K amber beam for late-night paperback rituals",
    },
    pitch: {
      fr: "Trois températures chaudes dont un mode ambre 1800K sans spectre bleu, col orientable souple, autonomie de 80 h en USB-C et pince plume qui marque la page sans la froisser.",
      en: "Three warm tones including a sleep-safe 1800K amber filter, 80-hour USB-C battery, and a featherweight clip for hardcover and paperback books.",
    },
    whyWePicked: {
      fr: [
        "Indispensable du rituel lecture du soir (présent dans notre scène Déconnexion)",
        "Mode ambre 1800K qui préserve l'endormissement naturel",
        "44 000+ avis positifs pour moins de 15 €",
      ],
      en: [
        "Essential evening reading companion featured in our Detox studio scene",
        "True 1800K amber spectrum avoids sleep-disrupting blue light",
        "44,000+ five-star reviews under $15",
      ],
    },
    category: "slowtech",
    recipients: ["minimalist", "gift"],
    budgetTier: 15,
    prices: { EUR: 12.99, USD: 13.99, GBP: 11.99, CAD: 17.99 },
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (44,000+)",
    badgeEmoji: "🕯️",
    imageUrl: "https://api.openverse.org/v1/images/0415e2ee-aab0-4b8d-9707-55f5544f897c/thumb/",
    asins: { FR: "B0FW4G86L7" },
    searchQuery: {
      fr: "lampe de lecture pince livre rechargeable ambre",
      en: "amber clip on book reading light usb c rechargeable",
    },
    bundleSlugs: ["wooden-silent-analog-alarm-clock", "milk-frother-handheld-usb"],
  },
  {
    slug: "phone-lock-box-digital-detox",
    title: {
      fr: "Boîte Verrouillable à Minuteur Anti-Smartphone (Digital Detox)",
      en: "Timed Smartphone Lock Box for Deep Work & Evenings",
    },
    tagline: {
      fr: "Verrouillez votre téléphone de 30 min à 12 h pour retrouver votre calme",
      en: "Physically lock away scroll habits from 30 minutes to 12 hours",
    },
    pitch: {
      fr: "Boîtier opaque épuré à minuterie électronique USB-C : laisse passer les appels urgents mais rend physiquement impossible l'ouverture compulsive d'Instagram ou TikTok.",
      en: "Opaque minimalist lock box with USB-C timer: allows emergency calls through a small slot while physically preventing mindless app checking.",
    },
    whyWePicked: {
      fr: [
        "Remplace la volonté épuisée du soir par une barrière physique simple",
        "Autonomie de plusieurs semaines sur une charge USB-C",
        "Redonne instantanément 2 heures de lecture ou de création par jour",
      ],
      en: [
        "Replaces willpower fatigue with a clean physical boundary",
        "Weeks of battery life from a single USB-C charge",
        "Reclaims 2+ hours of evening reading or maker time daily",
      ],
    },
    category: "slowtech",
    recipients: ["minimalist", "creator", "gift"],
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
    bundleSlugs: ["visual-pomodoro-desk-timer", "wooden-silent-analog-alarm-clock"],
  },
  {
    slug: "visual-pomodoro-desk-timer",
    title: {
      fr: "Minuteur Visuel Silencieux Pomodoro de Bureau",
      en: "Silent Visual Analog Pomodoro Focus Timer",
    },
    tagline: {
      fr: "Mesurez vos sessions de concentration sans allumer un écran",
      en: "Track 25-minute deep work sprints without touching a phone",
    },
    pitch: {
      fr: "Cadran mécanique/quartz silencieux à disque coloré qui diminue visuellement au fil des minutes : l'outil d'atelier et de bureau inspiré du design industriel allemand.",
      en: "Zero-tick visual countdown dial that shows remaining focus time at a glance—inspired by classic Braun studio timers.",
    },
    whyWePicked: {
      fr: [
        "Évite le piège classique de regarder l'heure sur son smartphone",
        "Fonctionnement silencieux sans tic-tac en bureau calme",
        "Idéal pour blocs d'écriture, code ou étude de 45 minutes",
      ],
      en: [
        "Eliminates the trap of picking up your phone to set a timer",
        "Silent operation suited for quiet studios and libraries",
        "Tactile dial twist starts a focus block in one second",
      ],
    },
    category: "slowtech",
    recipients: ["minimalist", "creator", "gift"],
    budgetTier: 25,
    prices: { EUR: 16.99, USD: 17.99, GBP: 15.99, CAD: 22.99 },
    rating: 4.7,
    reviewsLabel: "4.7 ★ (12,800+)",
    badgeEmoji: "⏱️",
    imageUrl: "https://api.openverse.org/v1/images/1f497711-c2dc-452b-be60-adcd4ada8ab1/thumb/",
    searchQuery: {
      fr: "minuteur visuel silencieux pomodoro bureau",
      en: "silent visual countdown timer pomodoro desk",
    },
    bundleSlugs: ["phone-lock-box-digital-detox", "wool-felt-desk-mat"],
  },
  {
    slug: "casio-retro-minimalist-watch",
    title: {
      fr: "Montre Digitale Rétro Ultra-Plate Casio F-91W / Acier",
      en: "Casio Ultra-Thin Retro Digital Minimalist Watch",
    },
    tagline: {
      fr: "21 grammes au poignet pour ne plus sortir son téléphone 80 fois par jour",
      en: "21 grams on your wrist so you stop checking your phone for the time",
    },
    pitch: {
      fr: "Icône absolue du design fonctionnel depuis 1989 : heure, chronomètre, alarme quotidienne et pile de 7 ans dans un boîtier ultra fin qu'on oublie au poignet.",
      en: "Functional industrial design icon since 1989: time, stopwatch, daily alarm, and a 7-year battery in a featherweight case.",
    },
    whyWePicked: {
      fr: [
        "Premier réflexe slow tech : regarder son poignet plutôt qu'un écran verrouillé",
        "Pile de 7 ans — aucune recharge quotidienne comme une smartwatch",
        "Classique intemporel à moins de 20 €",
      ],
      en: [
        "Rule #1 of slow tech: check your wrist, not a lock screen",
        "7-year battery means zero nightly charging cables",
        "Undisputed design classic under $20",
      ],
    },
    category: "slowtech",
    recipients: ["minimalist", "analoglover", "gift"],
    budgetTier: 25,
    prices: { EUR: 19.9, USD: 19.95, GBP: 16.99, CAD: 26.99 },
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (68,000+)",
    badgeEmoji: "⌚",
    imageUrl: "/editorial/watch-retro.svg",
    searchQuery: {
      fr: "montre casio f91w digitale retro",
      en: "casio f91w classic digital watch",
    },
    bundleSlugs: ["nokia-3210-4g-dumbphone", "wooden-silent-analog-alarm-clock"],
  },

  // ================= 2. IMPRESSION 3D & MAKERS =================
  {
    slug: "bambu-lab-a1-mini-3d-printer",
    title: {
      fr: "Bambu Lab A1 Mini — Imprimante 3D Compacte Auto-Calibrée",
      en: "Bambu Lab A1 Mini — Auto-Calibrating Compact 3D Printer",
    },
    tagline: {
      fr: "Déballez, branchez et imprimez votre premier objet design en 20 minutes",
      en: "Unbox, plug in, and print studio-grade objects within 20 minutes",
    },
    pitch: {
      fr: "L'imprimante 3D qui a démocratisé la création domestique : nivellement Z automatique, compensation active des vibrations, silence remarquable (< 48 dB) et catalogue MakerWorld gratuit.",
      en: "The compact printer that made home fabrication effortless: full auto-calibration, active motor noise cancelling (<48 dB), and one-tap printing.",
    },
    whyWePicked: {
      fr: [
        "Star de notre dossier visuel « Impression 3D Débutant »",
        "Zéro réglage manuel du plateau : idéale même sans bagage technique",
        "Parfaite pour imprimer vases en PLA mat, rangements bureau et pièces sur mesure",
      ],
      en: [
        "Centerpiece of our Beginner 3D Printing visual dossier",
        "Zero manual bed-leveling—works reliably out of the box",
        "Prints architectural matte vases, desk organizers, and custom parts",
      ],
    },
    category: "maker3d",
    recipients: ["maker", "creator", "gift"],
    budgetTier: 300,
    prices: { EUR: 199.0, USD: 219.0, GBP: 189.0, CAD: 279.0 },
    isDailyPick: true,
    isNew: true,
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (3,100+)",
    badgeEmoji: "🖨️",
    imageUrl: "https://api.openverse.org/v1/images/b110a181-6d0a-43d0-9df1-61b9691bfa6b/thumb/",
    searchQuery: { fr: "bambu lab a1 mini imprimante 3d", en: "bambu lab a1 mini 3d printer" },
    bundleSlugs: [
      "pla-matte-filament-pack-3d-print",
      "digital-caliper-stainless-150mm",
      "deburring-tool-3d-print-finishing-kit",
    ],
  },
  {
    slug: "creality-ender-3-v3-se-3d-printer",
    title: {
      fr: "Creality Ender 3 V3 SE — Imprimante 3D Grand Plateau Accessible",
      en: "Creality Ender 3 V3 SE — Auto-Leveling Starter 3D Printer",
    },
    tagline: {
      fr: "Volume 220×220×250 mm, extrudeur direct et nivellement CR-Touch",
      en: "220×220×250mm build volume with Sprite direct extruder & CR-Touch",
    },
    pitch: {
      fr: "Assemblage en 3 étapes rapides, double axe Z stable et extrudeur direct Sprite capable d'imprimer PLA, PETG et TPU souple pour tous les projets d'atelier à petit budget.",
      en: "20-minute assembly, dual Z-axis stability, and a Sprite direct-drive extruder ready for PLA, PETG, and flexible TPU.",
    },
    whyWePicked: {
      fr: [
        "Grand volume d'impression sous la barre des 185 €",
        "Extrudeur Direct Drive compatible avec les filaments souples TPU",
        "Immense communauté open-source de tutoriels et pièces",
      ],
      en: [
        "Generous 220mm build plate under $200",
        "Direct-drive extruder handles flexible TPU cleanly",
        "Backed by the largest maker community worldwide",
      ],
    },
    category: "maker3d",
    recipients: ["maker", "gift"],
    budgetTier: 300,
    prices: { EUR: 179.0, USD: 199.0, GBP: 169.0, CAD: 259.0 },
    listPrices: { EUR: 219.0, USD: 229.0, GBP: 199.0, CAD: 299.0 },
    dealPercent: 18,
    isDeal: true,
    rating: 4.5,
    reviewsLabel: "4.5 ★ (4,600+)",
    badgeEmoji: "🛠️",
    imageUrl: "https://api.openverse.org/v1/images/b4bc61a2-9150-4de3-8356-b588facd9cdf/thumb/",
    searchQuery: { fr: "creality ender 3 v3 se imprimante 3d", en: "creality ender 3 v3 se" },
    bundleSlugs: ["pla-matte-filament-pack-3d-print", "filament-dryer-box-3d-printing"],
  },
  {
    slug: "pla-matte-filament-pack-3d-print",
    title: {
      fr: "Bobine Filament PLA Mat 1,75 mm (Terracotta, Sauge ou Crème)",
      en: "Architectural Matte PLA 1.75mm Filament (Terracotta, Sage & Sand)",
    },
    tagline: {
      fr: "Texture minérale mate qui masque les stries d'impression 3D",
      en: "Velvety ceramic-like matte finish that hides layer lines",
    },
    pitch: {
      fr: "Formulation PLA mat sur bobine carton recyclable (±0,02 mm) : donne aux vases, pots, lampes et boîtes imprimés en 3D l'aspect d'objets en grès ou céramique d'atelier.",
      en: "Precision-wound matte PLA (±0.02mm) on eco cardboard spools—gives 3D-printed vases, lamps, and trays a stoneware ceramic feel.",
    },
    whyWePicked: {
      fr: [
        "Exactement les bobines terracotta, sauge et ivoire de notre scène 3D",
        "Fini le rendu « plastique brillant » : aspect mat architectural",
        "Compatible Bambu Lab (AMS Lite), Creality, Prusa et Elegoo",
      ],
      en: [
        "Exact terracotta, olive sage & cream tones from our 3D studio visual",
        "Eliminates shiny toy-plastic glare in favor of matte texture",
        "Works seamlessly across Bambu Lab, Creality, Prusa & Elegoo",
      ],
    },
    category: "maker3d",
    recipients: ["maker", "creator", "gift"],
    budgetTier: 25,
    prices: { EUR: 21.99, USD: 22.99, GBP: 19.99, CAD: 29.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (14,500+)",
    badgeEmoji: "🧵",
    imageUrl: "https://api.openverse.org/v1/images/537bece1-f5fc-4f3c-a68d-669e1178c780/thumb/",
    searchQuery: {
      fr: "filament pla mat terracotta beige sauge 1.75mm",
      en: "matte pla filament 1.75mm terracotta muted earth tones",
    },
    bundleSlugs: ["filament-dryer-box-3d-printing", "deburring-tool-3d-print-finishing-kit"],
  },
  {
    slug: "filament-dryer-box-3d-printing",
    title: {
      fr: "Sécheur de Filament 3D Régulé avec Hygromètre Numérique",
      en: "Active 3D Filament Dryer Box with Live Hygrometer",
    },
    tagline: {
      fr: "Supprime l'humidité des bobines pour des états de surface nets",
      en: "Eliminates moisture stringing for crisp, repeatable 3D prints",
    },
    pitch: {
      fr: "Chambre chauffante 360° réglable de 40 °C à 70 °C avec rouleaux fluides permettant d'alimenter directement l'imprimante pendant que la bobine reste au sec.",
      en: "360-degree regulated chamber (40°C–70°C) with internal rollers so you can print directly from a dry spool.",
    },
    whyWePicked: {
      fr: [
        "Résout 80 % des défauts de surface (fils d'ange, bulles, sous-extrusion)",
        "Indispensable pour le PETG, le TPU et le PLA mat stocké à l'air libre",
        "Excellent cadeau technique sous 50 € pour tout possesseur d'imprimante 3D",
      ],
      en: [
        "Fixes the #1 hidden culprit behind stringy, brittle 3D prints",
        "Essential for PETG, TPU, and open-air matte PLA spools",
        "High-impact workshop upgrade under $50",
      ],
    },
    category: "maker3d",
    recipients: ["maker"],
    budgetTier: 50,
    prices: { EUR: 44.99, USD: 46.99, GBP: 39.99, CAD: 59.99 },
    listPrices: { EUR: 54.99, USD: 56.99, GBP: 49.99, CAD: 72.99 },
    dealPercent: 18,
    isDeal: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (5,400+)",
    badgeEmoji: "🔥",
    imageUrl: "https://api.openverse.org/v1/images/3adb2651-3ce1-4ff1-8302-208ebc413910/thumb/",
    searchQuery: {
      fr: "secheur filament imprimante 3d sunlu s2",
      en: "3d printer filament dryer box sunlu",
    },
    bundleSlugs: ["pla-matte-filament-pack-3d-print", "digital-caliper-stainless-150mm"],
  },
  {
    slug: "digital-caliper-stainless-150mm",
    title: {
      fr: "Pied à Coulisse Numérique Acier Inox 150 mm (Précision 0,01 mm)",
      en: "150mm Stainless Steel Digital Vernier Caliper (0.01mm)",
    },
    tagline: {
      fr: "Mesurez n'importe quelle pièce cassée et modélisez son remplacement en 3D",
      en: "Measure real-world objects to 0.01mm for functional 3D CAD parts",
    },
    pitch: {
      fr: "Corps en acier inoxydable trempé à glissement fluide, mesures internes/externes/profondeur instantanées en millimètres : l'outil qui transforme une imprimante 3D en machine à réparer la maison.",
      en: "Hardened stainless steel slide with instant mm/inch readout for inside, outside, and depth measurements.",
    },
    whyWePicked: {
      fr: [
        "Posé au premier plan de notre scène d'atelier « Impression 3D Débutant »",
        "Permet de concevoir supports sur mesure, caches et pièces de réparation",
        "Acier inoxydable durable livré dans son coffret rigide",
      ],
      en: [
        "Featured right on the oak workbench in our 3D Printing visual",
        "Unlocks functional household repairs and custom-fit desk mounts",
        "Solid stainless build vs flimsy plastic calipers",
      ],
    },
    category: "maker3d",
    recipients: ["maker", "creator"],
    budgetTier: 25,
    prices: { EUR: 23.99, USD: 24.99, GBP: 21.99, CAD: 32.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (16,200+)",
    badgeEmoji: "📐",
    imageUrl: "/editorial/caliper-3d.svg",
    searchQuery: {
      fr: "pied a coulisse numerique acier inoxydable 150mm",
      en: "stainless steel digital caliper 150mm 6 inch",
    },
    bundleSlugs: ["deburring-tool-3d-print-finishing-kit", "pla-matte-filament-pack-3d-print"],
  },
  {
    slug: "deburring-tool-3d-print-finishing-kit",
    title: {
      fr: "Kit Finition Impression 3D : Ébavureur Rotatif, Spatule & Pinces",
      en: "3D Print Finishing Tool Kit: Rotary Deburrer, Scraper & Tweezers",
    },
    tagline: {
      fr: "Des bords nets d'atelier en un passage après décollement du plateau",
      en: "Clean brims, supports, and sharp edges in one smooth pass",
    },
    pitch: {
      fr: "Manche aluminium avec lames rotatives en acier rapide HSS, pince coupante affleurante et brucelles de précision pour retirer jupes (brims) et supports sans marquer le PLA.",
      en: "Anodized handle with swivel HSS steel blades, flush cutters, and precision tweezers for clean support and brim removal.",
    },
    whyWePicked: {
      fr: [
        "Le pot d'outils de finition visible à droite de notre visuel 3D",
        "Indispensable dès la première bobine pour des finitions propres",
        "Petit prix sous 15 € idéal pour compléter un kit débutant",
      ],
      en: [
        "The exact finishing tool set seen on our 3D studio desk",
        "Essential from day one for clean brims and support interfaces",
        "Affordable under-$15 add-on for any maker",
      ],
    },
    category: "maker3d",
    recipients: ["maker", "gift"],
    budgetTier: 15,
    prices: { EUR: 13.99, USD: 14.99, GBP: 12.99, CAD: 18.99 },
    isNew: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (7,800+)",
    badgeEmoji: "✂️",
    imageUrl: "/editorial/tools-3d.svg",
    searchQuery: {
      fr: "kit outils finition impression 3d ebavureur pince spatule",
      en: "3d printer tool kit deburring tool flush cutters",
    },
    bundleSlugs: ["pla-matte-filament-pack-3d-print", "digital-caliper-stainless-150mm"],
  },
  {
    slug: "lego-creator-3in1-space-astronaut",
    title: {
      fr: "Maquette Modulaire Espace 3-en-1 LEGO Creator (647 pièces)",
      en: "LEGO Creator 3-in-1 Space Astronaut Modular Set (647 pcs)",
    },
    tagline: {
      fr: "Construction manuelle méditative + pièce sculpturale d'étagère",
      en: "Screen-free meditative build that doubles as studio shelf sculpture",
    },
    pitch: {
      fr: "647 pièces à assembler un dimanche après-midi sans écran pour former un astronaute articulé à visière dorée (ou un jet spatial) sur socle d'exposition noir.",
      en: "647 tactile bricks that build into a display-grade golden-visor astronaut, space dog, or sleek viper jet.",
    },
    whyWePicked: {
      fr: [
        "Pause créative 100 % manuelle appréciée autant des adultes que des ados",
        "Trois modèles officiels reconstructibles dans une seule boîte",
        "Superbe présence visuelle sur une bibliothèque d'atelier",
      ],
      en: [
        "Calming hands-on Sunday build away from screens",
        "Three distinct display models in a single box",
        "Clean sculptural presence on studio shelves",
      ],
    },
    category: "maker3d",
    recipients: ["maker", "minimalist", "gift"],
    budgetTier: 50,
    prices: { EUR: 44.99, USD: 47.99, GBP: 39.99, CAD: 59.99 },
    listPrices: { EUR: 49.99, USD: 54.99, GBP: 44.99, CAD: 69.99 },
    dealPercent: 10,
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

  // ================= 3. SETUP IA & BUREAU =================
  {
    slug: "studio-usb-microphone-ai-voice",
    title: {
      fr: "Micro Dynamique USB-C Studio (Dictée IA, Visio & Voix Off)",
      en: "Dynamic USB-C Studio Microphone for AI Voice & Calls",
    },
    tagline: {
      fr: "Dictez vos prompts complexes 3× plus vite qu'au clavier",
      en: "Speak detailed AI prompts & specs 3× faster than typing",
    },
    pitch: {
      fr: "Capsule cardioïde mate qui isole la voix du bruit ambiant, connexion directe USB-C (et XLR évolutif), bouton mute silencieux : l'outil central des workflows vocaux IA en 2026.",
      en: "Matte-black dynamic capsule rejects room echo, plugs straight in via USB-C, and makes voice-first AI workflows effortless.",
    },
    whyWePicked: {
      fr: [
        "Pièce gauche emblématique de notre scène « Setup IA & Productivité »",
        "Parler à Wispr/ChatGPT/Claude/Gemini double la vitesse de rédaction",
        "Rendu vocal radiophonique en réunion sans interface audio complexe",
      ],
      en: [
        "Featured on the left boom in our AI Productivity Desk studio visual",
        "Voice-prompting AI agents dramatically speeds up drafting & specs",
        "Broadcast-warm voice on calls with plug-and-play USB-C",
      ],
    },
    category: "aidesk",
    recipients: ["creator", "gift"],
    budgetTier: 100,
    prices: { EUR: 59.99, USD: 64.99, GBP: 54.99, CAD: 84.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (24,000+)",
    badgeEmoji: "🎙️",
    imageUrl: "https://api.openverse.org/v1/images/5710b169-67b9-41da-b9c8-e7eb8b1ec863/thumb/",
    searchQuery: {
      fr: "micro dynamique usb c noir mat podcast fifine",
      en: "matte black dynamic usb c studio microphone fifine",
    },
    bundleSlugs: ["programmable-macro-pad-ai-shortcuts", "led-monitor-light-bar"],
  },
  {
    slug: "programmable-macro-pad-ai-shortcuts",
    title: {
      fr: "Pavé Macro Mécanique Programmable + Molette (Raccourcis IA)",
      en: "Programmable Mechanical Macro Pad + Rotary Knob",
    },
    tagline: {
      fr: "Déclenchez dictée vocale, captures, prompts et automations en 1 touche",
      en: "Fire voice dictation, screenshots & AI workflows with one physical key",
    },
    pitch: {
      fr: "Pavé compact à switchs mécaniques hot-swap et molette aluminium crantée : assignez une touche physique dédiée au push-to-talk IA, au résumé d'écran, à Figma ou au montage.",
      en: "Tactile hot-swap macro pad with aluminum rotary encoder—map dedicated physical keys to push-to-talk dictation, Raycast, Notion, or timeline cuts.",
    },
    whyWePicked: {
      fr: [
        "Posé à droite du MacBook dans notre scène « Setup IA & Productivité »",
        "Ancre les raccourcis logiciels dans une mémoire musculaire physique",
        "Superbe objet mécanique compact sous 50 €",
      ],
      en: [
        "Positioned right beside the laptop stand in our AI Desk visual",
        "Turns multi-key shortcuts into instant physical muscle memory",
        "Tactile desk companion under $50",
      ],
    },
    category: "aidesk",
    recipients: ["creator", "maker"],
    budgetTier: 50,
    prices: { EUR: 34.99, USD: 36.99, GBP: 31.99, CAD: 47.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (3,200+)",
    badgeEmoji: "🎛️",
    imageUrl: "https://api.openverse.org/v1/images/e1246fe4-27aa-435f-a0b5-aa08481c3b38/thumb/",
    searchQuery: {
      fr: "mini clavier macro programmable molette mecanique usb c",
      en: "programmable mechanical macro pad knob usb c",
    },
    bundleSlugs: ["mechanical-keyboard-wireless-75", "studio-usb-microphone-ai-voice"],
  },
  {
    slug: "mechanical-keyboard-wireless-75",
    title: {
      fr: "Clavier Mécanique Compact 75 % Sans Fil (Touches PBT Anthracite)",
      en: "75% Wireless Gasket Mechanical Keyboard (Charcoal & Terracotta PBT)",
    },
    tagline: {
      fr: "Acoustique feutrée de studio, Bluetooth multi-appareils Mac & PC",
      en: "Muted studio acoustics with tri-mode wireless for Mac & Windows",
    },
    pitch: {
      fr: "Montage « gasket » amorti par mousse acoustique multicouche, touches PBT mates antireflet avec accents terracotta/orange et bascule instantanée entre 3 appareils.",
      en: "Gasket-mounted plate with layered sound-dampening foam, matte charcoal & terracotta PBT keycaps, and 3-device wireless switching.",
    },
    whyWePicked: {
      fr: [
        "Le clavier 75 % anthracite & terracotta au centre de notre visuel IA",
        "Frappe sourde et douce (« thocky ») non fatigante sur 8 heures",
        "Format 75 % qui garde les flèches tout en libérant l'espace souris",
      ],
      en: [
        "Matches the exact charcoal & terracotta 75% board in our AI Desk scene",
        "Warm muted typing sound without metallic ping",
        "Compact 75% footprint keeps arrow keys while freeing desk space",
      ],
    },
    category: "aidesk",
    recipients: ["creator", "maker", "gift"],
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
      fr: "clavier mecanique 75 sans fil keychron k2 pro noir orange",
      en: "75 percent wireless mechanical keyboard charcoal orange pbt",
    },
    bundleSlugs: ["wool-felt-desk-mat", "led-monitor-light-bar"],
  },
  {
    slug: "led-monitor-light-bar",
    title: {
      fr: "Barre Lumineuse Écran LED Asymétrique Sans Reflet",
      en: "Asymmetric Glare-Free LED Monitor Light Bar",
    },
    tagline: {
      fr: "Baigne le bureau d'une lumière chaude 3000K sans reflet sur la dalle",
      en: "Baths your desk in warm 3000K light with zero screen reflection",
    },
    pitch: {
      fr: "Corps en aluminium anodisé noir mat posé au sommet de l'écran : optique asymétrique à IRC élevé qui éclaire carnet et clavier sans éblouir les yeux ni encombrer le plateau.",
      en: "Matte anodized aluminum bar clips atop any monitor or laptop setup, casting high-CRI asymmetric light strictly onto your desk surface.",
    },
    whyWePicked: {
      fr: [
        "Exactement le halo chaud au-dessus de l'écran de notre scène Setup IA",
        "Zéro emprise sur le bureau, alimentation directe en USB-C",
        "Réduit nettement la fatigue oculaire en fin d'après-midi",
      ],
      en: [
        "Creates the exact warm overhead glow seen in our AI Desk photograph",
        "Zero desk footprint and clean USB power",
        "Dramatically reduces evening eye strain",
      ],
    },
    category: "aidesk",
    recipients: ["creator", "minimalist", "gift"],
    budgetTier: 50,
    prices: { EUR: 39.99, USD: 42.99, GBP: 36.99, CAD: 54.99 },
    listPrices: { EUR: 54.99, USD: 59.99, GBP: 49.99, CAD: 69.99 },
    dealPercent: 27,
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
    bundleSlugs: ["foldable-aluminum-laptop-stand", "wool-felt-desk-mat"],
  },
  {
    slug: "foldable-aluminum-laptop-stand",
    title: {
      fr: "Support PC Portable Aluminium Anodisé Ergonomique",
      en: "Anodized Brushed Aluminum Ergonomic Laptop Stand",
    },
    tagline: {
      fr: "Rehausse l'écran à hauteur du regard et refroidit le châssis",
      en: "Elevates your laptop to eye level while cooling the chassis",
    },
    pitch: {
      fr: "Aluminium usiné rigide avec patins silicone antidérapants : aligne le haut de l'écran avec vos yeux lorsqu'il est associé à un clavier mécanique externe.",
      en: "Rigid CNC-machined aluminum stand with non-slip silicone pads—aligns your laptop screen at ergonomic eye height.",
    },
    whyWePicked: {
      fr: [
        "Socle aluminium visible sous l'ordinateur de notre scène Setup IA",
        "Soulage immédiatement les cervicales au quotidien",
        "Rapport qualité de fabrication / prix imbattable sous 25 €",
      ],
      en: [
        "The brushed aluminum riser anchoring our AI Productivity Desk scene",
        "Immediate posture and neck relief for daily laptop users",
        "Rock-solid aluminum build under $25",
      ],
    },
    category: "aidesk",
    recipients: ["creator", "gift"],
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
      fr: "support pc portable aluminium ergonomique bureau",
      en: "aluminum ergonomic laptop stand desk",
    },
    bundleSlugs: ["mechanical-keyboard-wireless-75", "wool-felt-desk-mat"],
  },
  {
    slug: "wool-felt-desk-mat",
    title: {
      fr: "Sous-Main de Bureau XXL en Feutrine de Laine / Cuir Végétal",
      en: "Large Minimalist Wool Felt & Vegan Leather Desk Mat",
    },
    tagline: {
      fr: "Délimite un espace de travail chaleureux, feutré et ordonné",
      en: "Frames a warm, acoustically soft workspace on any wood table",
    },
    pitch: {
      fr: "Format généreux 90 × 40 cm qui protège le chêne ou le noyer du bureau, adoucit l'acoustique du clavier mécanique et unifie visuellement tous vos outils.",
      en: "Generous 90 × 40 cm mat protects natural wood surfaces, softens keyboard acoustics, and visually anchors your setup.",
    },
    whyWePicked: {
      fr: [
        "La base chaleureuse sous le clavier de notre visuel Setup IA",
        "Supprime la résonance sèche entre clavier et plateau bois",
        "Transforme instantanément une table brute en bureau d'architecte",
      ],
      en: [
        "Grounds the keyboard and mug in our AI Productivity Desk visual",
        "Dampens desk resonance for cleaner typing sound",
        "Turns any plain tabletop into an intentional studio",
      ],
    },
    category: "aidesk",
    recipients: ["creator", "minimalist", "gift"],
    budgetTier: 25,
    prices: { EUR: 22.9, USD: 23.99, GBP: 19.99, CAD: 31.99 },
    rating: 4.7,
    reviewsLabel: "4.7 ★ (4,900+)",
    badgeEmoji: "🖥️",
    imageUrl: "https://api.openverse.org/v1/images/d390c832-728e-4c8b-afe7-24ad9797829b/thumb/",
    asins: { FR: "B09V2PL6G5" },
    searchQuery: {
      fr: "sous main bureau feutrine laine cuir xxl",
      en: "large wool felt leather desk pad mat",
    },
    bundleSlugs: ["magnetic-cable-organizer-clips", "foldable-aluminum-laptop-stand"],
  },
  {
    slug: "magnetic-cable-organizer-clips",
    title: {
      fr: "Ancres Magnétiques Range-Câbles de Bureau (Pack de 6)",
      en: "Minimalist Magnetic Desk Cable Anchors (6-Pack)",
    },
    tagline: {
      fr: "Chaque câble USB-C reste aligné et ne glisse plus jamais derrière la table",
      en: "Keeps every USB-C cord cleanly docked along the desk edge",
    },
    pitch: {
      fr: "Six plots aimantés discrets à adhésif acrylique sans résidu : ouvrez d'une main, posez le câble, refermez d'un clic magnétique net.",
      en: "Six low-profile magnetic anchors with residue-free acrylic adhesive—snap charging and mic cables neatly into place.",
    },
    whyWePicked: {
      fr: [
        "Détail discret qui fait toute la propreté d'un bureau minimaliste",
        "Se retire sans trace sur bois verni, métal ou béton ciré",
        "Moins de 10 € pour éliminer le fouillis visuel quotidien",
      ],
      en: [
        "Small invisible detail behind every clean studio desk",
        "Peels off cleanly from wood, metal, or glass",
        "Under $10 fix for daily cable clutter",
      ],
    },
    category: "aidesk",
    recipients: ["creator", "maker", "gift"],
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
    bundleSlugs: ["screen-cleaning-mist-brush", "gan-65w-3port-fast-charger-kit"],
  },
  {
    slug: "screen-cleaning-mist-brush",
    title: {
      fr: "Bloc Nettoyant Écran 2-en-1 Spray + Microfibre Lavable",
      en: "Monolith 2-in-1 Screen Mist & Microfiber Block",
    },
    tagline: {
      fr: "Un monolithe mat rechargeable pour dalles MacBook, liseuse et objectifs",
      en: "Refillable matte microfiber monolith for spotless laptops & e-readers",
    },
    pitch: {
      fr: "Vaporisateur sans alcool intégré dans un prisme habillé de microfibre dense : un spray, un passage, zéro trace sur les écrans antireflet délicats.",
      en: "Alcohol-free mist atomizer wrapped in dense washable microfiber—cleans matte displays and e-readers in seconds.",
    },
    whyWePicked: {
      fr: [
        "Bel objet monolithique qu'on peut laisser posé sur le bureau",
        "Formule douce sans ammoniaque ni alcool",
        "Petite attention utile à moins de 12 €",
      ],
      en: [
        "Clean geometric block looks intentional on a desk",
        "Safe for delicate MacBook coatings and Kindle screens",
        "Practical everyday essential under $12",
      ],
    },
    category: "aidesk",
    recipients: ["creator", "gift"],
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

  // ================= 4. ARGENTIQUE & AUDIO RÉTRO =================
  {
    slug: "kodak-ektar-h35-half-frame-camera",
    title: {
      fr: "Kodak Ektar H35 — Appareil Argentique Demi-Format Réutilisable",
      en: "Kodak Ektar H35 Half-Frame 35mm Film Camera",
    },
    tagline: {
      fr: "72 photos par pellicule 36 poses : l'argentique doux et accessible",
      en: "72 exposures per 36-shot roll in a pocketable retro body",
    },
    pitch: {
      fr: "Boîtier texturé rétro de 100 g avec flash optique intégré : son capteur demi-format capture des diptyques naturels et divise par deux le coût de développement.",
      en: "Featherweight 100g textured retro camera with built-in flash—shoots charming diptych pairs and doubles every roll of 35mm film.",
    },
    whyWePicked: {
      fr: [
        "L'appareil argentique préféré de la nouvelle génération créative",
        "72 clichés par rouleau au lieu de 36 : économique à l'usage",
        "Aucun menu ni écran : visez dans l'œilleton et déclenchez",
      ],
      en: [
        "Cult favorite entry into tactile 35mm film photography",
        "72 frames per standard roll cuts film costs in half",
        "Zero menus or LCD screens—just point, wind, and click",
      ],
    },
    category: "analog",
    recipients: ["analoglover", "minimalist", "gift"],
    budgetTier: 100,
    prices: { EUR: 54.99, USD: 54.99, GBP: 49.99, CAD: 69.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.4,
    reviewsLabel: "4.4 ★ (4,900+)",
    badgeEmoji: "🎞️",
    imageUrl: "https://api.openverse.org/v1/images/a9d5bf41-2c5a-4c7f-b895-d27f4cae284a/thumb/",
    searchQuery: { fr: "kodak ektar h35 appareil photo argentique", en: "kodak ektar h35 film camera" },
    bundleSlugs: ["kodak-gold-200-film-roll"],
  },
  {
    slug: "kodak-gold-200-film-roll",
    title: {
      fr: "Pellicule Couleur Kodak Gold 200 (35 mm · 36 Poses)",
      en: "Kodak Gold 200 Color Negative 35mm Film (36 Exposures)",
    },
    tagline: {
      fr: "Le grain doré et chaleureux que nul filtre numérique n'imite vraiment",
      en: "Warm golden-hour grain no smartphone filter truly replicates",
    },
    pitch: {
      fr: "Émulsion négative couleur ISO 200 polyvalente aux tons ambrés caractéristiques : idéale pour les vacances, portraits naturels et architectures ensoleillées.",
      en: "Iconic ISO 200 color negative stock renowned for warm skin tones, forgiving exposure latitude, and nostalgic daylight grain.",
    },
    whyWePicked: {
      fr: [
        "Complément naturel du Kodak Ektar H35 (donne 72 photos en demi-format)",
        "Rendu chaud intemporel dès le scan laboratoire",
        "Petite attention analogique parfaite à moins de 15 €",
      ],
      en: [
        "Essential companion to the Kodak Ektar H35 (yields 72 half-frame shots)",
        "Signature warm palette straight from the lab scan",
        "Thoughtful under-$15 gift for any film shooter",
      ],
    },
    category: "analog",
    recipients: ["analoglover", "gift"],
    budgetTier: 15,
    prices: { EUR: 13.99, USD: 12.99, GBP: 11.99, CAD: 17.99 },
    rating: 4.8,
    reviewsLabel: "4.8 ★ (9,200+)",
    badgeEmoji: "🎞️",
    imageUrl: "https://api.openverse.org/v1/images/90fd62a2-4c0f-4bdd-b046-ac354eaa5a45/thumb/",
    searchQuery: { fr: "pellicule kodak gold 200 35mm 36 poses", en: "kodak gold 200 35mm 36 exp" },
    bundleSlugs: ["kodak-ektar-h35-half-frame-camera"],
  },
  {
    slug: "instax-mini-12-instant-camera",
    title: {
      fr: "Fujifilm Instax Mini 12 — Appareil Photo Instantané Argentique",
      en: "Fujifilm Instax Mini 12 Analog Instant Camera",
    },
    tagline: {
      fr: "Une seule prise, un tirage papier unique qui se révèle en 90 secondes",
      en: "One deliberate shot, one physical print developing in 90 seconds",
    },
    pitch: {
      fr: "Exposition automatique intelligente, rotation d'objectif pour le mode gros plan et tirages argentiques physiques à glisser dans un carnet ou sur le frigo.",
      en: "Automatic exposure control, twist-lens close-up mode, and real analog credit-card prints you can pass around the table.",
    },
    whyWePicked: {
      fr: [
        "Redonne de la valeur à chaque photo au lieu de 400 clichés oubliés dans le cloud",
        "Prise en main immédiate en 5 secondes à tous les âges",
        "Teintes pastel/craie douces très réussies",
      ],
      en: [
        "Makes photos scarce, tangible, and meaningful again",
        "Zero settings to fiddle with at dinners or trips",
        "Clean matte clay & chalk colorways",
      ],
    },
    category: "analog",
    recipients: ["analoglover", "gift"],
    budgetTier: 100,
    prices: { EUR: 79.99, USD: 79.95, GBP: 69.99, CAD: 99.99 },
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (19,500+)",
    badgeEmoji: "📸",
    imageUrl: "https://api.openverse.org/v1/images/6a704ae8-d974-4e43-8099-8aacae30af23/thumb/",
    searchQuery: { fr: "fujifilm instax mini 12 blanc craie", en: "fujifilm instax mini 12 clay white" },
  },
  {
    slug: "portable-photo-printer-pocket",
    title: {
      fr: "Imprimante Photo de Poche Thermique ZINK Sans Encre",
      en: "Pocket Inkless ZINK Instant Smartphone Photo Printer",
    },
    tagline: {
      fr: "Sortez vos meilleures photos du téléphone vers un carnet papier",
      en: "Turn digital camera-roll memories into tangible journal prints",
    },
    pitch: {
      fr: "Impression thermique couleur ZINK sans cartouche sur papier 5×7,6 cm autocollant : idéale pour tenir un carnet de voyage analogique ou illustrer un journal.",
      en: "Zero-ink thermal technology prints 2×3\" peel-and-stick photos in 45 seconds—built for travel journals and studio moodboards.",
    },
    whyWePicked: {
      fr: [
        "Pont idéal entre photo mobile et carnet papier physique",
        "Zéro cartouche d'encre qui sèche",
        "Format de poche qui tient dans une trousse EDC",
      ],
      en: [
        "Bridges phone photography with physical paper journaling",
        "Zero ink cartridges to replace",
        "Slips into any jacket pocket or travel pouch",
      ],
    },
    category: "analog",
    recipients: ["analoglover", "creator", "gift"],
    budgetTier: 100,
    prices: { EUR: 89.99, USD: 89.99, GBP: 79.99, CAD: 119.99 },
    rating: 4.6,
    reviewsLabel: "4.6 ★ (7,900+)",
    badgeEmoji: "🖼️",
    imageUrl: "https://api.openverse.org/v1/images/132b5369-8c0f-4333-9f1b-8e3b5f5844df/thumb/",
    searchQuery: {
      fr: "mini imprimante photo poche bluetooth zink canon zoemini",
      en: "pocket bluetooth photo printer zink",
    },
  },
  {
    slug: "audio-technica-lp60x-turntable",
    title: {
      fr: "Audio-Technica AT-LP60X — Platine Vinyle Courroie Automatique",
      en: "Audio-Technica AT-LP60X Automatic Belt-Drive Turntable",
    },
    tagline: {
      fr: "Le rituel d'écouter un album du début à la fin, pochette en main",
      en: "The slow ritual of listening to a full record from track one to end",
    },
    pitch: {
      fr: "Plateau aluminium moulé anti-résonance, cellule Dual Magnet à diamant remplaçable et préampli phono commutable intégré pour la brancher directement sur n'importe quelle enceinte active.",
      en: "Die-cast aluminum platter, Dual Magnet cartridge with replaceable diamond stylus, and built-in phono preamp for direct speaker connection.",
    },
    whyWePicked: {
      fr: [
        "La référence audiophile d'entrée de gamme qui préserve vos disques (contrairement aux platines valises)",
        "Préampli intégré : aucun amplificateur séparé obligatoire pour démarrer",
        "Transforme l'écoute musicale en vrai moment intentionnel sans écran",
      ],
      en: [
        "True hi-fi starter deck that won't wear down vinyl grooves like suitcase players",
        "Built-in preamp plugs straight into powered bookshelf speakers",
        "Anchors screen-free evening listening rituals",
      ],
    },
    category: "analog",
    recipients: ["analoglover", "minimalist", "gift"],
    budgetTier: 300,
    prices: { EUR: 169.0, USD: 149.0, GBP: 139.0, CAD: 199.0 },
    isFavorite: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (18,400+)",
    badgeEmoji: "💿",
    imageUrl: "https://api.openverse.org/v1/images/2638f7de-377d-4c9c-8b10-c30f45344316/thumb/",
    searchQuery: { fr: "audio technica at lp60x platine vinyle", en: "audio technica at lp60x turntable" },
    bundleSlugs: ["retro-wood-bluetooth-fm-radio"],
  },
  {
    slug: "offline-hifi-mp3-music-player",
    title: {
      fr: "Baladeur Audio Hi-Fi Déconnecté DAC (FLAC / MP3 · Sans Applis)",
      en: "Dedicated Offline Hi-Fi Digital Audio Player (FLAC / MP3)",
    },
    tagline: {
      fr: "Votre bibliothèque musicale pure en poche, zéro notification",
      en: "Your entire lossless album library in pocket, zero apps or pings",
    },
    pitch: {
      fr: "Châssis métallique compact avec puce DAC haute fidélité, port microSD 128 Go, prise jack 3,5 mm + Bluetooth 5.3 et 50 heures d'écoute continue loin du smartphone.",
      en: "Machined metal chassis with dedicated DAC chip, microSD expansion, 3.5mm headphone jack + Bluetooth 5.3, and 50-hour battery life.",
    },
    whyWePicked: {
      fr: [
        "Résout la seule limite d'un dumbphone : emporter musique et podcasts partout",
        "Redonne le goût de posséder ses albums en FLAC/MP3 sans abonnement",
        "Vraie sortie casque filaire 3,5 mm sans adaptateur",
      ],
      en: [
        "Solves the main gap when switching to a dumbphone: offline music & audiobooks",
        "Own your FLAC/MP3 collection with zero streaming distractions",
        "Includes a real 3.5mm wired jack plus modern Bluetooth",
      ],
    },
    category: "analog",
    recipients: ["minimalist", "analoglover"],
    budgetTier: 100,
    prices: { EUR: 58.99, USD: 59.99, GBP: 52.99, CAD: 79.99 },
    isNew: true,
    rating: 4.5,
    reviewsLabel: "4.5 ★ (2,900+)",
    badgeEmoji: "🎧",
    imageUrl: "https://api.openverse.org/v1/images/a91af2ba-b6d3-4a3a-8973-79f2ae9b79b3/thumb/",
    searchQuery: { fr: "baladeur mp3 hifi flac bluetooth metal", en: "hifi lossless mp3 player bluetooth metal" },
    bundleSlugs: ["nokia-2660-flip-dumbphone"],
  },
  {
    slug: "retro-wood-bluetooth-fm-radio",
    title: {
      fr: "Radio FM Analogique & Enceinte en Bois de Noyer Véritable",
      en: "Tactile Walnut Wood Analog FM Radio & Speaker",
    },
    tagline: {
      fr: "Une vraie molette de fréquence mécanique pour le café du matin",
      en: "Warm backlit analog tuning dial for calm kitchen mornings",
    },
    pitch: {
      fr: "Ébénisterie acoustique en noyer naturel et molette analogique démultipliée : allumez la radio culturelle du matin d'un geste franc, sans micro d'assistant vocal dans la pièce.",
      en: "Hand-finished walnut wood cabinet with weighted analog tuning dial—enjoy morning radio with zero smart-speaker microphones listening in.",
    },
    whyWePicked: {
      fr: [
        "Alternative chaleureuse et privée aux enceintes connectées",
        "Acoustique boisée douce idéale pour jazz, radio et voix",
        "Bel objet intemporel sous 50 €",
      ],
      en: [
        "Warm privacy-respecting alternative to smart speakers",
        "Natural wood resonance flattering for acoustic music and radio",
        "Handsome countertop object under $50",
      ],
    },
    category: "analog",
    recipients: ["analoglover", "minimalist", "gift"],
    budgetTier: 50,
    prices: { EUR: 39.99, USD: 42.99, GBP: 36.99, CAD: 54.99 },
    rating: 4.6,
    reviewsLabel: "4.6 ★ (3,400+)",
    badgeEmoji: "📻",
    imageUrl: "https://api.openverse.org/v1/images/50489012-1105-481e-963f-8fcf9269405f/thumb/",
    searchQuery: {
      fr: "radio fm enceinte bluetooth bois noyer retro",
      en: "retro walnut wood fm radio bluetooth speaker",
    },
  },

  // ================= 5. EDC & RÉPARATION DIY =================
  {
    slug: "electric-precision-screwdriver-kit",
    title: {
      fr: "Tournevis Électrique de Précision 48 Embouts Acier S2 (Étui Alu USB-C)",
      en: "48-in-1 Anodized Aluminum Electric Precision Screwdriver (USB-C)",
    },
    tagline: {
      fr: "Réparez ordinateurs, appareils photo, manettes et montages 3D",
      en: "Repair laptops, cameras, consoles & 3D assemblies effortlessly",
    },
    pitch: {
      fr: "Châssis monobloc en aluminium gris sidéral à éjection magnétique pop-up, 48 embouts acier S2 haute dureté, couronne LED sans ombre et couple maîtrisé.",
      en: "Pop-up magnetic anodized aluminum case housing 48 S2 hardened steel bits, shadowless LED ring light, and USB-C charging.",
    },
    whyWePicked: {
      fr: [
        "Chef-d'œuvre de design industriel façon Dieter Rams sur l'établi",
        "Indispensable pour assembler des pièces imprimées en 3D et réparer au lieu de jeter",
        "Un outil que l'on garde dix ans pour moins de 40 €",
      ],
      en: [
        "Dieter Rams-worthy industrial design that elevates any workbench",
        "Essential for 3D print hardware assembly and right-to-repair projects",
        "Heirloom-utility tool under $45",
      ],
    },
    category: "edc",
    recipients: ["maker", "creator", "gift"],
    budgetTier: 50,
    prices: { EUR: 39.99, USD: 42.99, GBP: 36.99, CAD: 54.99 },
    isNew: true,
    isFavorite: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (6,700+)",
    badgeEmoji: "🪛",
    imageUrl: "https://api.openverse.org/v1/images/13c55ed3-c1d9-4474-8b31-27541935e653/thumb/",
    searchQuery: {
      fr: "tournevis electrique precision 48 embouts aluminium usb c hoto",
      en: "electric precision screwdriver kit aluminum usb c",
    },
    bundleSlugs: ["compact-usbc-soldering-iron", "gan-65w-3port-fast-charger-kit"],
  },
  {
    slug: "compact-usbc-soldering-iron",
    title: {
      fr: "Fer à Souder Intelligent Format Stylo USB-C PD 65W (Écran OLED)",
      en: "Smart Pen-Sized USB-C PD 65W Soldering Iron with OLED",
    },
    tagline: {
      fr: "Atteint 350 °C en 8 secondes branché sur un simple chargeur GaN",
      en: "Reaches 350°C in 8 seconds powered by any 65W USB-C charger",
    },
    pitch: {
      fr: "Régulation PID au degré près sur écran OLED, mise en veille par accéléromètre dès qu'on le pose : idéal pour l'électronique DIY et la pose d'inserts filetés en laiton dans vos impressions 3D.",
      en: "PID temperature control on a crisp OLED screen with motion auto-sleep—loved for electronics repair and 3D-printed brass heat-set inserts.",
    },
    whyWePicked: {
      fr: [
        "Remplace une lourde station de soudage par un stylo métal de 30 g",
        "Outil n°1 pour poser des inserts filetés M3 dans les pièces 3D",
        "S'alimente directement sur votre chargeur USB-C 65W",
      ],
      en: [
        "Replaces bulky benchtop stations with a sleek metal pen",
        "The gold standard for pressing brass M3 inserts into 3D prints",
        "Runs off your standard 65W GaN laptop charger",
      ],
    },
    category: "edc",
    recipients: ["maker"],
    budgetTier: 50,
    prices: { EUR: 38.99, USD: 39.99, GBP: 34.99, CAD: 52.99 },
    isNew: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (4,100+)",
    badgeEmoji: "⚡",
    imageUrl: "https://api.openverse.org/v1/images/4f938e64-80cf-4499-8f2e-1256661f5ae2/thumb/",
    searchQuery: {
      fr: "fer a souder usb c 65w pinecil ts101 ecran oled",
      en: "smart usb c pd 65w soldering iron oled",
    },
    bundleSlugs: ["gan-65w-3port-fast-charger-kit", "electric-precision-screwdriver-kit"],
  },
  {
    slug: "bluetooth-thermal-label-maker",
    title: {
      fr: "Étiqueteuse Thermique Minimaliste Sans Encre",
      en: "Compact Inkless Thermal Workshop & Cable Label Maker",
    },
    tagline: {
      fr: "Identifiez bobines 3D, boîtes de visserie, câbles et bocaux proprement",
      en: "Label 3D spools, hardware drawers, cables & jars with zero ink",
    },
    pitch: {
      fr: "Impression thermique nette sur étiquettes mates résistantes à l'eau et à l'huile sans jamais racheter de cartouche ni de ruban encreur.",
      en: "Prints crisp, tear-proof matte labels via direct thermal transfer—never needs ink cartridges or ribbons.",
    },
    whyWePicked: {
      fr: [
        "Parfaite pour noter la température et la matière sur chaque boîte de filament 3D",
        "Élimine les câbles mystères derrière le bureau",
        "Compacte, autonome en USB-C et moins de 25 €",
      ],
      en: [
        "Ideal for tagging nozzle temps & materials on 3D filament bins",
        "Ends mystery power bricks and cords forever",
        "Pocket-sized USB-C tool under $25",
      ],
    },
    category: "edc",
    recipients: ["maker", "minimalist", "gift"],
    budgetTier: 25,
    prices: { EUR: 21.99, USD: 22.99, GBP: 19.99, CAD: 29.99 },
    rating: 4.7,
    reviewsLabel: "4.7 ★ (19,300+)",
    badgeEmoji: "🏷️",
    imageUrl: "https://api.openverse.org/v1/images/87e5a866-a9fd-4e68-8925-2908e0aae386/thumb/",
    searchQuery: {
      fr: "etiqueteuse thermique bluetooth niimbot d110 blanc",
      en: "niimbot d110 white bluetooth thermal label maker",
    },
    bundleSlugs: ["pla-matte-filament-pack-3d-print", "tech-cable-travel-organizer-pouch"],
  },
  {
    slug: "gan-65w-3port-fast-charger-kit",
    title: {
      fr: "Chargeur Compact GaN 65W 3 Ports + Câble Tressé 100W",
      en: "65W GaN 3-Port Pocket Charger + 100W Braided USB-C Cable",
    },
    tagline: {
      fr: "Un seul bloc froid de 65W pour ordinateur, fer USB-C et liseuse",
      en: "One pocket brick powers your laptop, USB-C soldering iron & reader",
    },
    pitch: {
      fr: "Semi-conducteurs au nitrure de gallium (GaN) haute densité : remplace trois transformateurs encombrants par un cube mat compact dans votre trousse EDC.",
      en: "High-efficiency Gallium Nitride circuitry replaces three bulky adapters with one cool-running matte cube.",
    },
    whyWePicked: {
      fr: [
        "Alimente aussi bien un MacBook Pro qu'un fer à souder USB-C PD 65W",
        "Allège immédiatement le sac quotidien",
        "Valeur sûre UGREEN / Anker à tarif remisé",
      ],
      en: [
        "Powers both laptops and 65W USB-C PD maker tools",
        "Cuts travel pouch weight in half",
        "Proven daily carry workhorse under $40",
      ],
    },
    category: "edc",
    recipients: ["creator", "maker", "gift"],
    budgetTier: 50,
    prices: { EUR: 35.99, USD: 37.99, GBP: 32.99, CAD: 49.99 },
    listPrices: { EUR: 49.99, USD: 54.99, GBP: 44.99, CAD: 64.99 },
    dealPercent: 28,
    isDeal: true,
    rating: 4.8,
    reviewsLabel: "4.8 ★ (11,300+)",
    badgeEmoji: "🔌",
    imageUrl: "https://api.openverse.org/v1/images/5c1aa326-c277-4958-8f08-1891f548f4fd/thumb/",
    asins: { FR: "B091BRJSRN" },
    searchQuery: {
      fr: "chargeur gan 65w 3 ports usb c ugreen",
      en: "65w gan 3 port usb c charger",
    },
    bundleSlugs: ["tech-cable-travel-organizer-pouch", "compact-usbc-soldering-iron"],
  },
  {
    slug: "magsafe-slim-powerbank-10000",
    title: {
      fr: "Batterie Externe Magnétique 10 000 mAh avec Béquille Pliable",
      en: "Slim 10,000mAh Magnetic Wireless Power Bank with Kickstand",
    },
    tagline: {
      fr: "Énergie de secours sans câble ballant dans le train ou sur le terrain",
      en: "Cable-free backup power with fold-out stand for train & field days",
    },
    pitch: {
      fr: "Finition mate douce au toucher, alignement magnétique franc, port USB-C bidirectionnel 20W et pied repliable discret.",
      en: "Soft-touch matte shell, strong magnetic lock, 20W bidirectional USB-C port, and a flush fold-out stand.",
    },
    whyWePicked: {
      fr: [
        "Zéro câble qui dépasse de la poche en déplacement",
        "Capacité réelle de 10 000 mAh dans un format plat",
        "Excellente idée cadeau universelle sous 50 €",
      ],
      en: [
        "Zero dangling cords in transit",
        "True 10,000mAh capacity in a slim profile",
        "Reliable everyday carry staple under $50",
      ],
    },
    category: "edc",
    recipients: ["creator", "gift"],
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
      fr: "batterie externe magnetique magsafe 10000mah bequille anker",
      en: "magnetic magsafe power bank 10000mah kickstand",
    },
  },
  {
    slug: "tech-cable-travel-organizer-pouch",
    title: {
      fr: "Pochette EDC Structurée Organisateur d'Outils & Câbles",
      en: "Structured Water-Repellent EDC Tech & Tool Pouch",
    },
    tagline: {
      fr: "Tient debout ouverte sur l'établi comme dans un café",
      en: "Stands upright wide-open on workbenches, trains & café tables",
    },
    pitch: {
      fr: "Ouverture accordéon à soufflets, passants élastiques pour tournevis ou stylo, poches dédiées SSD/chargeur GaN et toile déperlante sobre.",
      en: "Origami gusseted opening keeps precision drivers, GaN chargers, SD cards, and cables visible at a glance.",
    },
    whyWePicked: {
      fr: [
        "Fini de fouiller au fond du sac à dos",
        "Accueille aussi bien un kit photo argentique qu'un kit câble/GaN",
        "Toile sobre sans logo tape-à-l'œil sous 25 €",
      ],
      en: [
        "Ends backpack cord digging instantly",
        "Works equally well as a 35mm film pouch or GaN tech kit",
        "Clean Minimalist canvas aesthetic under $25",
      ],
    },
    category: "edc",
    recipients: ["creator", "maker", "gift"],
    budgetTier: 25,
    prices: { EUR: 19.9, USD: 21.99, GBP: 18.99, CAD: 27.99 },
    rating: 4.8,
    reviewsLabel: "4.8 ★ (15,100+)",
    badgeEmoji: "🎒",
    imageUrl: "https://api.openverse.org/v1/images/170d0daf-e149-49d9-b016-2369959b2cda/thumb/",
    searchQuery: {
      fr: "trousse organisateur cables edc voyage sobre",
      en: "minimalist tech organizer pouch edc travel",
    },
    bundleSlugs: ["gan-65w-3port-fast-charger-kit", "electric-precision-screwdriver-kit"],
  },

  // ================= 6. SOMMEIL, CAFÉ & CALME =================
  {
    slug: "smart-sunrise-wake-up-alarm-clock",
    title: {
      fr: "Réveil Simulateur d'Aube Progressive & Sons Naturels",
      en: "Gradual Sunrise Simulation Wake-Up Light Alarm",
    },
    tagline: {
      fr: "Une aube ambrée de 30 minutes au lieu d'une alarme stridente",
      en: "A gentle 30-minute golden dawn instead of a jarring phone alarm",
    },
    pitch: {
      fr: "Passe graduellement du rouge d'aube à la lumière dorée du matin pour abaisser le cortisol au réveil et laisser définitivement votre téléphone hors de la chambre.",
      en: "Transitions smoothly from warm ember red to natural morning daylight—waking your circadian rhythm naturally without a phone nearby.",
    },
    whyWePicked: {
      fr: [
        "Transforme les réveils d'automne et d'hiver dans le noir",
        "Fait aussi office de veilleuse chaude pour la lecture du soir",
        "L'allié n°1 du sommeil réparateur sous 40 €",
      ],
      en: [
        "Game-changer for dark winter mornings",
        "Doubles as a warm dimmable bedside reading lamp",
        "Top sleep-hygiene upgrade under $45",
      ],
    },
    category: "calmhome",
    recipients: ["minimalist", "gift"],
    budgetTier: 50,
    prices: { EUR: 38.99, USD: 39.99, GBP: 34.99, CAD: 52.99 },
    listPrices: { EUR: 49.99, USD: 52.99, GBP: 44.99, CAD: 64.99 },
    dealPercent: 22,
    isDeal: true,
    isFavorite: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (11,400+)",
    badgeEmoji: "🌅",
    imageUrl: "https://api.openverse.org/v1/images/fcfebe50-0af4-45ad-970f-87ad14bfdbfb/thumb/",
    asins: { FR: "B0FJFM5YKN" },
    searchQuery: {
      fr: "reveil simulateur d aube lumiere naturelle",
      en: "sunrise alarm clock wake up light",
    },
    bundleSlugs: ["contoured-3d-sleep-mask", "white-noise-sound-machine"],
  },
  {
    slug: "white-noise-sound-machine",
    title: {
      fr: "Générateur Acoustique de Bruit Blanc & Pluie Douce",
      en: "Minimalist Acoustic White Noise & Rain Sound Machine",
    },
    tagline: {
      fr: "Masque la rumeur urbaine sans lancer d'application sur téléphone",
      en: "Masks city noise without keeping a phone beside your pillow",
    },
    pitch: {
      fr: "Enceinte dédiée en tissu chiné diffusant bruit brun, pluie continue ou souffle analogique régulier avec minuterie d'extinction douce.",
      en: "Dedicated fabric-wrapped acoustic unit delivering seamless brown noise, steady rain, and fan hum with fade-out timer.",
    },
    whyWePicked: {
      fr: [
        "Évite de dormir avec Spotify/YouTube ouvert à 30 cm de la tête",
        "Aucune boucle sonore artificielle audible",
        "Compact pour la table de nuit comme la valise",
      ],
      en: [
        "Replaces sleeping next to an active smartphone stream",
        "Seamless non-looping brown and white noise profiles",
        "Compact enough for both nightstands and travel",
      ],
    },
    category: "calmhome",
    recipients: ["minimalist", "gift"],
    budgetTier: 50,
    prices: { EUR: 29.99, USD: 29.99, GBP: 26.99, CAD: 39.99 },
    rating: 4.6,
    reviewsLabel: "4.6 ★ (8,100+)",
    badgeEmoji: "🌙",
    imageUrl: "https://api.openverse.org/v1/images/1eb7e571-5d6e-4dc8-9228-4db21a953128/thumb/",
    searchQuery: { fr: "machine bruit blanc sommeil adulte", en: "minimalist white noise machine sleep" },
    bundleSlugs: ["contoured-3d-sleep-mask", "smart-sunrise-wake-up-alarm-clock"],
  },
  {
    slug: "contoured-3d-sleep-mask",
    title: {
      fr: "Masque de Sommeil Ergonomique 3D 100 % Occultant",
      en: "Zero-Pressure Contoured 3D Blackout Sleep Mask",
    },
    tagline: {
      fr: "Obscurité complète sans aucune pression sur les cils",
      en: "Complete darkness with zero pressure on eyes or lashes",
    },
    pitch: {
      fr: "Cavités moulées respirantes à mémoire de forme et pont nasal étanche à la lumière : approfondit le sommeil paradoxal à la maison comme en train.",
      en: "Breathable memory-foam eye cups and a light-sealing nose baffle deliver pitch-black rest for side and back sleepers.",
    },
    whyWePicked: {
      fr: [
        "Accessoire numéro 1 du protocole « sleepmaxxing »",
        "Confortable même pour ceux qui dorment sur le côté",
        "Moins de 20 € pour une amélioration immédiate du repos",
      ],
      en: [
        "Cornerstone tool of modern sleep hygiene",
        "Low-profile side straps stay comfortable on pillows",
        "High-ROI wellness upgrade under $20",
      ],
    },
    category: "calmhome",
    recipients: ["minimalist", "gift"],
    budgetTier: 25,
    prices: { EUR: 19.99, USD: 19.99, GBP: 16.99, CAD: 26.99 },
    rating: 4.6,
    reviewsLabel: "4.6 ★ (21,000+)",
    badgeEmoji: "😴",
    imageUrl: "https://api.openverse.org/v1/images/6e266559-7c2b-4048-99c5-c4d5ac0b63a6/thumb/",
    searchQuery: { fr: "masque de sommeil 3d occultant memoire de forme", en: "contoured 3d blackout sleep mask" },
  },
  {
    slug: "digital-coffee-scale-timer",
    title: {
      fr: "Balance Café Filtre & Espresso 0,1 g Noir Mat avec Chronomètre",
      en: "Matte-Black 0.1g Pour-Over & Espresso Scale with Timer",
    },
    tagline: {
      fr: "La précision du rituel V60, Chemex et espresso chaque matin",
      en: "Precision morning ritual for V60 pour-overs, Chemex & espresso",
    },
    pitch: {
      fr: "Dalle monolithique noire mate à affichage LED caché au repos, précision au dixième de gramme, chronomètre d'infusion intégré et recharge USB-C.",
      en: "Monolithic matte-black slab with hidden LED digits, 0.1g sensitivity, auto-brew timer, and USB-C rechargeable battery.",
    },
    whyWePicked: {
      fr: [
        "Esthétique japonaise minimale façon café de spécialité",
        "Transforme la préparation du café en vrai rituel calme de 4 minutes",
        "4,8 ★ sur plus de 6 000 avis",
      ],
      en: [
        "Clean Japanese coffee-bar aesthetic on the counter",
        "Turns morning brewing into a calm 4-minute tactile ritual",
        "4.8★ rating across 6,000+ home baristas",
      ],
    },
    category: "calmhome",
    recipients: ["analoglover", "minimalist", "gift"],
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
      fr: "balance cafe precision 0.1g minuteur noir mat usb c",
      en: "matte black digital coffee scale 0.1g timer usb c",
    },
    bundleSlugs: ["double-wall-espresso-glasses", "milk-frother-handheld-usb"],
  },
  {
    slug: "double-wall-espresso-glasses",
    title: {
      fr: "Coffret de 4 Verres Espresso & Cortado Borosilicate Double Paroi",
      en: "Set of 4 Hand-Blown Double-Wall Borosilicate Espresso Glasses",
    },
    tagline: {
      fr: "Isolation thermique aérienne qui met en valeur la crema",
      en: "Suspended thermal insulation that showcases rich espresso crema",
    },
    pitch: {
      fr: "Verre borosilicate soufflé léger et résistant aux chocs thermiques : garde le café brûlant à cœur tout en restant tiède entre les doigts.",
      en: "Lightweight thermal-shock-resistant borosilicate keeps espresso hot inside while staying cool to hold.",
    },
    whyWePicked: {
      fr: [
        "Design pur sans logo criard, s'accorde avec le bois et le grès",
        "Passe au lave-vaisselle sans ternir",
        "Cadeau d'hôte irréprochable à moins de 20 €",
      ],
      en: [
        "Clean unbranded geometry pairs with oak and stoneware",
        "Dishwasher-safe borosilicate clarity",
        "Effortless under-$25 gift for coffee lovers",
      ],
    },
    category: "calmhome",
    recipients: ["analoglover", "gift"],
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
    bundleSlugs: ["digital-coffee-scale-timer", "milk-frother-handheld-usb"],
  },
  {
    slug: "milk-frother-handheld-usb",
    title: {
      fr: "Fouet Émulsionneur Matcha & Latte Rechargeable USB-C",
      en: "USB-C Rechargeable Matcha & Microfoam Whisk",
    },
    tagline: {
      fr: "Mousse veloutée pour matcha du soir ou flat white en 15 secondes",
      en: "Silky ceremonial matcha & oat-latte microfoam in 15 seconds",
    },
    pitch: {
      fr: "Fouet en acier inoxydable sur batterie lithium USB-C avec support vertical minimaliste : prépare matcha, hojicha et lait d'avoine moussé sans encombrer le plan de travail.",
      en: "Stainless double-ring whisk with USB-C battery and slim stand—whips lump-free matcha and oat microfoam.",
    },
    whyWePicked: {
      fr: [
        "Pour préparer le matcha en tasse grès visible dans notre scène Déconnexion",
        "Rechargeable en USB-C (zéro pile jetable)",
        "Moins de 13 € et utilisé chaque matin",
      ],
      en: [
        "Whips the exact stoneware cup of matcha seen in our Detox visual",
        "USB-C rechargeable—no AA batteries to swap",
        "Under $15 daily ritual favorite",
      ],
    },
    category: "calmhome",
    recipients: ["minimalist", "analoglover", "gift"],
    budgetTier: 15,
    prices: { EUR: 12.9, USD: 13.99, GBP: 11.99, CAD: 17.99 },
    listPrices: { EUR: 19.99, USD: 19.99, GBP: 16.99, CAD: 24.99 },
    dealPercent: 35,
    isDeal: true,
    rating: 4.7,
    reviewsLabel: "4.7 ★ (5,100+)",
    badgeEmoji: "🍵",
    imageUrl: "https://api.openverse.org/v1/images/e9ef3a9e-a0b5-4d82-a1ef-cbc8f90db90f/thumb/",
    asins: { FR: "B0F328Y3ZG" },
    searchQuery: {
      fr: "mousseur a lait matcha electrique usb c",
      en: "usb c rechargeable matcha milk frother",
    },
    bundleSlugs: ["double-wall-espresso-glasses", "digital-coffee-scale-timer"],
  },
  {
    slug: "smart-temperature-control-mug",
    title: {
      fr: "Tasse Céramique Mate à Température Régulée + Sous-Tasse",
      en: "Matte Ceramic Temperature-Control Desk Mug & Coaster",
    },
    tagline: {
      fr: "Maintient filtre ou thé à 57 °C exacts pendant vos sessions d'écriture",
      en: "Holds pour-over coffee or tea at 57°C throughout deep work",
    },
    pitch: {
      fr: "Revêtement céramique noir mat au toucher minéral (exactement dans l'esprit de notre bureau Setup IA) posé sur sa base chauffante discrète.",
      en: "Mineral-matte black ceramic mug paired with a low-profile warming coaster—keeps your cup hot through two-hour focus blocks.",
    },
    whyWePicked: {
      fr: [
        "Rappelle la tasse noire mate posée sur sous-verre bois de notre scène IA",
        "Fini le café refroidi oublié en pleine session de code ou lecture",
        "Superbe cadeau haut de gamme sous 100 €",
      ],
      en: [
        "Echoes the matte-black espresso cup in our AI Productivity Desk visual",
        "Ends lukewarm forgotten coffee during deep work",
        "Elevated studio gift under $100",
      ],
    },
    category: "calmhome",
    recipients: ["creator", "analoglover", "gift"],
    budgetTier: 100,
    prices: { EUR: 79.99, USD: 84.99, GBP: 74.99, CAD: 109.99 },
    listPrices: { EUR: 99.99, USD: 109.99, GBP: 89.99, CAD: 129.99 },
    dealPercent: 20,
    isDeal: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (4,200+)",
    badgeEmoji: "♨️",
    imageUrl: "https://api.openverse.org/v1/images/982b40d2-906a-4cfa-8591-6a5e5bd303d5/thumb/",
    searchQuery: {
      fr: "mug chauffant intelligent ceramique noir mat",
      en: "matte black smart temperature control coffee mug",
    },
  },
  {
    slug: "essential-oil-stone-diffuser",
    title: {
      fr: "Diffuseur Ultrasonique en Grès Céramique Mat Artisanal",
      en: "Handcrafted Matte Stoneware Ultrasonic Aroma Diffuser",
    },
    tagline: {
      fr: "Sculpture minérale silencieuse pour parfumer bureau ou chambre",
      en: "Sculptural stoneware vessel with whisper-quiet botanical mist",
    },
    pitch: {
      fr: "Dôme en céramique poreuse couleur craie/sable posé sur base discrète : diffuse cèdre, hinoki ou lavande sans ressembler à un appareil électronique.",
      en: "Chalk-matte stoneware cover diffuses cedarwood, hinoki, or lavender mist while looking like handmade pottery.",
    },
    whyWePicked: {
      fr: [
        "Texture céramique mate identique aux ateliers scandinaves",
        "Silencieux (< 24 dB) avec arrêt automatique",
        "Objet déco apaisant et durable",
      ],
      en: [
        "Tactile stoneware texture blends seamlessly with oak & linen",
        "Sub-24dB operation with automatic waterless shutoff",
        "Feels like boutique ceramic design rather than plastic",
      ],
    },
    category: "calmhome",
    recipients: ["minimalist", "gift"],
    budgetTier: 100,
    prices: { EUR: 64.9, USD: 69.99, GBP: 59.99, CAD: 89.99 },
    rating: 4.7,
    reviewsLabel: "4.7 ★ (3,100+)",
    badgeEmoji: "🌿",
    imageUrl: "https://api.openverse.org/v1/images/02f2c4c5-a936-4673-8dd2-c0497f60a34b/thumb/",
    searchQuery: {
      fr: "diffuseur huiles essentielles ceramique mate gres",
      en: "matte ceramic stoneware essential oil diffuser",
    },
    bundleSlugs: ["wax-sealed-soy-candle-amber-jar"],
  },
  {
    slug: "wax-sealed-soy-candle-amber-jar",
    title: {
      fr: "Bougie Apothicaire Cire de Soja Naturelle en Verre Ambré",
      en: "Apothecary Amber Glass Natural Soy Candle (Cedar & Fig)",
    },
    tagline: {
      fr: "45 heures de flamme propre aux notes boisées d'atelier",
      en: "45-hour clean cotton-wick burn with warm woody notes",
    },
    pitch: {
      fr: "Coulée en cire végétale sans paraffine dans un flacon d'apothicaire ambré réutilisable, mèche coton non blanchie et coffret kraft épuré.",
      en: "Hand-poured plant soy wax in a reusable amber apothecary jar with unbleached cotton wick and kraft box.",
    },
    whyWePicked: {
      fr: [
        "Signal olfactif idéal pour marquer la fin de la journée de travail",
        "Flacon ambré sobre qui s'intègre sur tout bureau ou étagère",
        "Valeur sûre prête à offrir à moins de 15 €",
      ],
      en: [
        "Evening ritual cue to close the laptop and unwind",
        "Minimalist apothecary jar suits every room",
        "Effortless gift under $15",
      ],
    },
    category: "calmhome",
    recipients: ["minimalist", "gift"],
    budgetTier: 15,
    prices: { EUR: 13.9, USD: 13.99, GBP: 12.5, CAD: 18.99 },
    rating: 4.7,
    reviewsLabel: "4.7 ★ (3,800+)",
    badgeEmoji: "🕯️",
    imageUrl: "https://api.openverse.org/v1/images/aa66ddcb-a00f-4ae2-821f-7efb4fe4d3ee/thumb/",
    asins: { FR: "B0HN4WGVBH" },
    searchQuery: {
      fr: "bougie cire de soja pot ambre bois de santal",
      en: "amber jar natural soy candle sandalwood cedar",
    },
  },
  {
    slug: "led-sunset-ambient-lamp",
    title: {
      fr: "Lampe Halo Lumière Dorée Orientable (Golden Hour 2200K)",
      en: "Warm Golden-Hour Optical Halo Ambient Lamp",
    },
    tagline: {
      fr: "Projette un rayon de soleil couchant chaud sur un mur en chaux",
      en: "Casts warm golden-hour sunlight across plaster & wood walls",
    },
    pitch: {
      fr: "Lentille optique en verre épais et fût aluminium orientable à variateur continu : recrée la lumière rasante de fin d'après-midi même en plein mois de janvier.",
      en: "Thick optical glass lens on a minimalist aluminum stem recreates soft late-afternoon sunbeams indoors.",
    },
    whyWePicked: {
      fr: [
        "Remplace les plafonniers blancs froids par un halo ambré reposant",
        "Intensité réglable pour coin lecture ou écoute vinyle",
        "Moins de 20 € en offre actuelle",
      ],
      en: [
        "Replaces harsh overhead lighting with calm golden warmth",
        "Stepless dimming for vinyl listening or reading corners",
        "Under $20 mood upgrade",
      ],
    },
    category: "calmhome",
    recipients: ["minimalist", "creator", "gift"],
    budgetTier: 25,
    prices: { EUR: 18.99, USD: 19.99, GBP: 16.99, CAD: 25.99 },
    listPrices: { EUR: 26.99, USD: 28.99, GBP: 23.99, CAD: 35.99 },
    dealPercent: 30,
    isDeal: true,
    rating: 4.6,
    reviewsLabel: "4.6 ★ (5,400+)",
    badgeEmoji: "☀️",
    imageUrl: "https://api.openverse.org/v1/images/31fa1e10-0bbc-43ea-97f8-f19f598fcb49/thumb/",
    asins: { FR: "B09P8HS8CK" },
    searchQuery: {
      fr: "lampe projecteur coucher de soleil lumiere chaude",
      en: "warm golden hour projection lamp dimmable",
    },
  },
  {
    slug: "sherpa-weighted-throw-blanket",
    title: {
      fr: "Plaid Texturé Ton Lin / Écru Ultra Doux (150 × 200 cm)",
      en: "Textured Oat & Linen-Tone Plush Throw Blanket (150 × 200 cm)",
    },
    tagline: {
      fr: "Chaleur enveloppante pour le fauteuil de lecture ou le lit",
      en: "Warm tactile layer for reading chairs and slow winter mornings",
    },
    pitch: {
      fr: "Grand format 150 × 200 cm aux tons naturels sable/écru : accompagne les soirées lecture avec Kindle ou livre papier loin du salon télévisé.",
      en: "Generous 150 × 200 cm throw in natural oat and sand tones—made for quiet reading nooks and winter evenings.",
    },
    whyWePicked: {
      fr: [
        "Teintes naturelles lin/avoine fidèles à l'esprit Kinfolk",
        "Lavable en machine sans perdre sa douceur",
        "Cadeau réconfortant sans erreur possible sous 35 €",
      ],
      en: [
        "Warm oat & sand palette fits calm Scandinavian interiors",
        "Machine-washable and anti-pilling",
        "Zero-guesswork housewarming gift under $40",
      ],
    },
    category: "calmhome",
    recipients: ["minimalist", "gift"],
    budgetTier: 50,
    prices: { EUR: 34.9, USD: 36.99, GBP: 29.99, CAD: 46.99 },
    rating: 4.8,
    reviewsLabel: "4.8 ★ (12,400+)",
    badgeEmoji: "🧶",
    imageUrl: "https://api.openverse.org/v1/images/60cbcaf0-7fa8-4ffd-8417-ae3cc7d79c22/thumb/",
    asins: { FR: "B0FK58HJQH" },
    searchQuery: {
      fr: "plaid beige ecru doux canape 150x200",
      en: "oatmeal beige textured throw blanket 150x200",
    },
    bundleSlugs: ["wax-sealed-soy-candle-amber-jar", "wooden-silent-analog-alarm-clock"],
  },
];

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GiftGuide {
  slug: string;
  emoji: string;
  coverImage?: string;
  eyebrow?: Record<Locale, string>;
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
    slug: "deconnexion-sans-ecran",
    emoji: "📵",
    coverImage: "/editorial/detox.jpg",
    eyebrow: { fr: "DOSSIER N°01 · SLOW TECH", en: "DOSSIER 01 · SLOW TECH" },
    title: {
      fr: "L'Art de la Déconnexion : 6 Objets pour Lâcher son Écran",
      en: "The Art of Unplugging: 6 Objects to Leave Screens Behind",
    },
    subtitle: {
      fr: "Réveil en bois massif, lampe de lecture ambrée, boîte détox, matcha & liseuse E-Ink",
      en: "Solid oak alarm clock, amber clip lamp, phone lock box, matcha & E-Ink reader",
    },
    intro: {
      fr: "Retrouver ses soirées ne demande pas plus de discipline, mais un meilleur environnement matériel. Voici exactement les objets de chevet et de bureau qui remplacent votre smartphone fonction par fonction.",
      en: "Reclaiming your evenings doesn't take superhuman willpower—it takes replacing your phone's functions with calm, single-purpose physical objects.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    faqs: {
      fr: [
        {
          question: "Par quel objet commencer pour ne plus prendre son téléphone au lit ?",
          answer:
            "Un vrai réveil analogique silencieux en bois posé sur la table de chevet + une lampe pince à lumière ambrée 1800K. Dès que votre téléphone ne sert plus de réveil, il peut charger dans l'entrée toute la nuit.",
        },
        {
          question: "Comment résister au réflexe d'ouvrir ses applis le soir ?",
          answer:
            "La boîte verrouillable à minuteur bloque physiquement le téléphone pendant 1 h ou 2 h tout en laissant passer un appel urgent.",
        },
      ],
      en: [
        {
          question: "What is the easiest first step to keep my phone out of the bedroom?",
          answer:
            "Put a silent wooden analog alarm clock and an 1800K amber reading light on your nightstand, and plug your phone charger in another room.",
        },
      ],
    },
    filter: {
      productSlugs: [
        "wooden-silent-analog-alarm-clock",
        "rechargeable-clip-book-reading-light",
        "milk-frother-handheld-usb",
        "phone-lock-box-digital-detox",
        "kindle-paperwhite-e-reader",
        "visual-pomodoro-desk-timer",
        "wax-sealed-soy-candle-amber-jar",
      ],
    },
  },
  {
    slug: "impression-3d-debutant",
    emoji: "🖨️",
    coverImage: "/editorial/3dprint.jpg",
    eyebrow: { fr: "DOSSIER N°02 · ATELIER MAKER", en: "DOSSIER 02 · MAKER STUDIO" },
    title: {
      fr: "Impression 3D Débutant : Le Kit Malin pour Bien Démarrer",
      en: "Beginner 3D Printing: The Smart Starter Kit",
    },
    subtitle: {
      fr: "Bambu Lab A1 Mini, bobines PLA mat architecturales, pied à coulisse & outils finition",
      en: "Bambu Lab A1 Mini, architectural matte PLA spools, digital calipers & finishing tools",
    },
    intro: {
      fr: "Fini les machines capricieuses réservées aux ingénieurs : les nouvelles imprimantes auto-calibrées et les filaments PLA mats couleur argile ou sauge permettent d'imprimer des pièces dignes d'un studio de design dès le premier week-end.",
      en: "Modern auto-calibrating printers paired with terracotta and sage matte PLA let complete beginners print studio-quality objects and functional repairs on day one.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    faqs: {
      fr: [
        {
          question: "Quelle imprimante 3D choisir quand on n'y connaît rien ?",
          answer:
            "La Bambu Lab A1 Mini réalise automatiquement le nivellement et la calibration des vibrations en 15 minutes. Pour un plateau plus large à petit budget, la Creality Ender 3 V3 SE est l'alternative idéale.",
        },
        {
          question: "Comment obtenir un rendu mat céramique comme sur la photo ?",
          answer:
            "Utilisez du filament PLA Mat (terracotta, vert sauge, beige sable) plutôt que du PLA standard brillant, et gardez vos bobines au sec dans un sécheur de filament.",
        },
      ],
      en: [
        {
          question: "How do I get a ceramic-like finish instead of shiny plastic?",
          answer:
            "Choose Matte PLA filament in muted earth tones (terracotta, olive, cream) and keep spools dry in a regulated filament dryer box.",
        },
      ],
    },
    filter: {
      productSlugs: [
        "bambu-lab-a1-mini-3d-printer",
        "pla-matte-filament-pack-3d-print",
        "digital-caliper-stainless-150mm",
        "deburring-tool-3d-print-finishing-kit",
        "filament-dryer-box-3d-printing",
        "creality-ender-3-v3-se-3d-printer",
        "electric-precision-screwdriver-kit",
      ],
    },
  },
  {
    slug: "setup-ia-productivite",
    emoji: "🎛️",
    coverImage: "/editorial/aidesk.jpg",
    eyebrow: { fr: "DOSSIER N°03 · BUREAU 2026", en: "DOSSIER 03 · 2026 WORKSPACE" },
    title: {
      fr: "Setup IA & Productivité : Les Meilleurs Outils Bureau 2026",
      en: "AI & Productivity Setup: Best Desk Hardware for 2026",
    },
    subtitle: {
      fr: "Micro dynamique dictée IA, pavé macro à molette, clavier 75 %, barre LED & support alu",
      en: "Dynamic voice-prompting mic, macro pad, 75% keyboard, glare-free bar & aluminum stand",
    },
    intro: {
      fr: "Travailler vite avec l'IA passe par le matériel : un micro studio pour dicter ses instructions à la voix, un pavé mécanique dédié aux raccourcis et un poste sobre baigné d'une lumière chaude sans reflet.",
      en: "High-leverage AI workflows thrive on tactile hardware: a studio mic for rapid voice prompting, physical macro keys, and warm glare-free lighting.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    faqs: {
      fr: [
        {
          question: "Pourquoi un micro de bureau fait-il gagner autant de temps avec l'IA ?",
          answer:
            "On parle naturellement à 150 mots/minute contre 45 mots/minute au clavier : dicter le contexte complet à un agent IA est 3× plus rapide et beaucoup plus précis.",
        },
      ],
      en: [
        {
          question: "Why add a dedicated studio mic to an AI desk setup?",
          answer:
            "Speaking context at 150 words per minute beats typing at 45 WPM—making voice dictation the fastest way to brief AI tools.",
        },
      ],
    },
    filter: {
      productSlugs: [
        "studio-usb-microphone-ai-voice",
        "programmable-macro-pad-ai-shortcuts",
        "mechanical-keyboard-wireless-75",
        "led-monitor-light-bar",
        "foldable-aluminum-laptop-stand",
        "wool-felt-desk-mat",
        "smart-temperature-control-mug",
      ],
    },
  },
  {
    slug: "dumbphones-slow-tech",
    emoji: "📟",
    coverImage: "/editorial/detox.jpg",
    eyebrow: { fr: "DOSSIER N°04 · MINIMALISME", en: "DOSSIER 04 · MINIMALISM" },
    title: {
      fr: "Dumbphones & Slow Tech : Vivre Mieux avec Moins d'Écran",
      en: "Dumbphones & Slow Tech: Live Better with Less Screen",
    },
    subtitle: {
      fr: "Nokia 2660 Flip, Nokia 3210 4G, montre Casio rétro, baladeur FLAC & liseuse",
      en: "Nokia 2660 Flip, Nokia 3210 4G, Casio watch, offline FLAC player & Kindle",
    },
    intro: {
      fr: "Passer au dumbphone le week-end (ou à plein temps) devient simple lorsqu'on sépare les usages : un téléphone 4G pour les appels, une montre légère pour l'heure et un baladeur dédié pour la musique.",
      en: "Unbundling your smartphone into calm single-purpose tools—a 4G flip phone, a 21g wrist watch, an E-Ink reader, and an offline audio player.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    faqs: {
      fr: [
        {
          question: "Comment écouter sa musique ou ses podcasts avec un dumbphone ?",
          answer:
            "Associez votre Nokia 4G à un petit baladeur Hi-Fi déconnecté sur carte microSD : vous gardez vos écouteurs Bluetooth ou filaires sans aucune tentation d'applis.",
        },
      ],
      en: [
        {
          question: "How do I listen to music or podcasts when using a dumbphone?",
          answer:
            "Pair your 4G feature phone with a pocket offline Hi-Fi player—keeping Bluetooth and wired audio with zero social feeds.",
        },
      ],
    },
    filter: {
      productSlugs: [
        "nokia-2660-flip-dumbphone",
        "nokia-3210-4g-dumbphone",
        "casio-retro-minimalist-watch",
        "offline-hifi-mp3-music-player",
        "kindle-paperwhite-e-reader",
        "phone-lock-box-digital-detox",
      ],
    },
  },
  {
    slug: "photo-argentique-instantane",
    emoji: "🎞️",
    coverImage: "/editorial/analog.svg",
    eyebrow: { fr: "DOSSIER N°05 · ANALOGIQUE", en: "DOSSIER 05 · ANALOG REVIVAL" },
    title: {
      fr: "Photo Argentique & Instantanée : Le Grand Retour du Grain",
      en: "35mm Film & Instant Photography: The Tactile Revival",
    },
    subtitle: {
      fr: "Kodak Ektar H35 demi-format, pellicule Kodak Gold 200, Instax Mini 12 & ZINK",
      en: "Kodak Ektar H35 half-frame, Kodak Gold 200 film, Instax Mini 12 & ZINK prints",
    },
    intro: {
      fr: "Photographier sans vérifier un écran après chaque déclenchement change complètement le regard. Voici le matériel simple et abordable pour retrouver de vraies photos papier.",
      en: "Shooting without checking an LCD screen after every frame keeps you present in the moment. Here is the easiest kit to start shooting film.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: {
      productSlugs: [
        "kodak-ektar-h35-half-frame-camera",
        "kodak-gold-200-film-roll",
        "instax-mini-12-instant-camera",
        "portable-photo-printer-pocket",
      ],
    },
  },
  {
    slug: "edc-reparation-diy",
    emoji: "🪛",
    coverImage: "/editorial/edc.svg",
    eyebrow: { fr: "DOSSIER N°06 · ÉTABLI & EDC", en: "DOSSIER 06 · WORKBENCH & EDC" },
    title: {
      fr: "Atelier EDC & Réparation : Les Outils Design Qui Durent",
      en: "EDC & Home Repair: Industrial-Design Tools Built to Last",
    },
    subtitle: {
      fr: "Tournevis électrique précision S2, fer USB-C 65W OLED, étiqueteuse & chargeur GaN",
      en: "48-bit electric precision driver, 65W OLED soldering pen, label maker & GaN",
    },
    intro: {
      fr: "Réparer un appareil, visser un assemblage imprimé en 3D ou étiqueter proprement ses tiroirs : cinq outils compacts en aluminium et acier trempé qui tiennent dans une seule trousse.",
      en: "Compact anodized tools that turn a single desk drawer into a capable electronics and household repair studio.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: {
      productSlugs: [
        "electric-precision-screwdriver-kit",
        "compact-usbc-soldering-iron",
        "bluetooth-thermal-label-maker",
        "gan-65w-3port-fast-charger-kit",
        "digital-caliper-stainless-150mm",
        "tech-cable-travel-organizer-pouch",
      ],
    },
  },
  {
    slug: "audio-retro-vinyle",
    emoji: "💿",
    coverImage: "/editorial/analog.svg",
    eyebrow: { fr: "DOSSIER N°07 · ÉCOUTE PURE", en: "DOSSIER 07 · INTENTIONAL AUDIO" },
    title: {
      fr: "Audio Rétro, Vinyle & Musique Sans Algorithme",
      en: "Vinyl, Walnut Radio & Algorithm-Free Listening",
    },
    subtitle: {
      fr: "Platine Audio-Technica AT-LP60X, radio FM bois de noyer & baladeur Hi-Fi",
      en: "Audio-Technica AT-LP60X turntable, walnut FM radio & dedicated FLAC player",
    },
    intro: {
      fr: "Poser un 33 tours ou tourner une vraie molette FM en bois redonne à la musique toute sa présence dans une pièce, loin des playlists automatiques.",
      en: "Drop the needle on a full LP or tune a walnut analog radio dial—music without notifications or autoplay.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: {
      productSlugs: [
        "audio-technica-lp60x-turntable",
        "retro-wood-bluetooth-fm-radio",
        "offline-hifi-mp3-music-player",
        "nokia-3210-4g-dumbphone",
      ],
    },
  },
  {
    slug: "mieux-dormir-sleepmaxxing",
    emoji: "🌙",
    coverImage: "/editorial/calmhome.svg",
    eyebrow: { fr: "DOSSIER N°08 · SOMMEIL", en: "DOSSIER 08 · SLEEP HYGIENE" },
    title: {
      fr: "Rituel du Soir & Sleepmaxxing : Dormir Loin des Écrans",
      en: "Evening Ritual & Sleepmaxxing: Screen-Free Rest",
    },
    subtitle: {
      fr: "Simulateur d'aube, réveil bois silencieux, bruit blanc, masque 3D & liseuse",
      en: "Sunrise wake-up light, silent oak clock, brown noise, 3D mask & amber light",
    },
    intro: {
      fr: "Protéger la dernière heure avant le coucher et la première demi-heure du matin : six objets apaisants testés pour un sommeil profond.",
      en: "Protect the last hour of night and the first 30 minutes of morning with calm, blue-light-free bedside hardware.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: {
      productSlugs: [
        "smart-sunrise-wake-up-alarm-clock",
        "wooden-silent-analog-alarm-clock",
        "white-noise-sound-machine",
        "contoured-3d-sleep-mask",
        "rechargeable-clip-book-reading-light",
        "sherpa-weighted-throw-blanket",
      ],
    },
  },
  {
    slug: "coffee-kitchen-lover-gifts",
    emoji: "☕",
    coverImage: "/editorial/calmhome.svg",
    eyebrow: { fr: "DOSSIER N°09 · RITUEL CAFÉ", en: "DOSSIER 09 · MORNING BREW" },
    title: {
      fr: "Coin Café de Spécialité & Matcha : Les Essentiels Sobres",
      en: "Specialty Pour-Over Coffee & Matcha Ritual Essentials",
    },
    subtitle: {
      fr: "Balance 0,1 g noire mate, verres borosilicate double paroi, fouet matcha & mug régulé",
      en: "Matte 0.1g brew scale, double-wall borosilicate glasses, USB-C whisk & warm mug",
    },
    intro: {
      fr: "Quatre pièces précises et durables qui transforment le premier café ou matcha de la journée en rituel calme avant d'ouvrir l'ordinateur.",
      en: "Four tactile tools that elevate morning espresso, V60 pour-overs, and ceremonial matcha before opening a screen.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: {
      productSlugs: [
        "digital-coffee-scale-timer",
        "double-wall-espresso-glasses",
        "milk-frother-handheld-usb",
        "smart-temperature-control-mug",
        "retro-wood-bluetooth-fm-radio",
      ],
    },
  },
  // Legacy SEO / Pinterest-compatible slugs kept live & curated with on-brand objects:
  {
    slug: "wfh-desk-setup-upgrades",
    emoji: "💻",
    coverImage: "/editorial/aidesk.jpg",
    eyebrow: { fr: "ARCHITECTURE DE BUREAU", en: "WORKSPACE ARCHITECTURE" },
    title: {
      fr: "Bureau Minimaliste & Télétravail : Les Essentiels Durables",
      en: "Minimalist Desk & WFH Hardware Upgrades",
    },
    subtitle: {
      fr: "Éclairage asymétrique, aluminium brossé, feutrine de laine et frappe feutrée",
      en: "Asymmetric lighting, brushed aluminum, wool felt, and muted acoustics",
    },
    intro: {
      fr: "Une sélection rigoureuse d'accessoires sobres pour travailler confortablement sans encombrer le regard.",
      en: "Clean, durable workspace upgrades from $10 cable anchors to gasket mechanical keyboards.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: { category: "aidesk" },
  },
  {
    slug: "secret-santa-under-15",
    emoji: "🎁",
    eyebrow: { fr: "BUDGET ≤ 15 €", en: "UNDER $15" },
    title: {
      fr: "Petites Pièces Utiles & Design à Moins de 15 €",
      en: "Tactile Everyday Essentials Under $15",
    },
    subtitle: {
      fr: "Pellicule Kodak Gold, lampe ambrée, bougie apothicaire, ancres câbles & outils 3D",
      en: "Kodak Gold film, amber book light, apothecary soy candle, cable anchors & 3D tools",
    },
    intro: {
      fr: "Zéro babiole jetable : uniquement des petits objets bien dessinés qui servent tous les jours à moins de 15 €.",
      en: "Zero novelty clutter—thoughtful, daily-use objects under $15.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: { maxBudget: 15 },
  },
  {
    slug: "cozy-home-housewarming",
    emoji: "🕯️",
    coverImage: "/editorial/calmhome.svg",
    eyebrow: { fr: "INTÉRIEUR CALME", en: "CALM INTERIORS" },
    title: {
      fr: "Intérieur Calme, Lumière Chaude & Grès Artisanal",
      en: "Calm Interiors: Warm Light, Stoneware & Natural Textures",
    },
    subtitle: {
      fr: "Diffuseur en grès mat, bougie ambrée, lumière dorée 2200K et plaid ton lin",
      en: "Matte stoneware diffuser, apothecary candle, golden-hour lamp & oat throw",
    },
    intro: {
      fr: "Des matières minérales et des lumières chaudes pour apaiser une pièce dès la tombée du jour.",
      en: "Natural textures and warm 2200K lighting to soften any living space.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: { category: "calmhome" },
  },
  {
    slug: "gadgets-tech-moins-25",
    emoji: "📐",
    eyebrow: { fr: "BUDGET ≤ 25 €", en: "UNDER $25" },
    title: {
      fr: "Outils & Objets Intelligents à Moins de 25 €",
      en: "Smart Studio & Maker Objects Under $25",
    },
    subtitle: {
      fr: "Montre Casio, réveil bois, pied à coulisse, PLA mat, étiqueteuse & support PC",
      en: "Casio watch, oak alarm clock, digital caliper, matte PLA, label maker & stand",
    },
    intro: {
      fr: "Nos meilleures trouvailles sous la barre des 25 € à travers l'atelier 3D, le bureau et la déconnexion.",
      en: "Our highest-utility picks under $25 across 3D making, slow tech, and desk ergonomics.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: { maxBudget: 25 },
  },
  {
    slug: "cadeaux-noel-moins-50",
    emoji: "✨",
    eyebrow: { fr: "SÉLECTION ≤ 50 €", en: "UNDER $50" },
    title: {
      fr: "Les Belles Pièces Utiles à Moins de 50 €",
      en: "Standout Intentional Gifts Under $50",
    },
    subtitle: {
      fr: "Tournevis alu 48 embouts, barre LED, boîte détox, balance café 0,1 g & radio noyer",
      en: "Aluminum precision driver, monitor bar, detox box, 0.1g brew scale & walnut radio",
    },
    intro: {
      fr: "La tranche 25–50 € réunit nos pièces au meilleur rapport qualité de fabrication / prix.",
      en: "The $25–$50 sweet spot where industrial design meets everyday utility.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: { maxBudget: 50 },
  },
  {
    slug: "cadeaux-voyage-pratique",
    emoji: "🎒",
    coverImage: "/editorial/edc.svg",
    eyebrow: { fr: "NOMADE & TRAIN", en: "NOMAD & TRANSIT" },
    title: {
      fr: "Sac Nomade Minimaliste : Énergie, Lecture & Organisation",
      en: "Minimalist Transit Kit: Power, E-Ink & Organization",
    },
    subtitle: {
      fr: "Chargeur GaN 65W, batterie magnétique, pochette EDC, montre Casio & lampe pince",
      en: "65W GaN charger, magnetic power bank, EDC pouch, Casio watch & book light",
    },
    intro: {
      fr: "Voyager léger avec des outils compacts et fiables, sans nœuds de câbles au fond du sac.",
      en: "Compact, dependable carry essentials for train rides and studio travel.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: {
      productSlugs: [
        "tech-cable-travel-organizer-pouch",
        "gan-65w-3port-fast-charger-kit",
        "magsafe-slim-powerbank-10000",
        "rechargeable-clip-book-reading-light",
        "contoured-3d-sleep-mask",
        "casio-retro-minimalist-watch",
      ],
    },
  },
  {
    slug: "cadeaux-homme-moins-25",
    emoji: "⌚",
    eyebrow: { fr: "IDÉES SOBRES ≤ 25 €", en: "ESSENTIALS ≤ $25" },
    title: {
      fr: "Idées Cadeaux Atelier, Café & EDC à Moins de 25 €",
      en: "Workshop, Coffee & EDC Picks Under $25",
    },
    subtitle: {
      fr: "Montre Casio F-91W, pied à coulisse inox, verres espresso & pochette EDC",
      en: "Casio watch, stainless caliper, double-wall espresso glasses & EDC pouch",
    },
    intro: {
      fr: "Des classiques sobres et durables sous 25 € pour amateurs de beaux outils et de bon café.",
      en: "Timeless under-$25 tools for makers, coffee drinkers, and minimalists.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: {
      productSlugs: [
        "casio-retro-minimalist-watch",
        "digital-caliper-stainless-150mm",
        "double-wall-espresso-glasses",
        "tech-cable-travel-organizer-pouch",
        "foldable-aluminum-laptop-stand",
        "pla-matte-filament-pack-3d-print",
      ],
    },
  },
  {
    slug: "cadeaux-femme-moins-25",
    emoji: "🍵",
    eyebrow: { fr: "RITUELS ≤ 25 €", en: "RITUALS ≤ $25" },
    title: {
      fr: "Lecture, Matcha & Lumière Douce à Moins de 25 €",
      en: "Reading, Matcha & Warm Light Picks Under $25",
    },
    subtitle: {
      fr: "Réveil bois silencieux, fouet matcha USB-C, lampe ambrée & bougie apothicaire",
      en: "Silent oak clock, USB-C matcha whisk, amber book light & apothecary candle",
    },
    intro: {
      fr: "De belles attentions tactiles et apaisantes à moins de 25 €.",
      en: "Warm, gift-ready objects under $25 for evening rituals and slow mornings.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: {
      productSlugs: [
        "wooden-silent-analog-alarm-clock",
        "milk-frother-handheld-usb",
        "rechargeable-clip-book-reading-light",
        "wax-sealed-soy-candle-amber-jar",
        "led-sunset-ambient-lamp",
        "kodak-gold-200-film-roll",
      ],
    },
  },
  {
    slug: "cadeaux-bien-etre-hiver",
    emoji: "🌅",
    eyebrow: { fr: "SAISON FROIDE", en: "WINTER RITUALS" },
    title: {
      fr: "Lumière d'Aube & Rituels Calmes pour l'Hiver",
      en: "Dawn Light & Calm Winter Home Rituals",
    },
    subtitle: {
      fr: "Simulateur d'aube, diffuseur grès, plaid ton lin, bougie soja & lecture chaude",
      en: "Sunrise wake-up light, stoneware diffuser, oat throw & soy candle",
    },
    intro: {
      fr: "Apprivoiser les matinées sombres et les longues soirées d'hiver sans surconsommer d'écrans.",
      en: "Bring natural dawn light and tactile warmth to short winter days.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: {
      productSlugs: [
        "smart-sunrise-wake-up-alarm-clock",
        "essential-oil-stone-diffuser",
        "sherpa-weighted-throw-blanket",
        "wax-sealed-soy-candle-amber-jar",
        "led-sunset-ambient-lamp",
        "rechargeable-clip-book-reading-light",
      ],
    },
  },
  {
    slug: "screen-free-kids-gifts",
    emoji: "🚀",
    eyebrow: { fr: "CRÉATION SANS ÉCRAN", en: "SCREEN-FREE MAKING" },
    title: {
      fr: "Construction, Photo Instantanée & Découverte 3D Sans Écran",
      en: "Hands-On Building, Instant Film & Starter 3D Making",
    },
    subtitle: {
      fr: "Maquette LEGO Espace, Instax Mini 12, minuteur visuel & Bambu Lab A1 Mini",
      en: "LEGO Space Astronaut, Instax Mini 12, visual timer & Bambu Lab A1 Mini",
    },
    intro: {
      fr: "Encourager la fabrication concrète, la patience et la curiosité technique chez les jeunes comme les grands.",
      en: "Spark real-world building, photography, and 3D design curiosity.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: {
      productSlugs: [
        "lego-creator-3in1-space-astronaut",
        "instax-mini-12-instant-camera",
        "visual-pomodoro-desk-timer",
        "bambu-lab-a1-mini-3d-printer",
        "pla-matte-filament-pack-3d-print",
      ],
    },
  },
  {
    slug: "pet-lovers-gift-guide",
    emoji: "🏡",
    eyebrow: { fr: "MAISON APAISÉE", en: "CALM HOME" },
    title: {
      fr: "Maison Sereine : Silence, Organisation & Rituels Simples",
      en: "Calm Home: Quiet Routines & Intentional Organization",
    },
    subtitle: {
      fr: "Bruit blanc acoustique, étiqueteuse sans encre, bougie apothicaire & radio bois",
      en: "Acoustic sound machine, inkless label maker, soy candle & walnut radio",
    },
    intro: {
      fr: "Des objets discrets et durables pour une maison mieux rangée, plus calme et plus chaleureuse.",
      en: "Quiet, practical home pieces for an organized and peaceful living space.",
    },
    accentBg: "from-[#EDE8DD] to-[#F6F3EC]",
    filter: {
      productSlugs: [
        "white-noise-sound-machine",
        "bluetooth-thermal-label-maker",
        "retro-wood-bluetooth-fm-radio",
        "wax-sealed-soy-candle-amber-jar",
        "sherpa-weighted-throw-blanket",
      ],
    },
  },
];

export function getGuideProducts(guide: GiftGuide): Product[] {
  if (guide.filter.productSlugs) {
    return guide.filter.productSlugs
      .map((slug) => PRODUCTS.find((p) => p.slug === slug))
      .filter((p): p is Product => Boolean(p));
  }
  return PRODUCTS.filter((p) => {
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
