import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductCard } from "@/components/product-card";
import { ProductMedia } from "@/components/product-media";
import { ProductViewTracker } from "@/components/product-view-tracker";
import {
  CATEGORY_STYLES,
  categoryLabel,
  formatPrice,
  getProduct,
  products,
  type Product,
} from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) notFound();

  const styles = CATEGORY_STYLES[product.category];
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <ProductViewTracker
        id={product.id}
        name={product.name}
        category={product.category}
        price={product.price}
      />
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link href="/products" className="hover:text-foreground">
          Products
        </Link>{" "}
        /{" "}
        <Link
          href={`/products?category=${product.category}`}
          className="hover:text-foreground"
        >
          {categoryLabel(product.category)}
        </Link>{" "}
        / <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Media */}
        <ProductMedia
          product={product}
          className="aspect-square rounded-3xl border"
          iconClassName="size-40"
        />

        {/* Details */}
        <div className="flex flex-col">
          <span
            className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-medium ${styles.chip}`}
          >
            {categoryLabel(product.category)}
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            {product.name}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {product.tagline}
          </p>
          <span className="mt-4 text-2xl font-semibold">
            {formatPrice(product.price)}
          </span>

          <p className="mt-6 leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <ul className="mt-6 space-y-2.5">
            {product.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <AddToCartButton productId={product.id} />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            This is a demo store — no real payment is taken. Try asking the
            assistant about this product.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-5 text-xl font-semibold tracking-tight">
            You might also like
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p: Product) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
