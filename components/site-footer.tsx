import Link from "next/link";
import { Radio } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-md bg-brand text-brand-foreground">
              <Radio className="size-3.5" />
            </span>
            <span className="font-semibold tracking-tight">Signal Shop</span>
          </div>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            A demo store whose AI assistant is personalized in real time with
            Snowplow Signals. Not a real store — no orders are placed.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <a
            href="https://docs.snowplow.io/tutorials/signals-ai-agent-context/introduction/"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Tutorial ↗
          </a>
          <a
            href="https://docs.snowplow.io/docs/signals/introduction/"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Snowplow Signals docs ↗
          </a>
          <Link
            href="/products"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            All products
          </Link>
        </div>
      </div>
    </footer>
  );
}
