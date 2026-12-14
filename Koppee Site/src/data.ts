/**
 * Centralized brand configuration, catalog, and editorial content for KOPPEE.
 * Edit prices (in INR / ₹), Pune address details, or copy from this single file.
 */

export const BRAND = {
  name: "KOPPEE",
  tagline: "Coffee, elevated to art",
  established: 2016,
  currency: "INR",
  currencySymbol: "₹",
  freeShippingThreshold: 1500,
  email: "hello@koppee.coffee",
  address: "Lane 7, Koregaon Park, Pune, Maharashtra 411001, India",
  shortAddress: "Koregaon Park, Pune, India",
  city: "Pune, India",
  hours: "Mon–Sat, 8:00–20:00 IST",
  mapsUrl: "https://maps.google.com/?q=Koregaon+Park,+Pune,+Maharashtra+411001,+India",
  socials: [
    { name: "Instagram", href: "https://instagram.com", id: "instagram" },
    { name: "X (Twitter)", href: "https://x.com", id: "x" },
    { name: "YouTube", href: "https://youtube.com", id: "youtube" },
    { name: "LinkedIn", href: "https://linkedin.com", id: "linkedin" },
  ] as const,
} as const;

export type ImageAsset = {
  src: string;
  srcSet: string;
  alt: string;
};

function pexels(id: number, alt: string, defaultWidth = 960): ImageAsset {
  const base = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb`;
  return {
    src: `${base}&w=${defaultWidth}`,
    srcSet: `${base}&w=480 480w, ${base}&w=800 800w, ${base}&w=1200 1200w`,
    alt,
  };
}

export const IMG = {
  heroMain: pexels(11069891, "Rich freshly pulled KOPPEE espresso in a clear glass on dark wood", 1080),
  heroCup: pexels(13240964, "Artisanal dark ceramic cup with velvety latte art on timber"),
  beansHand: pexels(5171112, "Hands holding freshly dark-roasted specialty coffee beans"),
  beansPour: pexels(7657846, "Roasted whole coffee beans poured in warm studio light"),
  grinder: pexels(7487360, "Barista pouring fresh coffee beans into a precision grinder"),
  latteArt: pexels(37014534, "Barista pouring silky microfoam into an espresso cup"),
  frenchPress: pexels(16444384, "Steaming coffee poured from a French press into a rustic cup"),
  espresso1: pexels(9052283, "Golden espresso crema extracting into a shot glass"),
  espresso2: pexels(18272580, "Close-up of espresso brewing under a matte coffee machine"),
  espresso3: pexels(302898, "Barista crafting a precision espresso extraction"),
  espresso4: pexels(7162906, "Fresh espresso shot drawn on a commercial espresso bar"),
  farm1: pexels(30717831, "High-altitude hillside coffee plantation in morning daylight"),
  farm2: pexels(34612102, "Hand picking ripe crimson coffee cherries from the branch"),
  farm3: pexels(30717830, "Farmer carefully selecting ripe coffee cherries under canopy"),
  cafe1: pexels(7401892, "Minimalist warm-wood specialty coffee tasting room"),
  goldCup: pexels(15757540, "Top-down view of specialty coffee served with a brushed gold spoon"),
  darkCup: pexels(27297703, "Minimalist dark ceramic coffee cup in moody ambient lighting"),
  choc: pexels(34441699, "Rich dark coffee and cacao notes captured mid-pour"),
  beansHand2: pexels(7125704, "Freshly roasted beans poured from a kraft bag into an open palm"),
} as const;

export const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Collection", href: "#collection" },
  { label: "Journey", href: "#journey" },
  { label: "Shop", href: "#shop" },
  { label: "Gallery", href: "#gallery" },
] as const;

export const CATEGORIES = ["All", "Espresso", "Filter", "Blends", "Cold Brew"] as const;
export type CoffeeCategory = (typeof CATEGORIES)[number];

export const GRIND_OPTIONS = [
  "Whole Bean",
  "Espresso",
  "Pour Over / V60",
  "French Press",
  "South Indian Filter",
] as const;
export type GrindOption = (typeof GRIND_OPTIONS)[number];

export type Coffee = {
  id: number;
  name: string;
  origin: string;
  notes: string[];
  roast: "Light" | "Medium" | "Medium-Dark" | "Dark";
  roastLevel: 1 | 2 | 3 | 4 | 5;
  /** Price in Indian Rupees (INR / ₹) */
  price: number;
  weight: string;
  altitude: string;
  process: string;
  description: string;
  brewGuide: string;
  img: ImageAsset;
  tag?: string;
  category: Exclude<CoffeeCategory, "All">;
};

export const COFFEES: Coffee[] = [
  {
    id: 1,
    name: "Midnight Reserve",
    origin: "Huila, Colombia",
    notes: ["Dark Chocolate", "Black Cherry", "Smoked Cedar"],
    roast: "Dark",
    roastLevel: 5,
    price: 1450,
    weight: "250g",
    altitude: "1,850 m",
    process: "Washed",
    description:
      "Our flagship espresso lot. Syrupy body, bittersweet 72% cacao depth, and a lingering black-cherry finish that holds effortlessly neat or with milk.",
    brewGuide: "18g in · 38g out · 92°C · 28 sec",
    img: IMG.heroMain,
    tag: "Signature",
    category: "Espresso",
  },
  {
    id: 2,
    name: "Golden Hour",
    origin: "Yirgacheffe, Ethiopia",
    notes: ["Bergamot", "Apricot", "Honey"],
    roast: "Light",
    roastLevel: 2,
    price: 1650,
    weight: "250g",
    altitude: "2,100 m",
    process: "Washed Heirloom",
    description:
      "Luminous and tea-like. Delicate Earl Grey aromatics unfold into sun-ripened apricot and golden wildflower honey as the cup cools.",
    brewGuide: "15g coffee · 250ml water · 94°C · 2:45 V60",
    img: IMG.goldCup,
    tag: "Single Origin",
    category: "Filter",
  },
  {
    id: 3,
    name: "Velvet Noir",
    origin: "Antigua, Guatemala",
    notes: ["Cacao", "Toffee", "Fig"],
    roast: "Medium",
    roastLevel: 3,
    price: 1290,
    weight: "250g",
    altitude: "1,650 m",
    process: "Honey Process",
    description:
      "Grown in mineral-rich volcanic valleys, Velvet Noir balances velvety butterscotch sweetness with roasted cacao nibs and dried fig.",
    brewGuide: "18g in · 40g out · 93°C · 27 sec",
    img: IMG.darkCup,
    category: "Espresso",
  },
  {
    id: 4,
    name: "Emerald Dawn",
    origin: "Tarrazú, Costa Rica",
    notes: ["Green Apple", "Jasmine", "Almond"],
    roast: "Light",
    roastLevel: 2,
    price: 1550,
    weight: "250g",
    altitude: "1,900 m",
    process: "White Honey",
    description:
      "Crisp, poised, and extraordinarily clean. Sparkling orchard-apple brightness settles into fragrant jasmine blossom and toasted marzipan.",
    brewGuide: "16g coffee · 250ml water · 93°C · 3:00 Pour Over",
    img: IMG.espresso1,
    category: "Filter",
  },
  {
    id: 5,
    name: "Ember & Oak",
    origin: "Guji, Ethiopia",
    notes: ["Toasted Hazelnut", "Plum", "Spice"],
    roast: "Medium-Dark",
    roastLevel: 4,
    price: 1490,
    weight: "250g",
    altitude: "2,050 m",
    process: "Natural",
    description:
      "A small-lot seasonal release dried slowly on raised beds. Ripe dark plum and warm baking spice wrapped in roasted hazelnut crema.",
    brewGuide: "18.5g in · 37g out · 92°C · 29 sec",
    img: IMG.espresso2,
    tag: "Limited",
    category: "Espresso",
  },
  {
    id: 6,
    name: "Silent Forest",
    origin: "Nyeri, Kenya",
    notes: ["Blackcurrant", "Grapefruit", "Brown Sugar"],
    roast: "Medium",
    roastLevel: 3,
    price: 1750,
    weight: "250g",
    altitude: "1,950 m",
    process: "Double Washed",
    description:
      "Vibrant, expressive, and layered. Juicy blackcurrant and ruby grapefruit clarity anchored by a silky caramelized brown-sugar finish.",
    brewGuide: "15g coffee · 240ml water · 94°C · 2:50 V60",
    img: IMG.latteArt,
    category: "Filter",
  },
];

export const PRODUCTS: Coffee[] = [
  ...COFFEES,
  {
    id: 7,
    name: "Heritage Blend No. 9",
    origin: "Brazil × Colombia",
    notes: ["Caramel", "Walnut", "Milk Chocolate"],
    roast: "Medium",
    roastLevel: 3,
    price: 1090,
    weight: "250g",
    altitude: "1,400–1,750 m",
    process: "Natural & Washed",
    description:
      "Our comforting daily ritual. Crafted to shine equally in an espresso machine, moka pot, French press, or traditional South Indian filter.",
    brewGuide: "1:15 ratio · 92°C · Versatile grind",
    img: IMG.beansHand,
    category: "Blends",
  },
  {
    id: 8,
    name: "Decaf Reverie",
    origin: "Huila, Colombia",
    notes: ["Cocoa", "Vanilla", "Toast"],
    roast: "Medium",
    roastLevel: 3,
    price: 1190,
    weight: "250g",
    altitude: "1,750 m",
    process: "Sugarcane EA Decaf",
    description:
      "Naturally decaffeinated using fermented local sugarcane so every ounce of sweetness stays intact. Made for slow, unhurried evenings.",
    brewGuide: "16g coffee · 240ml water · 91°C · 3:30 Press",
    img: IMG.frenchPress,
    category: "Blends",
  },
  {
    id: 9,
    name: "Cold Brew Ritual",
    origin: "House Blend",
    notes: ["Cold Extract", "Orange Zest", "Molasses"],
    roast: "Dark",
    roastLevel: 4,
    price: 950,
    weight: "250g",
    altitude: "1,500 m",
    process: "Pulped Natural",
    description:
      "Coarse-roast profile tailored for warm Indian afternoons. Steep overnight for a velvety, low-acid concentrate lifted by candied orange peel.",
    brewGuide: "1:8 ratio · Cool filtered water · 16 hrs steep",
    img: IMG.choc,
    category: "Cold Brew",
  },
];

export const STORY_CHAPTERS = [
  {
    title: "Born in the mountains",
    body: "KOPPEE began with a single question: why does the finest coffee in the world rarely reach the cup untouched? We travelled to 47 family estates, cupped over 3,000 lots, and built partnerships measured in decades — not seasons.",
    meta: "47 Partner Estates · Direct Trade",
    img: IMG.farm3,
  },
  {
    title: "Roasted with patience",
    body: "In our Pune roastery, every batch is cupped, calibrated, and tasted again. We roast just 12 kg at a time so no bean ever rests longer than 48 hours before it leaves Koregaon Park for your doorstep.",
    meta: "Koregaon Park, Pune · 12 kg Batches",
    img: IMG.grinder,
  },
  {
    title: "Brewed with obsession",
    body: "Water chemistry, grind geometry, extraction timing — we obsess over the quiet variables others overlook. The result is a cup that is naturally sweet, crystalline, and deeply memorable.",
    meta: "92–94°C · Precision Extraction",
    img: IMG.latteArt,
  },
] as const;

export const JOURNEY = [
  {
    step: "01",
    title: "The Farm",
    desc: "High-altitude volcanic soil, shade-grown beneath native canopy. We partner directly with 47 family estates across 12 origin countries.",
    img: IMG.farm1,
    label: "1,500m — 2,200m",
  },
  {
    step: "02",
    title: "The Harvest",
    desc: "Hand-picked at peak ripeness. Only the top 5% of cherries make the cut — deep crimson, dense, and naturally rich in sugars.",
    img: IMG.farm2,
    label: "Hand-Selected",
  },
  {
    step: "03",
    title: "The Roast",
    desc: "Small-batch drum-roasted in 12 kg runs in Pune. We listen for first crack, track development curves, and drop at the exact second.",
    img: IMG.grinder,
    label: "12 kg Batches",
  },
  {
    step: "04",
    title: "The Grind",
    desc: "Ground strictly to order, never ahead. Particle geometry is calibrated for your brewer — from espresso to South Indian filter and French press.",
    img: IMG.beansPour,
    label: "Ground to Order",
  },
  {
    step: "05",
    title: "The Brew",
    desc: "92–94°C water, balanced ratio, 27–29 seconds. Precision extraction yields a cup that is sweet, luminous, and endlessly layered.",
    img: IMG.espresso3,
    label: "27 Seconds",
  },
  {
    step: "06",
    title: "The Serving",
    desc: "Poured with intention into hand-thrown ceramic. The quiet final act of a journey that began in cool mountain mist.",
    img: IMG.heroCup,
    label: "Served with Ritual",
  },
] as const;

export const STATS = [
  { value: 10, decimals: 0, suffix: "+", label: "Years Roasting" },
  { value: 48, decimals: 0, suffix: "K+", label: "Happy Customers" },
  { value: 1.2, decimals: 1, suffix: "M+", label: "Cups Served" },
  { value: 32, decimals: 0, suffix: "", label: "Countries Shipped" },
] as const;

export const GALLERY_ITEMS = [
  { img: IMG.heroCup, caption: "Morning latte art · Tasting Bar, Pune", aspect: "aspect-[3/4]" },
  { img: IMG.beansPour, caption: "Small-batch whole beans, freshly cooled", aspect: "aspect-square" },
  { img: IMG.espresso4, caption: "First pull of the day · 92°C", aspect: "aspect-[4/5]" },
  { img: IMG.farm2, caption: "Peak-ripeness crimson coffee cherries", aspect: "aspect-[3/4]" },
  { img: IMG.latteArt, caption: "Silky microfoam, poured slow", aspect: "aspect-square" },
  { img: IMG.cafe1, caption: "Quiet corners in warm timber", aspect: "aspect-[3/4]" },
  { img: IMG.beansHand2, caption: "Inspecting roast clarity by hand", aspect: "aspect-[4/5]" },
  { img: IMG.espresso1, caption: "Golden tiger-striped crema", aspect: "aspect-square" },
] as const;

export const FAQS = [
  {
    q: "How fresh is the coffee when it arrives?",
    a: "Every bag is roasted to order at our Pune roastery and dispatched within 24 hours. Orders within Pune arrive in 1–2 days, and across India in 2–5 business days — right inside the peak flavour window.",
  },
  {
    q: "Are all prices in Indian Rupees (INR), and what is shipping?",
    a: "Yes — every price on KOPPEE is listed in INR (₹) and inclusive of all applicable taxes. Shipping is complimentary across India on orders of ₹1,500 and above; a flat ₹99 applies to smaller orders.",
  },
  {
    q: "Do you offer coffee subscriptions?",
    a: "Yes. Choose weekly, bi-weekly, or monthly deliveries and save 15% on every bag. Pause, skip, swap roasts, or cancel anytime with zero lock-in.",
  },
  {
    q: "What is your direct trade promise?",
    a: "We publish the farm-gate price we pay for every lot, pay 2–3× commodity rates, and reinvest 1% of revenue directly into partner farming communities. Transparency is non-negotiable.",
  },
  {
    q: "Can I choose whole bean or a custom grind?",
    a: "Both. Select Whole Bean, Espresso, Pour Over / V60, French Press, or South Indian Filter when adding any coffee to your bag. Every ground bag is milled and nitrogen-sealed minutes before dispatch.",
  },
  {
    q: "What if I don't love a roast?",
    a: "Our 30-day taste guarantee covers every order. If a bag isn't to your palate, reach out to hello@koppee.coffee and we'll replace it or refund you in full — keep the bag on us.",
  },
] as const;

export type LegalKey = "privacy" | "terms" | "shipping";

export const LEGAL_DOCS: Record<LegalKey, { title: string; updated: string; points: string[] }> = {
  privacy: {
    title: "Privacy Policy",
    updated: "Updated 2026 · KOPPEE Pune, India",
    points: [
      "We collect only the contact details you voluntarily share through our inquiry form, newsletter, or order requests.",
      "Your theme preference and shopping bag stay stored locally in your browser for a seamless return visit.",
      "We never sell, rent, or trade your personal information with third-party advertisers. Write to hello@koppee.coffee anytime to request deletion.",
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "Updated 2026 · KOPPEE Pune, India",
    points: [
      "All catalog prices are displayed in Indian Rupees (INR / ₹) and are inclusive of applicable GST.",
      "Because our micro-lots are seasonal and roasted in 12 kg batches, limited-edition availability may vary throughout the year.",
      "All orders are backed by our 30-day taste guarantee. Disputes, if any, are subject to the jurisdiction of courts in Pune, Maharashtra, India.",
    ],
  },
  shipping: {
    title: "Shipping & Dispatch",
    updated: "Dispatched from Koregaon Park, Pune",
    points: [
      "Roasted to order and shipped within 24 hours, Monday through Saturday (excluding public holidays).",
      "Free standard shipping across India on orders of ₹1,500 or more; flat ₹99 shipping below ₹1,500.",
      "Estimated delivery: Pune & Mumbai 1–2 business days, metro cities 2–4 business days, rest of India 3–6 business days, international 6–10 business days.",
    ],
  },
};
