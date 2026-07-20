# Signal Shop — an AI agent with real-time user context

A demo Next.js store whose AI shopping assistant is **personalized in real time** using
[Snowplow Signals](https://docs.snowplow.io/docs/signals/introduction/).

As you browse the store, the Snowplow Browser tracker streams your behavior to a Collector.
Signals computes live, session-level attributes from that stream. When you open the chat
assistant, the app fetches those attributes and injects them into the model's system prompt —
so the agent knows what you've actually been looking at.

> Without Signals: _"Sure! We've got headphones, speakers, and plenty more — anything in particular?"_
>
> With Signals: _"I can see you've been looking at the Aurora Wireless Headphones — want me to
> compare them with the Nimbus speaker, or talk through the 40-hour battery life?"_

This project is the finished result of the Snowplow tutorial
[**Build an AI agent with real-time user context using Signals and the Vercel AI SDK**](https://docs.snowplow.io/tutorials/signals-ai-agent-context/introduction/).

---

## How it works

```
Browser                         Next.js server                    External
────────                        ──────────────                    ────────
Snowplow tracker ──events──▶  Collector ──▶ Signals
   (page views,                                  │
    page pings,                                  │ computes session attributes
    link clicks)                                 ▼
ChatWidget ──messages + sessionId──▶ /api/chat ──fetch attributes──▶ Signals
                                         │                            (Profiles API)
                                         │ inject attributes into system prompt
                                         ▼
                                    Vercel AI Gateway ──streamed response──▶ ChatWidget
```

- The **Browser tracker** ([`lib/snowplow.ts`](lib/snowplow.ts)) captures page views, page pings, and link clicks, plus **Snowplow ecommerce events** (product views, add/remove from cart, checkout steps, transactions) as you shop.
- The **ChatWidget** ([`components/chat-widget.tsx`](components/chat-widget.tsx)) reads the Snowplow session ID from the tracker cookie and sends it with every chat request as `pageContext.snowplowDomainSessionId`.
- The **chat API route** ([`app/api/chat/route.ts`](app/api/chat/route.ts)) uses that session ID to fetch fresh attributes from Signals ([`lib/signals-context.ts`](lib/signals-context.ts)) and appends them to the system prompt ([`lib/agent.ts`](lib/agent.ts)).
- The agent has **product-lookup tools** ([`lib/product-tools.ts`](lib/product-tools.ts)) so it answers with real prices and features instead of guessing. Because the Signals context lists viewed pages as `/products/<id>` URLs, the agent can look those up and talk specifically about what the user was viewing.
- The **cart** ([`components/cart-provider.tsx`](components/cart-provider.tsx)) is localStorage-backed; cart actions fire Snowplow **ecommerce events**, so the agent learns what you've added through the Signals `ecommerce_session_attributes` (e.g. `products_added_to_cart`) rather than the cart being sent directly.
- The response streams back through the [Vercel AI Gateway](https://vercel.com/docs/ai-gateway).
- A **Signals inspector** ([`components/signals-inspector.tsx`](components/signals-inspector.tsx)) panel (bottom-left) shows the live attributes Signals is computing — handy for demos.

---

## Prerequisites

- **Node.js 18+**
- A **[Vercel AI Gateway](https://vercel.com/docs/ai-gateway/getting-started) API key** (this demo defaults to `openai/gpt-4o-mini`, but any supported model works)
- A **Snowplow account with [Signals deployed](https://docs.snowplow.io/docs/signals/connection/)** — for the personalization to work

The app runs without Snowplow/Signals configured: the chat assistant simply responds without
real-time context, and the inspector tells you what's missing.

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env.local
#    then edit .env.local with your real credentials

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

See [`.env.example`](.env.example). In short:

| Variable | Where to find it |
| --- | --- |
| `AI_GATEWAY_API_KEY` | [Vercel AI Gateway](https://vercel.com/dashboard/ai-gateway/api-keys) |
| `AI_MODEL` _(optional)_ | Any AI Gateway model string, e.g. `anthropic/claude-sonnet-4.5`. Defaults to `openai/gpt-4o-mini` |
| `NEXT_PUBLIC_SNOWPLOW_COLLECTOR_URL` | Console → Pipelines → your pipeline → Configuration → Collector Domains |
| `SNOWPLOW_SIGNALS_BASE_URL` | Console → Signals → Overview (a.k.a. Profiles API URL) |
| `SNOWPLOW_CONSOLE_API_KEY` | Console → your account → API keys |
| `SNOWPLOW_CONSOLE_API_KEY_ID` | Console → your account → API keys |
| `SNOWPLOW_CONSOLE_ORG_ID` | Console → Signals → Overview (or Manage organization) |

> These are the standard `SNOWPLOW_CONSOLE_*` names (also used by the [Snowplow CLI](https://docs.snowplow.io/docs/api-reference/snowplow-cli/)), so one `.env.local` covers the app and the workshop notebook.

---

## Configure Snowplow Signals

The app expects a Signals **service named `web_agent_context`** (see `SERVICE_NAME` in
[`lib/signals-context.ts`](lib/signals-context.ts)), backed by an attribute group
keyed on `domain_sessionid`.

**The fast way (recommended for workshops):** run the
[`workshop/setup_signals.ipynb`](workshop/setup_signals.ipynb) notebook — it creates the
attribute group and the `web_agent_context` service for you. See
[workshop/README.md](workshop/README.md).

**Or set it up by hand** in [Snowplow Console](https://console.snowplowanalytics.com):

1. **Signals → Attribute Groups → Create attribute group → Basic Web**, with attribute key `domain_sessionid`. This computes `page_views_count`, `unique_pages_viewed`, `first_event_timestamp`, and `last_event_timestamp`.
2. **Publish** the attribute group.
3. **Signals → Services → Create service** named `web_agent_context`, selecting the attribute group above.

Full walkthrough: [Configure Snowplow Signals](https://docs.snowplow.io/tutorials/signals-ai-agent-context/configure-signals/).

---

## Demo walkthrough

1. Run the app and open it in a browser.
2. Open the **"What Signals sees"** panel (bottom-left) to watch attributes compute.
3. Browse for a couple of minutes — visit several product pages, filter by category, and add a few things to your cart.
4. Open the chat assistant (bottom-right) and ask a general question like _"What should I buy?"_
5. The response references what you've been doing — the products and categories you spent time on, and what's in your cart.
6. Use the reset button in the chat header to start a fresh conversation any time.

> Attributes take a short while to flow through the pipeline. If the assistant isn't yet
> personalized, keep browsing and check the inspector panel.

---

## Project structure

```
app/
  api/chat/route.ts        # Chat endpoint: fetches Signals context, injects it, streams the reply
  api/signals/route.ts     # Demo-only endpoint powering the Signals inspector panel
  layout.tsx               # Wires in the tracker, cart provider, header, chat widget, and inspector
  page.tsx                 # Home page
  products/                # Product listing + detail pages ("Signal Shop")
  cart/                    # Cart page
  checkout/                # Checkout form + order confirmation
components/
  chat-widget.tsx          # Floating AI chat assistant (with reset)
  signals-inspector.tsx    # "What Signals sees" live attribute panel
  snowplow-tracker.tsx     # Fires page views on route changes
  cart-provider.tsx        # Cart state (localStorage-backed) + useCart hook
  cart-button.tsx, add-to-cart-button.tsx
  site-header.tsx, site-footer.tsx, product-card.tsx, product-media.tsx
lib/
  snowplow.ts              # Browser tracker init + session ID helper
  signals-context.ts       # Signals client + attribute fetching/formatting
  agent.ts                 # System prompt builder
  product-tools.ts         # Agent tools: search catalog + get product details
  cart.ts                  # Cart types, persistence, and totals
  products.ts              # Demo product catalog
```

---

## Learn more

- [Snowplow Signals documentation](https://docs.snowplow.io/docs/signals/introduction/)
- [Tutorial: Build an AI agent with real-time user context](https://docs.snowplow.io/tutorials/signals-ai-agent-context/introduction/)
- [Vercel AI SDK](https://ai-sdk.dev/) · [AI Elements](https://ai-sdk.dev/elements)

---

## License

[Apache-2.0](LICENSE)
