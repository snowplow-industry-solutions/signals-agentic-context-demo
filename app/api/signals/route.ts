import { getSignalsAttributes, getSignalsClient } from "@/lib/signals-context";

/**
 * Demo-only endpoint powering the on-screen "What Signals sees" inspector.
 * It returns the same raw attributes the chat route injects into the prompt,
 * so you can show customers the live attributes updating as they browse.
 */
export async function POST(request: Request) {
  const { sessionId }: { sessionId?: string } = await request.json();

  const configured = getSignalsClient() !== null;

  if (!configured || !sessionId) {
    return Response.json({ configured, attributes: null });
  }

  const attributes = await getSignalsAttributes(sessionId);
  return Response.json({ configured, attributes });
}
