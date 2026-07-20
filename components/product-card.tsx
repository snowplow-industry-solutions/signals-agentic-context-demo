import Link from "next/link";
import { ProductMedia } from "@/components/product-media";
import {
  CATEGORY_STYLES,
  categoryLabel,
  formatPrice,
  type Product,
} from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const styles = CATEGORY_STYLES[product.category];

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <ProductMedia
        product={product}
        className="aspect-[4/3]"
        iconClassName="size-16 transition-transform duration-300 group-hover:scale-105"
      />
      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <span
          className={`w-fit rounded-full px-2 py-0.5 text-[11px] font-medium ${styles.chip}`}
        >
          {categoryLabel(product.category)}
        </span>
        <h3 className="mt-1 font-medium leading-tight">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {product.tagline}
        </p>
        <span className="mt-2 font-semibold">{formatPrice(product.price)}</span>
      </div>
    </Link>
  );
}
