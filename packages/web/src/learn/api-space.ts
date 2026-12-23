import type { PracticeClient } from "../practice/client.ts";

/**
 * My Space, profile, companies and experiences: its calls, and the hooks that read them (`useLearnQuery`, data.tsx). Lane D's own file (docs/learn/launch/tp-all/SEAM.md): in a module of
 * its own, so only the lazy pages that use it load it. Each call is a route of docs/openapi.json.
 */
export class SpaceApi {
  readonly client: PracticeClient;

  constructor(client: PracticeClient) {
    this.client = client;
  }
}
