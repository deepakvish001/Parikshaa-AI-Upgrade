import type { PlannerConfig } from "@parikshaa/core/browser";
import type { ConsoleClient } from "./api.ts";

export interface PlannerSettingsView {
  readonly config: PlannerConfig;
  /** 0: never saved, the built-in default. A save names the version it read. */
  readonly version: number;
  readonly updatedAt: string | null;
  readonly updatedBy: string | null;
}

/** A saved subject's content as the site has it now. */
export interface PlannerSource {
  readonly subject: string;
  readonly found: boolean;
  readonly sections: readonly string[];
  readonly levels: readonly { readonly id: string; readonly tasks: number; readonly minutes: number }[];
}

/**
 * Plan templates: the staff calls (lane C; docs/learn/launch/tp-all/SEAM.md). Through the console's own client (`ConsoleClient.request`: its session, its
 * errors), in a module of its own so that only the lazy pages that use it load it. Each is a route of docs/openapi.json.
 */
export class LearnPlannerApi {
  readonly client: ConsoleClient;

  constructor(client: ConsoleClient) {
    this.client = client;
  }

  settings = () => this.client.request<PlannerSettingsView>("/practice-admin/planner");
  sources = async () => (await this.client.request<{ subjects: readonly PlannerSource[] }>("/practice-admin/planner/sources")).subjects;
  save = (config: PlannerConfig, version: number) => this.client.request<PlannerSettingsView>("/practice-admin/planner", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ config, version }) });
}
