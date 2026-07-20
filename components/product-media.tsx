import { CATEGORY_STYLES, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function ProductMedia({
  product,
  className,
  iconClassName,
}: {
  product: Product;
  className?: string;
  iconClassName?: string;
}) {
  const styles = CATEGORY_STYLES[product.category];
  const Icon = product.icon;

  return (
    <div
      className={cn(
        "flex items-center justify-center",
        styles.tile,
        className,
      )}
    >
      <Icon
        strokeWidth={1.25}
        className={cn(styles.icon, iconClassName)}
        aria-hidden
      />
    </div>
  );
}
