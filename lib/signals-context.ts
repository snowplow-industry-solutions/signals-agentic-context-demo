import { Signals } from "@snowplow/signals-node";

let signalsInstance: Signals | null = null;

export function getSignalsClient(): Signals | null {
  if (signalsInstance) return signalsInstance;

  const baseUrl = process.env.SNOWPLOW_SIGNALS_BASE_URL;
  const apiKey = process.env.SNOWPLOW_CONSOLE_API_KEY;
  const apiKeyId = process.env.SNOWPLOW_CONSOLE_API_KEY_ID;
  const organizationId = process.env.SNOWPLOW_CONSOLE_ORG_ID;

  if (!baseUrl || !apiKey || !apiKeyId || !organizationId) {
    return null;
  }

  signalsInstance = new Signals({ baseUrl, apiKey, apiKeyId, organizationId });
  return signalsInstance;
}

// The name of the Signals service created in Snowplow Console.
// See the "Configure Snowplow Signals" tutorial step.
export const SERVICE_NAME = "web_agent_context";

/**
 * Fetches the raw attributes computed by Signals for a given session.
 * Returns null if Signals isn't configured or the fetch fails.
 */
export async function getSignalsAttributes(
  domainSessionId: string,
): Promise<Record<string, unknown> | null> {
  const signals = getSignalsClient();
  if (!signals) return null;

  try {
    const attributes = await signals.getServiceAttributes({
      name: SERVICE_NAME,
      attribute_key: "domain_sessionid",
      identifier: domainSessionId,
    });

    if (!attributes || Object.keys(attributes).length === 0) {
      return null;
    }

    return attributes;
  } catch (error) {
    console.error(
      "[signals-context] Failed to fetch signals attributes:",
      error,
    );
    return null;
  }
}

function formatAttributes(attributes: Record<string, unknown>): string {
  const lines = Object.entries(attributes).map(
    ([key, value]) => `- ${key}: ${JSON.stringify(value)}`,
  );
  return [
    "## Real-Time User Context (Snowplow Signals)",
    "The following attributes describe the current user's session behavior on this application:",
    ...lines,
  ].join("\n");
}

/**
 * Fetches Signals attributes and formats them as a markdown block
 * ready to append to the agent's system prompt.
 * Returns an empty string if there's nothing to add.
 */
export async function getSignalsContext(
  domainSessionId: string,
): Promise<string> {
  const attributes = await getSignalsAttributes(domainSessionId);
  if (!attributes) return "";
  return formatAttributes(attributes);
}
