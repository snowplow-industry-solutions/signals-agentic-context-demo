"use client";

import { useEffect } from "react";
import { trackEcomProductListView } from "@/lib/snowplow";

type ListProduct = {
  id: string;
  name: string;
  category: string;
  price: number;
  position: number;
};

/**
 * Fires a Snowplow ecommerce product_list_view event on mount. Takes a plain
 * array of primitives so it's safe to render from a server component.
 */
export function ProductListViewTracker({
  listName,
  products,
}: {
  listName: string;
  products: ListProduct[];
}) {
  useEffect(() => {
    trackEcomProductListView(listName, products);
    // Re-fire when the set of products changes (e.g. category filter).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listName, products.map((p) => p.id).join(",")]);

  return null;
}
