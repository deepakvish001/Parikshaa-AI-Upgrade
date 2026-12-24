import type { ContestKind, ContestLearnSettings } from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient } from "./api.ts";

/**
 * Contest rating and practice after a contest: the staff calls (lane F; docs/learn/launch/tp-all/SEAM.md). Through the console's own client (`ConsoleClient.request`: its session, its
 * errors), in a module of its own so that only the lazy pages that use it load it. Each is a route of docs/openapi.json.
 */
export interface StaffContest {
  readonly kind: ContestKind;
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly state: string;
  readonly rated: boolean;
  readonly releasedAt: string | null;
  readonly releasedBy: string | null;
  readonly runsOpen: boolean;
  readonly ratedAt: string | null;
  readonly ratedField: number | null;
  readonly ratingHeld: boolean;
  readonly problems: { readonly total: number; readonly inBank: number; readonly shown: number; readonly withEditorial: number; readonly noEditorial: readonly string[] };
}
export interface StoredSettings extends ContestLearnSettings {
  readonly version: number;
  readonly updatedBy: string | null;
  readonly updatedAt: string | null;
}
export interface ContestLearnView {
  readonly settings: StoredSettings;
  readonly features: { readonly rating: boolean; readonly runs: boolean; readonly oneList: boolean };
  readonly spread: readonly { readonly from: number; readonly learners: number }[];
  readonly contests: readonly StaffContest[];
}
export interface RatingChange {
  readonly name: string;
  readonly rank: number;
  readonly before: number;
  readonly after: number;
}

export class LearnContestsApi {
  readonly client: ConsoleClient;

  constructor(client: ConsoleClient) {
    this.client = client;
  }

  readonly view = (): Promise<ContestLearnView> => this.client.request("/practice-admin/contest-learn");
  readonly saveSettings = (settings: ContestLearnSettings, version: number): Promise<StoredSettings> => this.client.request("/practice-admin/contest-learn/settings", { method: "PUT", body: JSON.stringify({ ...settings, version }) });
  readonly release = (c: Pick<StaffContest, "kind" | "id">): Promise<{ readonly shown: number; readonly problems: number }> => this.client.request(`${at(c)}/release`, { method: "POST" });
  readonly setRuns = (c: Pick<StaffContest, "kind" | "id">, open: boolean): Promise<void> => this.client.request(`${at(c)}/runs`, { method: "PUT", body: JSON.stringify({ open }) });
  readonly changes = (id: string): Promise<{ readonly changes: readonly RatingChange[] }> => this.client.request(`/practice-admin/contest-ratings/${encodeURIComponent(id)}`);
  readonly rate = (id: string): Promise<{ readonly field: number }> => this.client.request(`/practice-admin/contest-ratings/${encodeURIComponent(id)}/rate`, { method: "POST" });
  readonly undo = (id: string): Promise<{ readonly learners: number }> => this.client.request(`/practice-admin/contest-ratings/${encodeURIComponent(id)}/undo`, { method: "POST" });
}

const at = (c: Pick<StaffContest, "kind" | "id">) => `/practice-admin/contest-learn/${c.kind}/${encodeURIComponent(c.id)}`;

export const failed = (error: unknown): string => (error instanceof ConsoleError ? (error.detail ?? "That did not work. Try again.") : "Could not reach the server. Check the connection and try again.");
