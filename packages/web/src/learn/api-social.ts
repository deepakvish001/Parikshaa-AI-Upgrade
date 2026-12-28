import { useEffect } from "react";
import { useInfiniteQuery, useQueryClient, type InfiniteData } from "@tanstack/react-query";
import type { BoardPage, BoardPeriod, DiscussionPage, Post, PostSort, PostTarget, RatingBoard, ReportReason, Thread } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import type { PracticeClient } from "../practice/client.ts";
import { learnKey, useLearnData, useLearnQuery } from "./data.tsx";

/**
 * Leaderboard and discussion: its calls, and the hooks that read them (`useLearnQuery`, data.tsx). Lane B's own file (docs/learn/launch/tp-all/SEAM.md): in a module of
 * its own, so only the lazy pages that use it load it. Each call is a route of docs/openapi.json.
 */
export interface NewPost {
  readonly body: string;
  readonly spoiler: boolean;
  readonly parentId: string | null;
  readonly clientKey: string;
  readonly asProfile: boolean;
}
/** What is asked of the board by contest rating: a page, part of a name, a title. */
export interface RatingAsked {
  readonly page: number;
  readonly q: string;
  readonly title: string;
}
export interface ThreadPage {
  readonly kind: PostTarget;
  readonly slug: string;
  readonly title: string;
  readonly thread: Thread;
}

/** The API's own words for what it refused, where it said any. */
export const saidWhy = (error: unknown): string | null => {
  const message = error instanceof ApiError && error.status < 500 && error.code !== "invalid_request" ? error.detail["message"] : undefined;
  return typeof message === "string" ? message : null;
};

const send = (method: string, body?: unknown): RequestInit => ({ method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
const at = (id: string) => `/discussion-posts/${encodeURIComponent(id)}`;

export class SocialApi {
  readonly client: PracticeClient;

  constructor(client: PracticeClient) {
    this.client = client;
  }

  board(period: BoardPeriod, page: number): Promise<BoardPage> {
    return this.client.request(`/board?period=${period}&page=${page}`);
  }
  ratingBoard({ page, q, title }: RatingAsked): Promise<RatingBoard> {
    const asked = new URLSearchParams({ page: String(page), ...(q === "" ? {} : { q }), ...(title === "" ? {} : { title }) });
    return this.client.request(`/board/rating?${asked.toString()}`);
  }
  joinBoard(name: string, noticeVersion: number): Promise<BoardPage> {
    return this.client.request("/board/me", send("PUT", { name, adult: true, noticeVersion }));
  }
  leaveBoard(): Promise<void> {
    return this.client.request("/board/me", send("DELETE"));
  }

  discussion(kind: PostTarget, slug: string, sort: PostSort, cursor: string | null): Promise<DiscussionPage> {
    return this.client.request(`/discussion/${kind}/${encodeURIComponent(slug)}?sort=${sort}${cursor === null ? "" : `&cursor=${encodeURIComponent(cursor)}`}`);
  }
  thread(id: string): Promise<ThreadPage> {
    return this.client.request(at(id));
  }
  post(kind: PostTarget, slug: string, post: NewPost): Promise<Post> {
    return this.client.request(`/discussion/${kind}/${encodeURIComponent(slug)}`, send("POST", post));
  }
  edit(id: string, change: { readonly body: string; readonly spoiler: boolean; readonly unname?: boolean }): Promise<Post> {
    return this.client.request(at(id), send("PATCH", change));
  }
  remove(id: string): Promise<void> {
    return this.client.request(at(id), send("DELETE"));
  }
  /** Read up to one of its posts: a reply that came after it stays new. */
  seen(thread: string, upTo: string): Promise<unknown> {
    return this.client.request(`${at(thread)}/seen`, send("POST", { upTo }));
  }
  like(id: string, on: boolean): Promise<{ readonly likes: number; readonly liked: boolean }> {
    return this.client.request(`${at(id)}/like`, send("PUT", { on }));
  }
  report(id: string, reason: ReportReason, note: string): Promise<unknown> {
    return this.client.request(`${at(id)}/report`, send("POST", { reason, note }));
  }
}

/** The board by contest rating; the last answer stays on show while another page or name is read. */
export const useRatingBoard = (asked: RatingAsked, enabled = true) => useLearnQuery(["board-rating", asked], (client) => new SocialApi(client).ratingBoard(asked), { keepAt: 1, enabled, staleTime: 30_000 });
export const useBoard = (period: BoardPeriod, page: number, enabled = true) => useLearnQuery(["board", period, page], (client) => new SocialApi(client).board(period, page), { keepAt: 2, enabled });

/** A page's threads, page after page; a refetch reads each page again from where the one before it now ends. */
export function useDiscussion(kind: PostTarget, slug: string, sort: PostSort) {
  const { site, client, token, forget } = useLearnData();
  const query = useInfiniteQuery({
    queryKey: learnKey(site, "discussion", kind, slug, sort, token),
    queryFn: ({ pageParam }) => new SocialApi(client).discussion(kind, slug, sort, pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (page) => page.next,
    enabled: token !== null,
  });
  const ended = token !== null && query.error instanceof ApiError && query.error.status === 401;
  useEffect(() => {
    if (ended) forget();
  }, [ended, forget]);
  return query;
}

export const useThread = (id: string, enabled: boolean) => useLearnQuery(["discussion-thread", id], (client) => new SocialApi(client).thread(id), { enabled });

/** Everything of the discussion on this page read again, after a post, a reply or a delete. */
export function useDiscussionChanged(): () => Promise<unknown> {
  const { site } = useLearnData();
  const queryClient = useQueryClient();
  return () => Promise.all([queryClient.invalidateQueries({ queryKey: learnKey(site, "discussion") }), queryClient.invalidateQueries({ queryKey: learnKey(site, "discussion-thread") })]);
}

/** One post changed where it is already shown (a like), without reading the page again. */
export function usePatchPost(): (id: string, change: Partial<Post>) => void {
  const { site } = useLearnData();
  const queryClient = useQueryClient();
  return (id, change) => {
    const patch = (t: Thread): Thread => (t.id === id ? { ...t, ...change } : { ...t, replies: t.replies.map((r) => (r.id === id ? { ...r, ...change } : r)) });
    queryClient.setQueriesData<InfiniteData<DiscussionPage>>({ queryKey: learnKey(site, "discussion") }, (was) => (was === undefined ? was : { ...was, pages: was.pages.map((p) => ({ ...p, threads: p.threads.map(patch) })) }));
    queryClient.setQueriesData<ThreadPage>({ queryKey: learnKey(site, "discussion-thread") }, (was) => (was === undefined ? was : { ...was, thread: patch(was.thread) }));
  };
}
