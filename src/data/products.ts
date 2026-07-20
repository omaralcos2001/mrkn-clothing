import type { Category, Collection, Product } from "./types";

export const categories: Category[] = [
  { slug: "tees", name: "Running Tees", description: "Featherweight, breathable tees built for long distances and everyday movement.", imageSeed: "mrkn-cat-tees" },
  { slug: "shorts", name: "Shorts", description: "Minimal running shorts with clean lines and zero distraction.", imageSeed: "mrkn-cat-shorts" },
  { slug: "outerwear", name: "Hoodies & Jackets", description: "Layers for early mornings, recovery days, and cooler city runs.", imageSeed: "mrkn-cat-outerwear" },
  { slug: "singlets", name: "Singlets", description: "Race-day singlets engineered for heat and humidity.", imageSeed: "mrkn-cat-singlets" },
  { slug: "accessories", name: "Caps & Accessories", description: "Caps, belts, and essentials that finish the kit.", imageSeed: "mrkn-cat-accessories" },
  { slug: "socks", name: "Socks", description: "Cushioned, blister-resistant socks for every distance.", imageSeed: "mrkn-cat-socks" },
];

export const collections: Collection[] = [
  { slug: "move-with-purpose", name: "Move With Purpose", tagline: "The founding collection. Every piece funds animal rescue.", imageSeed: "mrkn-col-purpose" },
  { slug: "rescue-run", name: "Rescue Run", tagline: "Run for the ones who can't ask for help.", imageSeed: "mrkn-col-rescue" },
  { slug: "everyday-calm", name: "Everyday Calm", tagline: "Softer silhouettes for recovery and rest.", imageSeed: "mrkn-col-calm" },
  { slug: "trail-series", name: "Trail Series", tagline: "Built for dirt, distance, and quiet minds.", imageSeed: "mrkn-col-trail" },
  { slug: "core-essentials", name: "Core Essentials", tagline: "The staples. Clean, durable, always in stock.", imageSeed: "mrkn-col-core" },
];

const NAME_PREFIXES = [
  "Pace", "Stride", "Tempo", "Momentum", "Horizon", "Summit", "Dawn", "North",
  "Anchor", "Haven", "Kindred", "Solace", "Atlas", "Meridian", "Cadence",
  "Drift", "Pulse", "Verve", "Arrow", "Ridge",
];

const CATEGORY_ITEMS: Record<string, { types: string[]; base: number }> = {
  tees: { types: ["Performance Tee", "Training Tee", "Long Sleeve Tee"], base: 1290 },
  shorts: { types: ["5\" Run Short", "7\" Training Short", "Split Short"], base: 1490 },
  outerwear: { types: ["Recovery Hoodie", "Wind Jacket", "Track Jacket"], base: 2790 },
  singlets: { types: ["Race Singlet", "Training Singlet"], base: 1090 },
  accessories: { types: ["Run Cap", "Race Belt", "Headband"], base: 690 },
  socks: { types: ["Crew Sock", "Ankle Sock", "Race Sock"], base: 390 },
};

const COLORS = ["Jet Black", "Off White", "Slate Gray", "Charcoal"];
const APPAREL_SIZES = ["XS", "S", "M", "L", "XL", "2XL"];
const SOCK_SIZES = ["S", "M", "L"];
const ONE_SIZE = ["One Size"];

const DESCRIPTIONS = [
  "Cut from a featherweight technical knit that moves the moment you do. Designed in Manila, tested on early-morning kilometers, and made to disappear on the run so your mind can too.",
  "A quiet essential built for humid mornings and long weekends. Sweat-wicking, quick-drying, and finished with a soft matte hand feel that holds its shape wash after wash.",
  "Minimal by intention. No loud logos, no distractions — just a precise fit, breathable fabric, and the reminder stitched inside: one step at a time.",
  "Engineered for the climate we actually run in. Ventilated panels keep air moving, flatlock seams prevent chafe, and the relaxed silhouette works far beyond the finish line.",
];

const FEATURES_POOL = [
  "Featherweight technical fabric",
  "Sweat-wicking and quick-drying",
  "Flatlock seams to prevent chafe",
  "Relaxed, true-to-size fit",
  "Reflective rear hit for low light",
  "Soft matte finish, no shine",
  "Designed in Manila, made responsibly",
  "Interior message: one step at a time",
  "4-way stretch recovery",
  "Ventilated back panel",
];

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildProducts(): Product[] {
  const products: Product[] = [];
  const rand = mulberry32(20260720);
  let i = 0;

  while (products.length < 100) {
    const category = categories[i % categories.length];
    const items = CATEGORY_ITEMS[category.slug];
    const type = items.types[Math.floor(rand() * items.types.length)];
    const prefix = NAME_PREFIXES[Math.floor(rand() * NAME_PREFIXES.length)];
    const name = `${prefix} ${type}`;
    const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${products.length + 1}`;
    const collection = collections[Math.floor(rand() * collections.length)];
    const price = Math.round((items.base + Math.floor(rand() * 8) * 100) / 10) * 10;
    const onSale = rand() < 0.18;
    const nColors = 1 + Math.floor(rand() * 3);
    const colorStart = Math.floor(rand() * COLORS.length);
    const colors = Array.from({ length: nColors }, (_, k) => COLORS[(colorStart + k) % COLORS.length]);
    const sizes =
      category.slug === "accessories" ? ONE_SIZE : category.slug === "socks" ? SOCK_SIZES : APPAREL_SIZES;
    const rating = Math.round((3.9 + rand() * 1.1) * 10) / 10;
    const featStart = Math.floor(rand() * FEATURES_POOL.length);
    const features = Array.from({ length: 4 }, (_, k) => FEATURES_POOL[(featStart + k) % FEATURES_POOL.length]);

    products.push({
      id: `MRKN-${String(products.length + 1).padStart(4, "0")}`,
      slug,
      name,
      category: category.slug,
      collection: collection.slug,
      price,
      compareAtPrice: onSale ? Math.round((price * 1.25) / 10) * 10 : undefined,
      colors,
      sizes,
      rating,
      reviewCount: 8 + Math.floor(rand() * 240),
      isNew: rand() < 0.2,
      isBestSeller: rand() < 0.15,
      description: DESCRIPTIONS[Math.floor(rand() * DESCRIPTIONS.length)],
      features,
      imageSeeds: Array.from({ length: 4 }, (_, k) => `mrkn-${slug}-${k + 1}`),
      stock: 4 + Math.floor(rand() * 60),
    });
    i++;
  }
  return products;
}

export const products: Product[] = buildProducts();

export const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 8);
export const newArrivals = products.filter((p) => p.isNew).slice(0, 8);

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, count = 4) {
  return products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, count);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
