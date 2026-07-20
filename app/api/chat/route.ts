import {
  streamText,
  UIMessage,
  convertToModelMessages,
  gateway,
  stepCountIs,
} from "ai";
import { createAgent } from "@/lib/agent";
import { getSignalsContext } from "@/lib/signals-context";
import { productTools } from "@/lib/product-tools";

// The model to use, via Vercel AI Gateway. Override with the AI_MODEL env var
// (e.g. "anthropic/claude-sonnet-4.5" or "google/gemini-2.5-pro").
const MODEL = process.env.AI_MODEL || "openai/gpt-4o-mini";

export async function POST(request: Request) {
  const {
    messages,
    pageContext,
  }: {
    messages: UIMessage[];
    pageContext?: { snowplowDomainSessionId?: string };
  } = await request.json();

  // Extract the Snowplow session ID passed from the frontend
  const snowplowDomainSessionId = pageContext?.snowplowDomainSessionId || "";

  // Fetch real-time user attributes from Signals
  let signalsContext = "";
  if (snowplowDomainSessionId) {
    signalsContext = await getSignalsContext(snowplowDomainSessionId);
  }

  console.log(
    "[chat] signals context:",
    signalsContext || "(empty — no session data yet)",
  );

  // Build the agent system prompt with Signals context injected
  const { systemPrompt } = createAgent([signalsContext]);

  // Stream the response. The agent can call product tools and then continue
  // to a final answer, so allow a few steps.
  const result = streamText({
    model: gateway(MODEL),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
    tools: productTools,
    stopWhen: stepCountIs(5),
  });

  return result.toUIMessageStreamResponse();
}
