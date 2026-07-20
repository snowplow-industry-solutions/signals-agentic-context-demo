import { getProduct, type Product } from "@/lib/products";

export type CartItem = { id: string; quantity: number };

export type CartLine = {
  product: Product;
  quantity: number;
  lineTotal: number;
};

const CART_STORAGE_KEY = "signal-shop-cart";

/** Read the cart from localStorage (client-only; returns [] on the server). */
export function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (i): i is CartItem =>
        typeof i === "object" &&
        i !== null &&
        typeof (i as CartItem).id === "string" &&
        typeof (i as CartItem).quantity === "number",
    );
  } catch {
    return [];
  }
}

/** Persist the cart to localStorage (no-op on the server). */
export function writeCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage failures (e.g. private mode quota).
  }
}

/** Resolve cart items to full product lines, dropping any unknown ids. */
export function resolveCart(items: CartItem[]): CartLine[] {
  return items
    .map((item) => {
      const product = getProduct(item.id);
      if (!product) return null;
      return {
        product,
        quantity: item.quantity,
        lineTotal: product.price * item.quantity,
      };
    })
    .filter((line): line is CartLine => line !== null);
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function cartSubtotal(items: CartItem[]): number {
  return resolveCart(items).reduce((sum, line) => sum + line.lineTotal, 0);
}
