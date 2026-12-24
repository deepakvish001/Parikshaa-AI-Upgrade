import type { BlogDraft, HallStatus, PublicPage, PublicPageId, PublicText, ReferralRewardState } from "@parikshaa/core/browser";
import type { ConsoleClient } from "./api.ts";

/**
 * Landing, blog, referral and hall of fame: the staff calls (lane H; docs/learn/launch/tp-all/SEAM.md). Through the console's own client (`ConsoleClient.request`: its session, its
 * errors), in a module of its own so that only the lazy pages that use it load it. Each is a route of docs/openapi.json.
 */

export interface PageRow {
  readonly id: PublicPageId;
  readonly version: number;
  readonly liveVersion: number | null;
  readonly updatedBy: string;
  readonly updatedAt: string;
  readonly publishedAt: string | null;
}
export interface SavedPage {
  readonly id: PublicPageId;
  readonly draft: PublicPage;
  readonly version: number;
  readonly liveVersion: number | null;
  readonly publishedAt: string | null;
}
export interface PostRow {
  readonly id: string;
  readonly slug: string;
  readonly title: PublicText;
  readonly tags: readonly string[];
  readonly featured: boolean;
  readonly live: boolean;
  readonly changed: boolean;
  readonly version: number;
  readonly views: number;
  readonly publishedAt: string | null;
  readonly updatedBy: string;
  readonly updatedAt: string;
}
export interface PostEdit extends PostRow {
  readonly draft: BlogDraft;
  readonly everPublished: boolean;
}
export interface HallRow {
  readonly storyId: string;
  readonly shownName: string;
  readonly company: string;
  readonly role: string;
  readonly story: string;
  readonly consentVersion: number;
  readonly consentAt: string;
  readonly status: HallStatus;
  readonly position: number;
  readonly decidedBy: string | null;
}
export interface CallbackRow {
  readonly id: string;
  readonly name: string;
  readonly phone: string;
  readonly question: string;
  readonly askedAt: string;
  readonly doneAt: string | null;
  readonly doneBy: string | null;
}
export interface CodeRow {
  readonly learnerId: string;
  readonly learner: string;
  readonly code: string;
  readonly createdAt: string;
  readonly stoppedAt: string | null;
  readonly friends: number;
}
export interface RewardRow {
  readonly orderId: string;
  readonly learner: string | null;
  readonly amountPaise: number;
  readonly state: ReferralRewardState;
  readonly earnedAt: string;
  readonly dueAt: string;
  readonly note: string;
  readonly decidedBy: string | null;
}

const send = (method: string, body?: object): RequestInit => ({ method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });

export class LearnPublicApi {
  readonly client: ConsoleClient;

  constructor(client: ConsoleClient) {
    this.client = client;
  }

  pages(): Promise<{ readonly rootSite: boolean; readonly callbacks: number | null; readonly pages: readonly PageRow[] }> {
    return this.client.request("/practice-admin/public/pages");
  }
  page(id: PublicPageId): Promise<SavedPage> {
    return this.client.request(`/practice-admin/public/pages/${id}`);
  }
  savePage(id: PublicPageId, draft: PublicPage, version: number): Promise<SavedPage> {
    return this.client.request(`/practice-admin/public/pages/${id}`, send("PUT", { draft, version }));
  }
  setPageLive(id: PublicPageId, live: boolean, version: number): Promise<SavedPage> {
    return this.client.request(`/practice-admin/public/pages/${id}/live`, send("POST", { live, version }));
  }
  async preview(kind: PublicPageId | "post", draft: PublicPage | BlogDraft, lang: "en" | "hg"): Promise<string> {
    return (await this.client.request<{ html: string }>("/practice-admin/public/preview", send("POST", { kind, draft, lang }))).html;
  }
  async posts(): Promise<readonly PostRow[]> {
    return (await this.client.request<{ posts: PostRow[] }>("/practice-admin/blog")).posts;
  }
  post(id: string): Promise<PostEdit> {
    return this.client.request(`/practice-admin/blog/${encodeURIComponent(id)}`);
  }
  savePost(id: string | null, draft: BlogDraft, version: number): Promise<PostRow> {
    return id === null ? this.client.request("/practice-admin/blog", send("POST", { draft })) : this.client.request(`/practice-admin/blog/${encodeURIComponent(id)}`, send("PUT", { draft, version }));
  }
  setPostLive(id: string, live: boolean, version: number): Promise<PostRow> {
    return this.client.request(`/practice-admin/blog/${encodeURIComponent(id)}/live`, send("POST", { live, version }));
  }
  async deletePost(id: string): Promise<void> {
    await this.client.request(`/practice-admin/blog/${encodeURIComponent(id)}`, send("DELETE"));
  }
  async hall(): Promise<readonly HallRow[]> {
    return (await this.client.request<{ entries: HallRow[] }>("/practice-admin/hall-of-fame")).entries;
  }
  /** `entry` as the list gave it: the server refuses to show a name staff have not read. */
  async decideHall(entry: HallRow, status: "shown" | "hidden", position: number): Promise<void> {
    await this.client.request(`/practice-admin/hall-of-fame/${encodeURIComponent(entry.storyId)}`, send("PUT", { status, position, seen: { shownName: entry.shownName, consentAt: entry.consentAt } }));
  }
  async callbacks(): Promise<readonly CallbackRow[]> {
    return (await this.client.request<{ callbacks: CallbackRow[] }>("/practice-admin/callbacks")).callbacks;
  }
  async closeCallback(id: string): Promise<void> {
    await this.client.request(`/practice-admin/callbacks/${encodeURIComponent(id)}/done`, send("POST"));
  }
  referral(): Promise<{ readonly codes: readonly CodeRow[]; readonly rewards: readonly RewardRow[] }> {
    return this.client.request("/practice-admin/referral");
  }
  async decideReward(orderId: string, state: "paid" | "void", note: string): Promise<void> {
    await this.client.request(`/practice-admin/referral/rewards/${encodeURIComponent(orderId)}`, send("PUT", { state, note }));
  }
  async stopCode(learnerId: string, stopped: boolean): Promise<void> {
    await this.client.request(`/practice-admin/referral/codes/${encodeURIComponent(learnerId)}`, send("PUT", { stopped }));
  }
}
