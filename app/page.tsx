import Link from "next/link";
import { ArrowRight, MousePointerClick, Radio, Sparkles } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { CATEGORIES, getFeatured } from "@/lib/products";

const STEPS = [
  {
    icon: MousePointerClick,
    title: "You browse",
    body: "The Snowplow Browser tracker captures page views, pings, and clicks as you explore the store.",
  },
  {
    icon: Radio,
    title: "Signals computes",
    body: "Snowplow Signals turns that live event stream into real-time, session-level attributes.",
  },
  {
    icon: Sparkles,
    title: "The assistant adapts",
    body: "Those attributes are injected into the AI assistant's prompt, so it responds to what you're actually doing.",
  },
];

export default function Home() {
  const featured = getFeatured();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-brand-muted to-background px-6 py-16 sm:px-12 sm:py-20">
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <Sparkles className="size-3.5 text-brand" />
            Personalized by Snowplow Signals
          </span>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Thoughtfully made products for everyday life.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted-foreground">
            Electronics, clothing, and home goods — plus an AI assistant that
            understands what you&apos;re looking for in real time.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 font-medium text-brand-foreground transition-opacity hover:opacity-90"
            >
              Shop all products
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/products?category=electronics"
              className="rounded-lg border bg-background px-5 py-2.5 font-medium transition-colors hover:bg-accent"
            >
              Browse electronics
            </Link>
          </div>
        </div>
      </section>

      {/* How this demo works */}
      <section className="mt-16">
        <div className="mb-6 flex items-center gap-2">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            How this demo works
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.title} className="rounded-2xl border bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-9 items-center justify-center rounded-lg bg-brand-muted text-brand">
                  <step.icon className="size-5" />
                </span>
                <span className="text-sm font-medium text-muted-foreground">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-4 font-medium">{step.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mt-16">
        <h2 className="mb-5 text-xl font-semibold tracking-tight">
          Shop by category
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              href={`/products?category=${c.id}`}
              className="group flex items-center justify-between rounded-2xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <h3 className="font-medium">{c.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.blurb}</p>
              </div>
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mt-16">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="text-xl font-semibold tracking-tight">
            Featured products
          </h2>
          <Link
            href="/products"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            View all →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
