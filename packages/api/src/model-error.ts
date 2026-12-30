import Anthropic from "@anthropic-ai/sdk";

/**
 * What to say when a request that asked the model failed because of the model's own service. Two things, since a person
 * does something else for each: it is not set up here (no key, a wrong one, or nothing left to pay with), which waiting
 * does not mend; or it did not answer this time. `null`: not the model's doing, or a request of ours it could not read,
 * which is a fault of this service and stays one.
 */
export function modelFailure(error: unknown): { readonly error: "ai_not_configured" | "ai_unavailable"; readonly message: string } | null {
  if (!(error instanceof Anthropic.AnthropicError)) return null;
  // The SDK's own refusal before anything is sent: no key at all.
  if (!(error instanceof Anthropic.APIError)) return /apiKey|authToken|authentication/i.test(error.message) ? NOT_SET_UP : null;
  if (error.status === 401 || error.status === 403 || (error.status === 400 && /credit balance/i.test(error.message))) return NOT_SET_UP;
  if (error.status === undefined || error.status === 408 || error.status === 429 || error.status >= 500) return NO_ANSWER;
  return null;
}

const NOT_SET_UP = { error: "ai_not_configured", message: "AI is not set up on this server yet, so nothing was read or written by it. You can do this part yourself" } as const;
const NO_ANSWER = { error: "ai_unavailable", message: "The AI did not answer just now. Try again in a minute, or do this part yourself" } as const;
