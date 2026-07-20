import { tool } from "ai";
import { z } from "zod";
import {
  CATEGORIES,
  getByCategory,
  getProduct,
  products,
  type Category,
  type Product,
} from "@/lib/products";

const categoryValues = CATEGORIES.map((c) => c.id) as [Category, ...Category[]];

/** A short summary used when listing/searching products. */
function summarize(p: Product) {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    price: p.price,
    tagline: p.tagline,
    url: `/products/${p.id}`,
  };
}

/** Full details for a single product. */
function detail(p: Product) {
  return {
    ...summarize(p),
    description: p.description,
    features: p.features,
  };
}

/**
 * Resolve a product from an id, a "/products/<id>" URL, or a (fuzzy) name.
 * The Signals context exposes viewed pages as URLs, so accepting a URL or the
 * trailing id segment makes it easy for the agent to look those up.
 */
function resolveProduct(ref: string): Product | undefined {
  const cleaned = ref.trim().toLowerCase();
  const id = cleaned.replace(/^\/?products\//, "").replace(/\/$/, "");

  return (
    getProduct(id) ||
    products.find((p) => p.name.toLowerCase() === cleaned) ||
    products.find((p) => p.name.toLowerCase().includes(cleaned))
  );
}

/**
 * Tools that let the agent read the Signal Shop catalog so it can answer with
 * real prices, features, and descriptions instead of guessing.
 */
export const productTools = {
  searchProducts: tool({
    description:
      "Search or browse the Signal Shop product catalog. Use this to find products by keyword, list what's available, or filter by category. Returns short summaries — call getProductDetails for full information about a specific product.",
    inputSchema: z.object({
      query: z
        .string()
        .optional()
        .describe(
          "Free-text search matched against product name, tagline, and description. Omit to list everything.",
        ),
      category: z
        .enum(categoryValues)
        .optional()
        .describe("Restrict results to a single category."),
    }),
    execute: async ({ query, category }) => {
      let list = category ? getByCategory(category) : products;

      if (query) {
        const q = query.toLowerCase();
        list = list.filter((p) =>
          [p.name, p.tagline, p.description, p.features.join(" ")]
            .join(" ")
            .toLowerCase()
            .includes(q),
        );
      }

      return { count: list.length, products: list.map(summarize) };
    },
  }),

  getProductDetails: tool({
    description:
      "Get full details (price, description, and feature list) for a single product. Accepts a product id such as 'aurora-headphones', a URL such as '/products/aurora-headphones', or a product name. Product page URLs in the real-time user context use the '/products/<id>' form — pass that to talk about what the user was viewing.",
    inputSchema: z.object({
      product: z
        .string()
        .describe(
          "The product id, a '/products/<id>' URL, or the product name.",
        ),
    }),
    execute: async ({ product }) => {
      const match = resolveProduct(product);
      if (!match) {
        return {
          found: false,
          message: `No product matched "${product}".`,
          availableProducts: products.map((p) => ({ id: p.id, name: p.name })),
        };
      }
      return { found: true, product: detail(match) };
    },
  }),
};
