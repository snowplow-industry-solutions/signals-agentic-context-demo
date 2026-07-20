import {
  newTracker,
  trackPageView,
  enableActivityTracking,
  type BrowserTracker,
} from "@snowplow/browser-tracker";
import {
  LinkClickTrackingPlugin,
  enableLinkClickTracking,
} from "@snowplow/browser-plugin-link-click-tracking";
import {
  SnowplowEcommercePlugin,
  trackProductView,
  trackProductListView,
  trackAddToCart,
  trackRemoveFromCart,
  trackCheckoutStep,
  trackTransaction,
} from "@snowplow/browser-plugin-snowplow-ecommerce";

let tracker: BrowserTracker | null = null;

const CURRENCY = "USD";

// Minimal product shape used for ecommerce tracking. A wider object (e.g. the
// full catalog Product) satisfies this structurally.
export type EcomProduct = {
  id: string;
  name: string;
  category: string;
  price: number;
};

function toSpProduct(p: EcomProduct, quantity?: number) {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    price: p.price,
    currency: CURRENCY,
    ...(quantity ? { quantity } : {}),
  };
}

export function initSnowplow() {
  if (tracker || typeof window === "undefined") return;

  const collectorUrl = process.env.NEXT_PUBLIC_SNOWPLOW_COLLECTOR_URL;
  if (!collectorUrl) {
    // No collector configured yet — the app still runs, tracking is a no-op.
    console.warn(
      "[snowplow] NEXT_PUBLIC_SNOWPLOW_COLLECTOR_URL is not set — tracking is disabled.",
    );
    return;
  }

  tracker =
    newTracker("sp", collectorUrl, {
      appId: "signals-shop",
      plugins: [LinkClickTrackingPlugin(), SnowplowEcommercePlugin()],
    }) ?? null;

  enableActivityTracking({
    minimumVisitLength: 30,
    heartbeatDelay: 10,
  });

  enableLinkClickTracking({ pseudoClicks: true });
}

export function trackPage() {
  if (!tracker) return;
  trackPageView();
}

export function getDomainSessionId(): string {
  if (!tracker) return "";
  try {
    // getDomainUserInfo() returns the _sp_id cookie as an array.
    // Index [6] is the domain_sessionid.
    const cookieValues = tracker.getDomainUserInfo();
    return cookieValues?.[6] ?? "";
  } catch {
    return "";
  }
}

// --- Ecommerce tracking -----------------------------------------------------
// These fire Snowplow ecommerce events (snowplow_ecommerce_action), which feed
// the `ecommerce_session_attributes` Signals group. All are no-ops until the
// tracker is initialized.

export function trackEcomProductView(product: EcomProduct) {
  if (!tracker) return;
  trackProductView(toSpProduct(product));
}

export function trackEcomProductListView(
  name: string,
  products: (EcomProduct & { position?: number })[],
) {
  if (!tracker) return;
  trackProductListView({
    name,
    products: products.map((p) => ({ ...toSpProduct(p), position: p.position })),
  });
}

export function trackEcomAddToCart(product: EcomProduct, cartTotalValue: number) {
  if (!tracker) return;
  trackAddToCart({
    products: [toSpProduct(product, 1)],
    total_value: cartTotalValue,
    currency: CURRENCY,
  });
}

export function trackEcomRemoveFromCart(
  product: EcomProduct,
  quantity: number,
  cartTotalValue: number,
) {
  if (!tracker) return;
  trackRemoveFromCart({
    products: [toSpProduct(product, quantity)],
    total_value: cartTotalValue,
    currency: CURRENCY,
  });
}

export function trackEcomCheckoutStep(step: number) {
  if (!tracker) return;
  trackCheckoutStep({ step });
}

export function trackEcomTransaction(transaction: {
  transactionId: string;
  revenue: number;
  totalQuantity: number;
  products: (EcomProduct & { quantity: number })[];
}) {
  if (!tracker) return;
  trackTransaction({
    transaction_id: transaction.transactionId,
    revenue: transaction.revenue,
    currency: CURRENCY,
    payment_method: "card",
    total_quantity: transaction.totalQuantity,
    products: transaction.products.map((p) => toSpProduct(p, p.quantity)),
  });
}
