import type { UseQueryResult } from "@tanstack/react-query";
import type { ContestKind, ContestWhen, RatingPoint } from "@parikshaa/core/browser";
import type { PracticeClient } from "../practice/client.ts";
import { useLearnQuery } from "./data.tsx";

/**
 * Contests, the rest: its calls, and the hooks that read them (`useLearnQuery`, data.tsx). Lane F's own file (docs/learn/launch/tp-all/SEAM.md): in a module of
 * its own, so only the lazy pages that use it load it. Each call is a route of docs/openapi.json. The contest app's
 * pages call it too, with their own client (contest/after-api.ts holds what they read).
 */
export interface ListedContest {
  readonly kind: ContestKind;
  readonly slug: string;
  readonly title: string;
  readonly when: ContestWhen;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly problems: number;
  readonly people: number | null;
  readonly preset: string | null;
  readonly rated: boolean;
  readonly invited: boolean;
  readonly resultsOut: boolean;
  readonly mine: "registered" | "disqualified" | "took" | null;
  /** Went in: a result is there to see. */
  readonly entered: boolean;
  readonly result: { readonly rank: number; readonly field: number; readonly change: number } | null;
  readonly after: { readonly released: boolean; readonly practice: boolean };
}
export interface RunUnderWay {
  readonly id: string;
  readonly kind: ContestKind;
  readonly slug: string;
  readonly title: string;
  readonly startedAt: string;
  readonly endsAt: string;
}
export interface ContestListView {
  readonly title: string;
  readonly lede: string;
  readonly contests: readonly ListedContest[];
  readonly runs: readonly RunUnderWay[];
}
export interface ContestRatingView {
  readonly rating: number | null;
  readonly title: string;
  readonly best: number | null;
  readonly contests: number;
  readonly topThree: number;
  readonly next: { readonly name: string; readonly from: number; readonly toGo: number } | null;
  readonly bands: readonly { readonly from: number; readonly name: string }[];
  readonly history: readonly RatingPoint[];
}

export class ContestsApi {
  readonly client: PracticeClient;

  constructor(client: PracticeClient) {
    this.client = client;
  }

  readonly list = (): Promise<ContestListView> => this.client.request("/contest-list");
  readonly runs = (): Promise<{ readonly runs: readonly RunUnderWay[] }> => this.client.request("/contest-runs");
  readonly rating = (): Promise<ContestRatingView> => this.client.request("/contest-rating");
}

/** Every contest in one list (`contestOneList`); signed in, with my own standing. */
export const useContestList = (): UseQueryResult<ContestListView> => useLearnQuery(["contest-list"], (client) => new ContestsApi(client).list(), { session: false, staleTime: 30_000 });
/** My run under way (`contestVirtual`); signed in only. The one list brings it with it. */
export const useContestRuns = (enabled: boolean): UseQueryResult<{ readonly runs: readonly RunUnderWay[] }> => useLearnQuery(["contest-runs"], (client) => new ContestsApi(client).runs(), { enabled, staleTime: 30_000 });
/** My contest rating (`contestRating`); signed in only. */
export const useContestRating = (enabled: boolean): UseQueryResult<ContestRatingView> => useLearnQuery(["contest-rating"], (client) => new ContestsApi(client).rating(), { enabled, staleTime: 60_000 });
