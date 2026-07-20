"use client";

import { useEffect } from "react";
import { trackEcomProductView } from "@/lib/snowplow";

/**
 * Fires a Snowplow ecommerce product_view event on mount. Takes primitive props
 * (not the full catalog Product) so it's safe to render from a server component.
 */
export function ProductViewTracker({
  id,
  name,
  category,
  price,
}: {
  id: string;
  name: string;
  category: string;
  price: number;
}) {
  useEffect(() => {
    trackEcomProductView({ id, name, category, price });
  }, [id, name, category, price]);

  return null;
}
