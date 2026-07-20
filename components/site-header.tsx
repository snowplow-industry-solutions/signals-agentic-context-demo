import Link from "next/link";
import { Radio } from "lucide-react";
import { CartButton } from "@/components/cart-button";
import { CATEGORIES } from "@/lib/products";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-brand-foreground">
            <Radio className="size-4" />
          </span>
          <span className="font-semibold tracking-tight">Signal Shop</span>
        </Link>

        <nav className="flex items-center gap-5 text-sm">
          <Link
            href="/products"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            All products
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              href={`/products?category=${c.id}`}
              className="hidden text-muted-foreground transition-colors hover:text-foreground md:inline"
            >
              {c.label}
            </Link>
          ))}
          <CartButton />
        </nav>
      </div>
    </header>
  );
}
