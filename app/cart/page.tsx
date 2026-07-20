"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { ProductMedia } from "@/components/product-media";
import { useCart } from "@/components/cart-provider";
import { trackEcomRemoveFromCart } from "@/lib/snowplow";
import { formatPrice } from "@/lib/products";

export default function CartPage() {
  const { lines, subtotal, count, ready, setQuantity, removeItem } = useCart();

  if (!ready) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-12">
        <h1 className="text-3xl font-semibold tracking-tight">Your cart</h1>
        <div className="mt-10 h-40 animate-pulse rounded-2xl border bg-card" />
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-12">
        <h1 className="text-3xl font-semibold tracking-tight">Your cart</h1>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-2xl border bg-card py-20 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
            <ShoppingBag className="size-6" />
          </span>
          <p className="text-muted-foreground">Your cart is empty.</p>
          <Link
            href="/products"
            className="rounded-lg bg-brand px-5 py-2.5 font-medium text-brand-foreground transition-opacity hover:opacity-90"
          >
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Your cart</h1>
      <p className="mt-1.5 text-muted-foreground">
        {count} item{count === 1 ? "" : "s"}
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        {/* Line items */}
        <ul className="divide-y rounded-2xl border bg-card">
          {lines.map((line) => (
            <li key={line.product.id} className="flex gap-4 p-4">
              <Link
                href={`/products/${line.product.id}`}
                className="shrink-0"
                aria-label={line.product.name}
              >
                <ProductMedia
                  product={line.product}
                  className="size-20 rounded-xl"
                  iconClassName="size-8"
                />
              </Link>

              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link
                      href={`/products/${line.product.id}`}
                      className="font-medium leading-tight hover:underline"
                    >
                      {line.product.name}
                    </Link>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {formatPrice(line.product.price)} each
                    </p>
                  </div>
                  <span className="font-semibold">
                    {formatPrice(line.lineTotal)}
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-lg border">
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity(line.product.id, line.quantity - 1)
                      }
                      className="flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm tabular-nums">
                      {line.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity(line.product.id, line.quantity + 1)
                      }
                      className="flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                      aria-label="Increase quantity"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      trackEcomRemoveFromCart(
                        line.product,
                        line.quantity,
                        subtotal - line.lineTotal,
                      );
                      removeItem(line.product.id);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <div className="h-fit rounded-2xl border bg-card p-6">
          <h2 className="font-semibold">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd className="text-muted-foreground">Calculated at checkout</dd>
            </div>
          </dl>
          <div className="mt-4 flex justify-between border-t pt-4 font-semibold">
            <span>Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <Link
            href="/checkout"
            className="mt-6 flex w-full items-center justify-center rounded-lg bg-brand px-6 py-3 font-medium text-brand-foreground transition-opacity hover:opacity-90"
          >
            Proceed to checkout
          </Link>
          <Link
            href="/products"
            className="mt-3 flex w-full items-center justify-center text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
