import type { HelpIcon, HelpKind, HelpWords, OutageLevel, ReportKind, ReportStatus, ReportTopic } from "@parikshaa/core/browser";
import type { ConsoleClient } from "./api.ts";

/**
 * Reports, help pages and the status notice: the staff calls (lane E; docs/learn/launch/tp-all/SEAM.md). Through the console's own client (`ConsoleClient.request`: its session, its
 * errors), in a module of its own so that only the lazy pages that use it load it. Each is a route of docs/openapi.json.
 */

export interface DeskReport {
  readonly id: string;
  readonly kind: ReportKind;
  readonly ref: { readonly id: string; readonly slug: string; readonly title: string } | null;
  readonly topic: ReportTopic;
  readonly body: string;
  readonly status: ReportStatus;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly learner: { readonly id: string; readonly name: string; readonly email: string };
  readonly device: string | null;
  readonly assigned: { readonly id: string; readonly name: string } | null;
  readonly version: number;
  /** The learner wrote last. */
  readonly waiting: boolean;
  /** Other reports still open on the same problem or lesson. */
  readonly same: number;
}
export interface DeskMessage {
  readonly id: string;
  readonly author: "learner" | "staff";
  readonly body: string;
  readonly at: string;
  readonly internal: boolean;
  readonly staffName: string | null;
}
export interface DeskThread {
  readonly report: DeskReport;
  readonly messages: readonly DeskMessage[];
}
export interface QueueFilter {
  readonly status: ReportStatus | "waiting" | "done";
  readonly kind: ReportKind | "";
  readonly mine: boolean;
  readonly ref: string;
  readonly q: string;
}
export interface Queue {
  readonly counts: Readonly<Record<ReportStatus, number>>;
  readonly reports: readonly DeskReport[];
  readonly next: string | null;
}

export interface HelpCategory {
  readonly id: string;
  readonly slug: string;
  readonly title: HelpWords;
  readonly icon: HelpIcon;
  readonly position: number;
  readonly version: number;
}
export type CategoryDraft = Omit<HelpCategory, "id">;
export interface HelpBrief {
  readonly id: string;
  readonly slug: string;
  readonly categoryId: string;
  readonly kind: HelpKind;
  readonly title: HelpWords;
  readonly keywords: string;
  readonly position: number;
  readonly published: boolean;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
}
export interface HelpArticle extends HelpBrief {
  readonly body: HelpWords;
}
export type ArticleDraft = Omit<HelpArticle, "id" | "updatedBy" | "updatedAt">;

export interface Outage {
  readonly id: string;
  readonly level: OutageLevel;
  readonly title: string;
  readonly body: string;
  readonly startedAt: string;
  readonly fixedAt: string | null;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
}
export interface OutageDraft {
  readonly level: OutageLevel;
  readonly title: string;
  readonly body: string;
  readonly fixed: boolean;
  readonly version: number;
}

const send = (method: "POST" | "PUT" | "PATCH", body?: object): RequestInit => ({ method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
const at = (id: string) => encodeURIComponent(id);

export class LearnSupportApi {
  readonly client: ConsoleClient;

  constructor(client: ConsoleClient) {
    this.client = client;
  }

  queue(filter: QueueFilter, after: string | null): Promise<Queue> {
    const query = new URLSearchParams({ status: filter.status, mine: String(filter.mine) });
    if (filter.kind !== "") query.set("kind", filter.kind);
    if (filter.ref !== "") query.set("ref", filter.ref);
    if (filter.q.trim() !== "") query.set("q", filter.q.trim());
    if (after !== null) query.set("after", after);
    return this.client.request(`/practice-admin/reports?${query.toString()}`);
  }
  report(id: string): Promise<DeskThread> {
    return this.client.request(`/practice-admin/reports/${at(id)}`);
  }
  update(id: string, change: { readonly version: number; readonly status?: ReportStatus; readonly assigned?: "me" | null }): Promise<DeskThread> {
    return this.client.request(`/practice-admin/reports/${at(id)}`, send("PATCH", change));
  }
  reply(id: string, body: string, internal: boolean): Promise<DeskThread> {
    return this.client.request(`/practice-admin/reports/${at(id)}/messages`, send("POST", { body, internal }));
  }

  help(): Promise<{ readonly categories: readonly HelpCategory[]; readonly articles: readonly HelpBrief[] }> {
    return this.client.request("/practice-admin/help");
  }
  addStarter(): Promise<{ readonly added: number }> {
    return this.client.request("/practice-admin/help/starter", send("POST"));
  }
  saveCategory(id: string | null, draft: CategoryDraft): Promise<HelpCategory> {
    return id === null ? this.client.request("/practice-admin/help/categories", send("POST", draft)) : this.client.request(`/practice-admin/help/categories/${at(id)}`, send("PUT", draft));
  }
  async deleteCategory(id: string): Promise<void> {
    await this.client.request(`/practice-admin/help/categories/${at(id)}`, { method: "DELETE" });
  }
  article(id: string): Promise<HelpArticle> {
    return this.client.request(`/practice-admin/help/articles/${at(id)}`);
  }
  saveArticle(id: string | null, draft: ArticleDraft): Promise<HelpArticle> {
    return id === null ? this.client.request("/practice-admin/help/articles", send("POST", draft)) : this.client.request(`/practice-admin/help/articles/${at(id)}`, send("PUT", draft));
  }
  async deleteArticle(id: string): Promise<void> {
    await this.client.request(`/practice-admin/help/articles/${at(id)}`, { method: "DELETE" });
  }

  async outages(): Promise<readonly Outage[]> {
    return (await this.client.request<{ outages: Outage[] }>("/practice-admin/outages")).outages;
  }
  saveOutage(id: string | null, draft: OutageDraft): Promise<Outage> {
    return id === null ? this.client.request("/practice-admin/outages", send("POST", draft)) : this.client.request(`/practice-admin/outages/${at(id)}`, send("PUT", draft));
  }
  async deleteOutage(id: string): Promise<void> {
    await this.client.request(`/practice-admin/outages/${at(id)}`, { method: "DELETE" });
  }
}
