import type { ConsoleClient } from "./api.ts";

/**
 * Contest rating and practice after a contest: the staff calls (lane F; docs/learn/launch/tp-all/SEAM.md). Through the console's own client (`ConsoleClient.request`: its session, its
 * errors), in a module of its own so that only the lazy pages that use it load it. Each is a route of docs/openapi.json.
 */
export class LearnContestsApi {
  readonly client: ConsoleClient;

  constructor(client: ConsoleClient) {
    this.client = client;
  }
}
