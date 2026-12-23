import type { PracticeClient } from "../practice/client.ts";

/**
 * Leaderboard and discussion: its calls, and the hooks that read them (`useLearnQuery`, data.tsx). Lane B's own file (docs/learn/launch/tp-all/SEAM.md): in a module of
 * its own, so only the lazy pages that use it load it. Each call is a route of docs/openapi.json.
 */
export class SocialApi {
  readonly client: PracticeClient;

  constructor(client: PracticeClient) {
    this.client = client;
  }
}
