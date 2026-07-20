"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { trackEcomAddToCart } from "@/lib/snowplow";
import { getProduct } from "@/lib/products";

export function AddToCartButton({ productId }: { productId: string }) {
  const { addItem, subtotal } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        addItem(productId);
        const product = getProduct(productId);
        if (product) {
          // Cart total after this add (we add one unit).
          trackEcomAddToCart(product, subtotal + product.price);
        }
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1800);
      }}
      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-medium text-brand-foreground transition-opacity hover:opacity-90 sm:w-auto"
    >
      {added ? (
        <>
          <Check className="size-4" />
          Added to cart
        </>
      ) : (
        <>
          <ShoppingBag className="size-4" />
          Add to cart
        </>
      )}
    </button>
  );
}
