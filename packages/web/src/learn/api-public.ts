import { useMutation, useQueryClient, type UseMutationResult, type UseQueryResult } from "@tanstack/react-query";
import type { BlogCard, HallStatus, PublicPage, PublicText, ReferralRewardState } from "@parikshaa/core/browser";
import type { PracticeClient } from "../practice/client.ts";
import { learnKey, useLearnData, useLearnQuery } from "./data.tsx";

/**
 * Blog, pricing, referral and hall of fame: its calls, and the hooks that read them (`useLearnQuery`, data.tsx). Lane H's own file (docs/learn/launch/tp-all/SEAM.md): in a module of
 * its own, so only the lazy pages that use it load it. Each call is a route of docs/openapi.json.
 */

export interface BlogList {
  readonly page: PublicPage;
  readonly posts: readonly BlogCard[];
  readonly total: number;
  readonly tags: readonly string[];
}
export interface BlogPost {
  readonly card: BlogCard;
  readonly body: PublicText;
  readonly next: readonly BlogCard[];
}
export interface PricingView {
  readonly page: PublicPage;
  /** The learner's own open request to be rung. */
  readonly callback: { readonly phone: string; readonly askedAt: string } | null;
}
export interface HallStory {
  readonly id: string;
  readonly name: string;
  readonly company: string;
  readonly role: string;
  readonly story: string;
}
export interface HallOwn {
  readonly storyId: string;
  readonly company: string;
  readonly role: string;
  readonly authorName: string;
  readonly storyStatus: "pending" | "published" | "rejected";
  readonly shownName: string | null;
  readonly status: HallStatus | null;
  readonly consentAt: string | null;
}
export interface Hall {
  readonly page: PublicPage;
  readonly entries: readonly HallStory[];
  readonly mine: readonly HallOwn[];
  readonly consent: { readonly version: number; readonly text: string };
}
export interface ReferralView {
  readonly page: PublicPage;
  readonly code: string | null;
  readonly stopped: boolean;
  readonly link: string | null;
  readonly earnedPaise: number;
  readonly pendingPaise: number;
  readonly paidPaise: number;
  readonly history: readonly { readonly amountPaise: number; readonly state: ReferralRewardState; readonly earnedAt: string; readonly dueAt: string; readonly note: string }[];
  readonly example: { readonly plan: string; readonly listPaise: number; readonly friendPaysPaise: number; readonly withoutGstPaise: number; readonly rewardPaise: number } | null;
}

export class PublicApi {
  readonly client: PracticeClient;

  constructor(client: PracticeClient) {
    this.client = client;
  }

  blog(q: string, tag: string | null, offset: number): Promise<BlogList> {
    const query = new URLSearchParams({ ...(q === "" ? {} : { q }), ...(tag === null ? {} : { tag }), ...(offset === 0 ? {} : { offset: String(offset) }) }).toString();
    return this.client.request(`/blog${query === "" ? "" : `?${query}`}`);
  }
  post(slug: string): Promise<BlogPost> {
    return this.client.request(`/blog/${encodeURIComponent(slug)}`);
  }
  pricing(): Promise<PricingView> {
    return this.client.request("/pricing");
  }
  askCallback(asked: { readonly name: string; readonly phone: string; readonly question: string }): Promise<void> {
    return this.client.request("/pricing/callback", { method: "PUT", body: JSON.stringify(asked) });
  }
  dropCallback(): Promise<void> {
    return this.client.request("/pricing/callback", { method: "DELETE" });
  }
  hall(): Promise<Hall> {
    return this.client.request("/hall-of-fame");
  }
  agree(storyId: string, name: string, consentVersion: number): Promise<void> {
    return this.client.request(`/hall-of-fame/${encodeURIComponent(storyId)}`, { method: "PUT", body: JSON.stringify({ agreed: true, name, consentVersion }) });
  }
  leave(storyId: string): Promise<void> {
    return this.client.request(`/hall-of-fame/${encodeURIComponent(storyId)}`, { method: "DELETE" });
  }
  referral(): Promise<ReferralView> {
    return this.client.request("/referral");
  }
  makeLink(): Promise<ReferralView> {
    return this.client.request("/referral", { method: "POST" });
  }
}

/** The list keeps showing what it has while another search or page comes (`keepAt`: the place in its key). */
export const useBlog = (q: string, tag: string | null, offset: number): UseQueryResult<BlogList> => useLearnQuery(["blog", `${q}|${tag ?? ""}|${offset}`], (client) => new PublicApi(client).blog(q, tag, offset), { session: false, keepAt: 1 });
export const useBlogPost = (slug: string): UseQueryResult<BlogPost> => useLearnQuery(["blog-post", slug], (client) => new PublicApi(client).post(slug), { session: false, staleTime: 5 * 60_000 });
export const usePricing = (): UseQueryResult<PricingView> => useLearnQuery(["pricing"], (client) => new PublicApi(client).pricing(), { session: false });
export const useHall = (): UseQueryResult<Hall> => useLearnQuery(["hall-of-fame"], (client) => new PublicApi(client).hall(), { session: false });
export const useReferral = (): UseQueryResult<ReferralView> => useLearnQuery(["referral"], (client) => new PublicApi(client).referral(), { session: false });

/** A change to the learner's place in the hall of fame, their link or their request to be rung: what it touches is read again. */
export function usePublicChange<T>(act: (api: PublicApi) => Promise<T>, key: "hall-of-fame" | "referral" | "pricing"): UseMutationResult<T, Error, void> {
  const { client, site } = useLearnData();
  const queries = useQueryClient();
  return useMutation({ mutationFn: () => act(new PublicApi(client)), onSuccess: () => queries.invalidateQueries({ queryKey: learnKey(site, key) }) });
}
