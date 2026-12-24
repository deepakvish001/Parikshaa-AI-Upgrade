import type { ProfileSectionId, SmartRule, SpaceSettings } from "@parikshaa/core/browser";
import type { ConsoleClient } from "./api.ts";

/**
 * Lists, profiles, companies and experiences: the staff calls (lane D; docs/learn/launch/tp-all/SEAM.md). Through the console's own client (`ConsoleClient.request`: its session, its
 * errors), in a module of its own so that only the lazy pages that use it load it. Each is a route of docs/openapi.json.
 */
export type { ProfileSectionId, SmartRule, SpaceSettings };
export interface Recipe {
  readonly id?: string;
  readonly title: string;
  readonly what: string;
  readonly rule: SmartRule;
  readonly shown: boolean;
}
export interface SpaceView {
  readonly config: SpaceSettings;
  readonly version: number;
  readonly updatedBy: string | null;
  readonly updatedAt: string | null;
  readonly recipes: readonly Recipe[];
  /** Which lists these are, sent back with a save. */
  readonly recipesMark: string;
}
export interface OpenedProfile {
  readonly learnerId: string;
  readonly username: string;
  readonly name: string;
  readonly openedAt: string | null;
  readonly views: number;
  readonly hiddenAt: string | null;
  readonly hiddenReason: string;
}
const send = (method: "PUT" | "POST", body: unknown): RequestInit => ({ method, body: JSON.stringify(body) });

export class LearnSpaceApi {
  readonly client: ConsoleClient;

  constructor(client: ConsoleClient) {
    this.client = client;
  }

  view = () => this.client.request<SpaceView>("/practice-admin/space");
  save = (config: SpaceSettings, version: number) => this.client.request<SpaceView>("/practice-admin/space", send("PUT", { config, version }));
  saveRecipes = (recipes: readonly Recipe[], recipesMark: string) => this.client.request<Pick<SpaceView, "recipes" | "recipesMark">>("/practice-admin/space/recipes", send("PUT", { recipes, recipesMark }));
  profiles = () => this.client.request<{ readonly profiles: readonly OpenedProfile[] }>("/practice-admin/space/profiles");
  hide = (learnerId: string, hidden: boolean, reason: string) => this.client.request<{ readonly ok: boolean }>(`/practice-admin/space/profiles/${encodeURIComponent(learnerId)}/hide`, send("POST", { hidden, reason }));
}
