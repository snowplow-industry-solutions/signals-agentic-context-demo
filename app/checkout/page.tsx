"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import {
  trackEcomCheckoutStep,
  trackEcomTransaction,
} from "@/lib/snowplow";
import { formatPrice } from "@/lib/products";

type PlacedOrder = { orderNumber: string; total: number; itemCount: number };

function makeOrderNumber(): string {
  return "SS-" + Math.random().toString(36).slice(2, 8).toUpperCase();
}

export default function CheckoutPage() {
  const { lines, subtotal, count, ready, clear } = useCart();
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);

  // Fire a checkout_step event when the checkout form is shown with items.
  useEffect(() => {
    if (ready && count > 0 && !placed) {
      trackEcomCheckoutStep(1);
    }
  }, [ready, count, placed]);

  function handlePlaceOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const orderNumber = makeOrderNumber();
    trackEcomTransaction({
      transactionId: orderNumber,
      revenue: subtotal,
      totalQuantity: count,
      products: lines.map((line) => ({
        id: line.product.id,
        name: line.product.name,
        category: line.product.category,
        price: line.product.price,
        quantity: line.quantity,
      })),
    });
    setPlaced({ orderNumber, total: subtotal, itemCount: count });
    clear();
  }

  // Order confirmation
  if (placed) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-20">
        <div className="flex flex-col items-center rounded-2xl border bg-card p-10 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-muted text-brand">
            <CheckCircle2 className="size-7" />
          </span>
          <h1 className="mt-5 text-2xl font-semibold tracking-tight">
            Thanks for your order!
          </h1>
          <p className="mt-2 text-muted-foreground">
            Order <span className="font-mono font-medium">{placed.orderNumber}</span>{" "}
            — {placed.itemCount} item{placed.itemCount === 1 ? "" : "s"},{" "}
            {formatPrice(placed.total)}.
          </p>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            This is a demo store, so no payment was taken and nothing will ship.
            Thanks for trying it out!
          </p>
          <Link
            href="/products"
            className="mt-8 rounded-lg bg-brand px-5 py-2.5 font-medium text-brand-foreground transition-opacity hover:opacity-90"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  // Wait for cart hydration before deciding empty vs. populated
  if (!ready) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-12">
        <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
        <div className="mt-10 h-40 animate-pulse rounded-2xl border bg-card" />
      </div>
    );
  }

  // Empty cart
  if (count === 0) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-12">
        <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-2xl border bg-card py-20 text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
            <ShoppingBag className="size-6" />
          </span>
          <p className="text-muted-foreground">
            Your cart is empty — nothing to check out.
          </p>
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
      <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>

      <form
        onSubmit={handlePlaceOrder}
        className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]"
      >
        {/* Details */}
        <div className="space-y-8">
          <Fieldset legend="Contact">
            <Field label="Full name" name="name" autoComplete="name" />
            <Field
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
            />
          </Fieldset>

          <Fieldset legend="Shipping address">
            <Field label="Address" name="address" autoComplete="street-address" />
            <div className="grid grid-cols-2 gap-4">
              <Field label="City" name="city" autoComplete="address-level2" />
              <Field
                label="Postal code"
                name="postal"
                autoComplete="postal-code"
              />
            </div>
            <Field label="Country" name="country" autoComplete="country-name" />
          </Fieldset>

          <Fieldset legend="Payment">
            <div className="mb-2 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
              <Lock className="mt-0.5 size-3.5 shrink-0" />
              <span>
                Demo only — no payment is processed. Please don&apos;t enter real
                card details.
              </span>
            </div>
            <Field
              label="Card number"
              name="card"
              placeholder="4242 4242 4242 4242"
              inputMode="numeric"
            />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Expiry" name="expiry" placeholder="MM/YY" />
              <Field label="CVC" name="cvc" placeholder="123" inputMode="numeric" />
            </div>
          </Fieldset>
        </div>

        {/* Summary */}
        <div className="h-fit rounded-2xl border bg-card p-6">
          <h2 className="font-semibold">Order summary</h2>
          <ul className="mt-4 space-y-3">
            {lines.map((line) => (
              <li
                key={line.product.id}
                className="flex justify-between gap-3 text-sm"
              >
                <span className="text-muted-foreground">
                  {line.product.name}{" "}
                  <span className="text-xs">× {line.quantity}</span>
                </span>
                <span className="shrink-0">{formatPrice(line.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t pt-4 font-semibold">
            <span>Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <button
            type="submit"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-medium text-brand-foreground transition-opacity hover:opacity-90"
          >
            <Lock className="size-4" />
            Place order
          </button>
          <Link
            href="/cart"
            className="mt-3 flex w-full items-center justify-center text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to cart
          </Link>
        </div>
      </form>
    </div>
  );
}

function Fieldset({
  legend,
  children,
}: {
  legend: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-4">
      <legend className="mb-1 font-semibold">{legend}</legend>
      {children}
    </fieldset>
  );
}

function Field({
  label,
  name,
  type = "text",
  ...props
}: {
  label: string;
  name: string;
  type?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <input
        name={name}
        type={type}
        required
        className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-brand"
        {...props}
      />
    </label>
  );
}
