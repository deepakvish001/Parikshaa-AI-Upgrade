import type { BoardMemberRow, ModeratedPost, ModerationPage, ModerationSummary, ModerationView, Mute, SocialSettings } from "@parikshaa/core/browser";
import type { ConsoleClient } from "./api.ts";

/**
 * Leaderboard and moderation: the staff calls (lane B; docs/learn/launch/tp-all/SEAM.md). Through the console's own client (`ConsoleClient.request`: its session, its
 * errors), in a module of its own so that only the lazy pages that use it load it. Each is a route of docs/openapi.json.
 */
export interface StaffSocialSettings extends SocialSettings {
  readonly version: number;
  readonly updatedBy: string | null;
  readonly updatedAt: string | null;
  readonly leaderboardOn: boolean;
  /** Whether learners can open the page the leaderboard is on. */
  readonly achievementsOn: boolean;
  readonly discussionOn: boolean;
  /** The practice site's address, for links to Learn. */
  readonly site: string | null;
}
export interface PostAbout {
  readonly post: ModeratedPost;
  readonly thread: readonly ModeratedPost[];
  readonly mutes: readonly Mute[];
}

const send = (method: string, body?: unknown): RequestInit => ({ method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
const query = (parts: Readonly<Record<string, string | undefined>>) => {
  const q = new URLSearchParams(Object.entries(parts).flatMap(([k, v]) => (v === undefined || v === "" ? [] : [[k, v]])));
  return q.size === 0 ? "" : `?${q}`;
};
const post = (id: string, step = "") => `/practice-admin/discussion/posts/${encodeURIComponent(id)}${step}`;
const member = (id: string, step: string) => `/practice-admin/board/members/${encodeURIComponent(id)}/${step}`;

export class LearnSocialApi {
  readonly client: ConsoleClient;

  constructor(client: ConsoleClient) {
    this.client = client;
  }

  settings(): Promise<StaffSocialSettings> {
    return this.client.request("/practice-admin/social/settings");
  }
  saveSettings(settings: SocialSettings, version: number): Promise<unknown> {
    return this.client.request("/practice-admin/social/settings", send("PUT", { ...settings, version }));
  }

  members(q: string, cursor?: string): Promise<{ readonly members: readonly BoardMemberRow[]; readonly next: string | null }> {
    return this.client.request(`/practice-admin/board/members${query({ q, cursor })}`);
  }
  hideMember(id: string, reason: string): Promise<unknown> {
    return this.client.request(member(id, "hide"), send("POST", { reason }));
  }
  showMember(id: string): Promise<unknown> {
    return this.client.request(member(id, "show"), send("POST"));
  }
  askRename(id: string): Promise<unknown> {
    return this.client.request(member(id, "rename"), send("POST"));
  }

  /** `on`: whether the discussion is on. */
  summary(): Promise<ModerationSummary & { readonly on: boolean }> {
    return this.client.request("/practice-admin/discussion/summary");
  }
  posts(view: ModerationView, q: string, cursor?: string): Promise<ModerationPage> {
    return this.client.request(`/practice-admin/discussion${query({ view, q, cursor })}`);
  }
  about(id: string): Promise<PostAbout> {
    return this.client.request(post(id));
  }
  keep(id: string): Promise<unknown> {
    return this.client.request(post(id, "/keep"), send("POST"));
  }
  hide(id: string, reason: string): Promise<unknown> {
    return this.client.request(post(id, "/hide"), send("POST", { reason }));
  }
  show(id: string): Promise<unknown> {
    return this.client.request(post(id, "/show"), send("POST"));
  }
  spoiler(id: string, on: boolean): Promise<unknown> {
    return this.client.request(post(id, "/spoiler"), send("POST", { on }));
  }
  reply(id: string, body: string): Promise<unknown> {
    return this.client.request(post(id, "/reply"), send("POST", { body, spoiler: false }));
  }

  async mutes(): Promise<readonly Mute[]> {
    return (await this.client.request<{ mutes: readonly Mute[] }>("/practice-admin/discussion/mutes")).mutes;
  }
  mute(learnerId: string, days: number, reason: string): Promise<unknown> {
    return this.client.request("/practice-admin/discussion/mutes", send("POST", { learnerId, days, reason }));
  }
  lift(id: string): Promise<unknown> {
    return this.client.request(`/practice-admin/discussion/mutes/${encodeURIComponent(id)}/lift`, send("POST"));
  }
}
