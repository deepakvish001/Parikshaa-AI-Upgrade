import type { UseQueryResult } from "@tanstack/react-query";
import type { ContestKind, ContestWhen, RatingPoint } from "@parikshaa/core/browser";
import type { ContestAfterView } from "../contest/after-api.ts";
import { ContestClient, type ContestCard } from "../contest/client.ts";
import type { PracticeClient } from "../practice/client.ts";
import { useLearnData, useLearnQuery } from "./data.tsx";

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
  readonly after = (kind: ContestKind, slug: string): Promise<ContestAfterView> => this.client.request(`/contest-after/${kind}/${encodeURIComponent(slug)}`);
}

/** Every contest in one list (`contestOneList`); signed in, with my own standing. */
export const useContestList = (): UseQueryResult<ContestListView> => useLearnQuery(["contest-list"], (client) => new ContestsApi(client).list(), { session: false, staleTime: 30_000 });
/** My run under way (`contestVirtual`); signed in only. The one list brings it with it. */
export const useContestRuns = (enabled: boolean): UseQueryResult<{ readonly runs: readonly RunUnderWay[] }> => useLearnQuery(["contest-runs"], (client) => new ContestsApi(client).runs(), { enabled, staleTime: 30_000 });
/** My contest rating (`contestRating`); signed in only. */
export const useContestRating = (enabled: boolean): UseQueryResult<ContestRatingView> => useLearnQuery(["contest-rating"], (client) => new ContestsApi(client).rating(), { enabled, staleTime: 60_000 });

/** A past contest's problems, for the ones to warm up on (`contestVirtual`). */
export const useContestAfter = (kind: ContestKind, slug: string): UseQueryResult<ContestAfterView> => useLearnQuery(["contest-after", kind, slug], (client) => new ContestsApi(client).after(kind, slug), { session: false, staleTime: 5 * 60_000 });

/** A proctored contest as the one list has it: its own list says nothing of a place, nor of who went in, so its result is offered to anyone, as the contest app does. */
const asListed = (c: ContestCard, practice: boolean): ListedContest => ({
  kind: "proctored",
  slug: c.slug,
  title: c.title,
  when: c.state === "scheduled" ? "upcoming" : c.state === "live" ? "live" : "past",
  startsAt: c.startsAt,
  endsAt: c.endsAt,
  problems: c.problems,
  people: c.registered,
  preset: c.preset,
  rated: c.rated,
  invited: c.eligibilityKind !== "open",
  resultsOut: c.state === "published",
  mine: c.mine === null || c.mine.state === "withdrawn" ? null : c.mine.state,
  entered: true,
  result: null,
  after: { released: c.state === "published", practice: practice && c.state === "published" },
});
/** The site's proctored contests, for the same page; `practice`: a past one can be run again (`contestVirtual`). Through the contest client, whose answers set the clock a live one counts down by. */
export function useProctoredList(practice: boolean): UseQueryResult<readonly ListedContest[]> {
  const { site, token } = useLearnData();
  return useLearnQuery(["proctored-list", practice], async () => (await new ContestClient(site, { learner: () => token }).contests()).map((c) => asListed(c, practice)), { session: false, staleTime: 30_000 });
}
