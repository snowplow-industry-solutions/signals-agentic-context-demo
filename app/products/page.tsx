import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { ProductListViewTracker } from "@/components/product-list-view-tracker";
import { CATEGORIES, products, type Category } from "@/lib/products";

function isCategory(value: string | undefined): value is Category {
  return CATEGORIES.some((c) => c.id === value);
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = isCategory(category) ? category : undefined;

  const visible = active
    ? products.filter((p) => p.category === active)
    : products;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <ProductListViewTracker
        listName={active ? `category:${active}` : "all-products"}
        products={visible.map((p, i) => ({
          id: p.id,
          name: p.name,
          category: p.category,
          price: p.price,
          position: i + 1,
        }))}
      />
      <h1 className="text-3xl font-semibold tracking-tight">
        {active ? CATEGORIES.find((c) => c.id === active)?.label : "All products"}
      </h1>
      <p className="mt-1.5 text-muted-foreground">
        {visible.length} product{visible.length === 1 ? "" : "s"}
      </p>

      {/* Category filters */}
      <div className="mt-6 flex flex-wrap gap-2">
        <FilterChip href="/products" label="All" active={!active} />
        {CATEGORIES.map((c) => (
          <FilterChip
            key={c.id}
            href={`/products?category=${c.id}`}
            label={c.label}
            active={active === c.id}
          />
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

function FilterChip({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
        active
          ? "border-brand bg-brand text-brand-foreground"
          : "text-muted-foreground hover:bg-accent hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );
}
