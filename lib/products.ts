import {
  Coffee,
  Headphones,
  Lamp,
  Plug,
  Shirt,
  Snowflake,
  Speaker,
  Sprout,
  Umbrella,
  Watch,
  type LucideIcon,
} from "lucide-react";

export type Category = "electronics" | "clothing" | "home";

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  tagline: string;
  description: string;
  features: string[];
  icon: LucideIcon;
  featured?: boolean;
};

export const CATEGORIES: { id: Category; label: string; blurb: string }[] = [
  {
    id: "electronics",
    label: "Electronics",
    blurb: "Gadgets and gear for a connected life.",
  },
  {
    id: "clothing",
    label: "Clothing",
    blurb: "Everyday essentials, thoughtfully made.",
  },
  {
    id: "home",
    label: "Home",
    blurb: "Small upgrades for the space you live in.",
  },
];

// Cohesive, restrained styling per category — used for product media tiles.
export const CATEGORY_STYLES: Record<
  Category,
  { tile: string; icon: string; chip: string }
> = {
  electronics: {
    tile: "bg-violet-50 dark:bg-violet-950/40",
    icon: "text-violet-600 dark:text-violet-400",
    chip: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  },
  clothing: {
    tile: "bg-rose-50 dark:bg-rose-950/40",
    icon: "text-rose-600 dark:text-rose-400",
    chip: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
  },
  home: {
    tile: "bg-emerald-50 dark:bg-emerald-950/40",
    icon: "text-emerald-600 dark:text-emerald-400",
    chip: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  },
};

export const products: Product[] = [
  {
    id: "aurora-headphones",
    name: "Aurora Wireless Headphones",
    category: "electronics",
    price: 199,
    tagline: "Studio-grade sound, all-day comfort.",
    description:
      "Immersive active noise cancellation, 40-hour battery life, and plush memory-foam ear cushions. The Aurora keeps you in your flow whether you're commuting, working, or winding down.",
    features: [
      "Hybrid active noise cancellation",
      "40-hour battery life",
      "Multipoint Bluetooth 5.3",
      "USB-C fast charge (10 min = 5 hours)",
    ],
    icon: Headphones,
    featured: true,
  },
  {
    id: "pulse-smartwatch",
    name: "Pulse Smartwatch",
    category: "electronics",
    price: 249,
    tagline: "Your health, on your wrist.",
    description:
      "Track workouts, sleep, and heart-rate variability with a bright always-on AMOLED display. Five days of battery and 100+ workout modes keep up with whatever your day looks like.",
    features: [
      "Always-on AMOLED display",
      "5-day battery life",
      "GPS + 100 workout modes",
      "Water resistant to 50m",
    ],
    icon: Watch,
    featured: true,
  },
  {
    id: "nimbus-speaker",
    name: "Nimbus Portable Speaker",
    category: "electronics",
    price: 89,
    tagline: "Room-filling sound, pocket-friendly size.",
    description:
      "A rugged, waterproof speaker with surprisingly deep bass and 18 hours of playtime. Pair two for true stereo sound anywhere the day takes you.",
    features: [
      "360° room-filling audio",
      "18-hour battery life",
      "IP67 waterproof + dustproof",
      "Stereo pairing",
    ],
    icon: Speaker,
  },
  {
    id: "everyday-tee",
    name: "Everyday Organic Tee",
    category: "clothing",
    price: 32,
    tagline: "The last t-shirt you'll want to take off.",
    description:
      "Cut from mid-weight organic cotton with a relaxed fit that holds its shape wash after wash. A wardrobe staple in eight colors.",
    features: [
      "100% organic cotton",
      "Pre-shrunk, relaxed fit",
      "Available in 8 colors",
      "Ethically manufactured",
    ],
    icon: Shirt,
    featured: true,
  },
  {
    id: "trailhead-jacket",
    name: "Trailhead Rain Jacket",
    category: "clothing",
    price: 128,
    tagline: "Stay dry, move freely.",
    description:
      "A lightweight, packable shell with fully taped seams and a breathable membrane. Stuffs into its own pocket so it's always ready when the forecast turns.",
    features: [
      "Waterproof + breathable membrane",
      "Fully taped seams",
      "Packs into its own pocket",
      "Adjustable storm hood",
    ],
    icon: Umbrella,
  },
  {
    id: "summit-beanie",
    name: "Summit Merino Beanie",
    category: "clothing",
    price: 28,
    tagline: "Warmth without the bulk.",
    description:
      "Soft, temperature-regulating merino wool in a classic ribbed knit. Naturally odor-resistant and warm even when damp.",
    features: [
      "100% merino wool",
      "Temperature regulating",
      "Naturally odor-resistant",
      "One size, relaxed fit",
    ],
    icon: Snowflake,
  },
  {
    id: "lumen-lamp",
    name: "Lumen Smart Desk Lamp",
    category: "home",
    price: 75,
    tagline: "The right light for every moment.",
    description:
      "Tunable white light from focused daylight to warm evening glow, with app control and scheduling. Built-in USB-C charging keeps your desk tidy.",
    features: [
      "Tunable 2700K–6500K white",
      "App control + schedules",
      "USB-C charging port",
      "Flicker-free eye comfort",
    ],
    icon: Lamp,
    featured: true,
  },
  {
    id: "terra-planter",
    name: "Terra Self-Watering Planter",
    category: "home",
    price: 42,
    tagline: "Greener plants, less guesswork.",
    description:
      "A handsome ceramic planter with a hidden reservoir that waters your plants for up to three weeks. A water-level indicator takes out the guesswork.",
    features: [
      "3-week water reservoir",
      "Water-level indicator",
      "Glazed stoneware",
      "Fits 6-inch plants",
    ],
    icon: Sprout,
  },
  {
    id: "hearth-mug",
    name: "Hearth Ceramic Mug Set",
    category: "home",
    price: 36,
    tagline: "Made for slow mornings.",
    description:
      "A set of four hand-glazed stoneware mugs with a comfortable, chunky handle. Microwave and dishwasher safe, no two exactly alike.",
    features: [
      "Set of 4 stoneware mugs",
      "Hand-glazed finish",
      "Microwave + dishwasher safe",
      "350ml capacity",
    ],
    icon: Coffee,
  },
  {
    id: "flux-charger",
    name: "Flux 3-in-1 Charging Stand",
    category: "electronics",
    price: 59,
    tagline: "One stand for all your devices.",
    description:
      "Charge your phone, watch, and earbuds at once on a single anodized-aluminum stand. Fast wireless charging and a low-profile design that looks at home on any desk.",
    features: [
      "3 devices at once",
      "15W fast wireless charging",
      "Anodized aluminum body",
      "Non-slip base",
    ],
    icon: Plug,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeatured(): Product[] {
  return products.filter((p) => p.featured);
}

export function getByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

export function categoryLabel(category: Category): string {
  return CATEGORIES.find((c) => c.id === category)?.label ?? category;
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(0)}`;
}
