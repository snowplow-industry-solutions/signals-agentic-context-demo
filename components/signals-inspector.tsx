"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, Satellite, X } from "lucide-react";
import { getDomainSessionId } from "@/lib/snowplow";

type SignalsResponse = {
  configured: boolean;
  attributes: Record<string, unknown> | null;
};

const POLL_INTERVAL_MS = 8000;

export function SignalsInspector() {
  const [open, setOpen] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [data, setData] = useState<SignalsResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    const id = getDomainSessionId();
    setSessionId(id);
    setLoading(true);
    try {
      const res = await fetch("/api/signals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: id }),
      });
      setData(await res.json());
    } catch {
      // Leave previous data in place on transient errors.
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- kick off the first poll when the panel opens
    refresh();
    const timer = setInterval(refresh, POLL_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [open, refresh]);

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {open ? (
        <div className="flex max-h-[75vh] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border bg-card shadow-2xl">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-brand-muted text-brand">
                <Satellite className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight">
                  What Signals sees
                </p>
                <p className="text-xs text-muted-foreground">
                  Live attributes for this session
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              aria-label="Close Signals inspector"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="flex-1 overflow-auto p-4 text-sm">
            <div className="mb-4">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                domain_sessionid
              </p>
              <p className="mt-1 break-all font-mono text-xs">
                {sessionId || "— (no tracker session yet)"}
              </p>
            </div>

            {data && !data.configured && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
                Signals isn&apos;t configured yet. Add your credentials to{" "}
                <code className="font-mono">.env.local</code> and create the{" "}
                <code className="font-mono">web-agent-context</code> service in
                Console.
              </div>
            )}

            {data?.configured && !data.attributes && (
              <p className="text-xs text-muted-foreground">
                No attributes computed yet. Browse a few pages and wait a moment
                for events to flow through the pipeline.
              </p>
            )}

            {data?.attributes && (
              <ul className="space-y-2">
                {Object.entries(data.attributes).map(([key, value]) => (
                  <li key={key} className="rounded-lg border bg-background p-2.5">
                    <p className="text-xs font-medium">{key}</p>
                    <p className="mt-0.5 break-all font-mono text-xs text-muted-foreground">
                      {JSON.stringify(value)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex items-center justify-between border-t px-4 py-2 text-xs text-muted-foreground">
            <span>{loading ? "Refreshing…" : "Auto-refresh 8s"}</span>
            <button
              onClick={refresh}
              className="inline-flex items-center gap-1.5 rounded-md border px-2 py-1 transition-colors hover:bg-accent hover:text-foreground"
            >
              <RefreshCw className={`size-3 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2.5 text-sm font-medium shadow-lg transition-colors hover:bg-accent"
          aria-label="Open Signals inspector"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-brand" />
          </span>
          What Signals sees
        </button>
      )}
    </div>
  );
}
