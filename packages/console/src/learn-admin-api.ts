import type { CatalogNodeDraft, CatalogWidget, StaffCard, StaffCatalog, StaffItem, StaffNode } from "@parikshaa/core/browser";
import type { ConsoleClient } from "./api.ts";

/**
 * The console's TP1 staff calls (docs/learn/launch/tp1/TP1-PLAN.md §3 S0b; migrations 0099, 0100): Learn's catalog
 * builder, the content manager (P17, P26, P29a-lite), peer-solution moderation, the problem-of-the-day fill and the
 * picture library (P28). Each is a route of docs/openapi.json (learn-admin-api.test.ts). Through the console's own
 * client (`ConsoleClient.request`: its session, its errors), in a module of its own so that only the lazy pages that
 * use it load it, and the console's first chunk stays within its budget.
 */
export class LearnAdminApi {
  readonly #client: ConsoleClient;

  constructor(client: ConsoleClient) {
    this.#client = client;
  }

  /** Fill the problem of the day from `from` for `days` days from a list, skipping days already set (`content:publish`). */
  fillPotd(from: string, days: number, problemIds: readonly string[]): Promise<PotdFill> {
    return this.#client.request("/practice-admin/potd/fill", { method: "POST", body: JSON.stringify({ from, days, problemIds }) });
  }

  /** Learn's catalog, whole (`content:read`); `builtIn` while the site has no rows. */
  catalog(): Promise<StaffCatalog> {
    return this.#client.request("/practice-admin/catalog");
  }

  /** Make a catalog node, unpublished (`content:edit`). */
  createCatalogNode(draft: CatalogNodeDraft): Promise<StaffNode> {
    return this.#client.request("/practice-admin/catalog/nodes", { method: "POST", body: JSON.stringify(draft) });
  }

  /** Change a node; `version` as read (409 `stale` when someone saved since). */
  saveCatalogNode(id: string, draft: CatalogNodeDraft, version: number): Promise<StaffNode> {
    return this.#client.request(`/practice-admin/catalog/nodes/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify({ ...draft, version }) });
  }

  /** Publish or unpublish a node (`content:publish`, two-step sign-in). */
  publishCatalogNode(id: string, published: boolean, version: number): Promise<StaffNode> {
    return this.#client.request(`/practice-admin/catalog/nodes/${encodeURIComponent(id)}/${published ? "publish" : "unpublish"}`, { method: "POST", body: JSON.stringify({ version }) });
  }

  /** Reorder a node's children: every child's id once (one drop). */
  orderCatalogChildren(id: string, order: readonly string[], version: number): Promise<StaffNode> {
    return this.#client.request(`/practice-admin/catalog/nodes/${encodeURIComponent(id)}/children`, { method: "PUT", body: JSON.stringify({ order, version }) });
  }

  moveCatalogNode(id: string, parentId: string, position: number, version: number): Promise<StaffNode> {
    return this.#client.request(`/practice-admin/catalog/nodes/${encodeURIComponent(id)}/move`, { method: "POST", body: JSON.stringify({ parentId, position, version }) });
  }

  /** A roadmap step's cards, whole: a course or a sheet by id, or a widget. */
  setStepCards(stepId: string, cards: readonly ({ readonly targetId: string } | { readonly widget: CatalogWidget })[]): Promise<readonly StaffCard[]> {
    return this.#client.request(`/practice-admin/catalog/steps/${encodeURIComponent(stepId)}/cards`, { method: "PUT", body: JSON.stringify({ cards }) });
  }

  /** A hand-picked section's items, whole. */
  setCatalogItems(nodeId: string, items: readonly CatalogItemDraft[]): Promise<readonly StaffItem[]> {
    return this.#client.request(`/practice-admin/catalog/nodes/${encodeURIComponent(nodeId)}/items`, { method: "PUT", body: JSON.stringify({ items }) });
  }

  async deleteCatalogNode(id: string): Promise<void> {
    await this.#client.request(`/practice-admin/catalog/nodes/${encodeURIComponent(id)}`, { method: "DELETE" });
  }

  /** Copy the built-in launch catalog into this site's rows (`content:publish`); idempotent. */
  seedCatalog(): Promise<StaffCatalog> {
    return this.#client.request("/practice-admin/catalog/seed", { method: "POST", body: JSON.stringify({ template: "dsa-cp-launch" }) });
  }

  /** Every content item, a page at a time (`content:read`). */
  contentItems(filter: ContentItemFilter = {}): Promise<ContentItemPage> {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(filter)) if (value !== undefined) query.set(key, String(value));
    const q = query.toString();
    return this.#client.request(`/practice-admin/content/items${q === "" ? "" : `?${q}`}`);
  }

  contentItemSummary(): Promise<ContentItemSummary> {
    return this.#client.request("/practice-admin/content/items/summary");
  }

  contentItem(namespace: "problem" | "lesson", slug: string): Promise<ContentItemDetail> {
    return this.#client.request(`/practice-admin/content/items/${namespace}/${encodeURIComponent(slug)}`);
  }

  /** Check an item against the format and the gates, saving nothing. */
  checkContentItem(item: unknown): Promise<ContentCheck> {
    return this.#client.request("/practice-admin/content/check", { method: "POST", body: JSON.stringify({ item }) });
  }

  createContentItem(item: unknown): Promise<ContentDraftSaved> {
    return this.#client.request("/practice-admin/content/items", { method: "POST", body: JSON.stringify({ item }) });
  }

  /** A new draft version; `expect` as read (409 `stale`). Publishing stays `publishContent` (a reviewer's). */
  saveContentDraft(namespace: "problem" | "lesson", slug: string, item: unknown, expect: { readonly version: number; readonly hash: string }): Promise<ContentDraftSaved> {
    return this.#client.request(`/practice-admin/content/items/${namespace}/${encodeURIComponent(slug)}/draft`, { method: "PUT", body: JSON.stringify({ item, expect }) });
  }

  /** The problems that have listed solutions, the last listed first: a moderator reads no problem bank. */
  async peerSolutionProblems(): Promise<readonly PeerSolutionProblem[]> {
    return (await this.#client.request<{ problems: PeerSolutionProblem[] }>("/practice-admin/solutions/problems")).problems;
  }

  /** A problem's listed peer solutions, hidden ones too (`content:review`, or a Moderator's `community:moderate`). */
  async peerSolutions(problemId: string): Promise<readonly StaffPeerSolution[]> {
    return (await this.#client.request<{ solutions: StaffPeerSolution[] }>(`/practice-admin/solutions?problem=${encodeURIComponent(problemId)}`)).solutions;
  }

  /** The picture library (503 `not_configured` until pictures are set up). */
  async pictures(): Promise<readonly LibraryPicture[]> {
    return (await this.#client.request<{ pictures: LibraryPicture[] }>("/practice-admin/content/media")).pictures;
  }

  addPicture(data: string, alt: { readonly en: string; readonly "hi-Latn"?: string | null }): Promise<LibraryPicture> {
    return this.#client.request("/practice-admin/content/media", { method: "POST", body: JSON.stringify({ data, alt }) });
  }

  async deletePicture(id: string): Promise<void> {
    await this.#client.request(`/practice-admin/content/media/${encodeURIComponent(id)}`, { method: "DELETE" });
  }

  // ---- TP1 L1 ----
  /** Put the hubs, the courses or the sheets in this order (the Courses page's): every one of the kind once; `was`, the order read (409 stale once it is not). */
  orderCatalogRoots(kind: "hub" | "course" | "sheet", order: readonly string[], was: readonly string[]): Promise<StaffCatalog> {
    return this.#client.request("/practice-admin/catalog/order", { method: "PUT", body: JSON.stringify({ kind, order, was }) });
  }
  // ---- end L1 ----
  // ---- TP1 L6 ----
  // ---- end L6 ----
  // ---- TP1 L7 ----
  /**
   * Hide a peer solution, or show it again, with the moderator's reason (`content:review`). The route's body is
   * `{hidden}` and its audit entry names who did it; `reason` is sent for the server to keep once the route takes it.
   */
  moderatePeerSolution(id: string, hidden: boolean, reason: string): Promise<StaffPeerSolution> {
    return this.#client.request(`/practice-admin/solutions/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify({ hidden, reason }) });
  }
  // ---- end L7 ----
}

export interface PotdFill {
  readonly set: readonly { readonly day: string; readonly problemId: string }[];
  readonly skipped: readonly string[];
}

/** A hand-picked item as the console writes it: a problem or a lesson, a tier override, resources. */
export interface CatalogItemDraft {
  readonly problemId?: string;
  readonly lessonId?: string;
  readonly tier?: 1 | 2 | 3 | null;
  readonly extras?: { readonly video?: { readonly url: string } | null; readonly links?: readonly { readonly href: string; readonly label: string }[] };
}

export type ContentItemState = "draft" | "published" | "changed";

export interface ContentItemFilter {
  readonly type?: "dsa" | "sql" | "web" | "mcq" | "lesson";
  readonly state?: ContentItemState;
  readonly lang?: "missing-hi-Latn";
  readonly q?: string;
  readonly after?: string;
  readonly limit?: number;
}

export interface ContentItemRow {
  readonly namespace: "problem" | "lesson";
  readonly slug: string;
  readonly type: string;
  readonly title: string;
  readonly state: ContentItemState;
  /** Its own language first, then its translations. */
  readonly languages: readonly string[];
  readonly version: number;
  readonly hash: string;
  readonly publishedVersion: number | null;
  readonly updatedAt: string;
}

export interface ContentItemPage {
  readonly items: readonly ContentItemRow[];
  readonly next: string | null;
}

export interface ContentItemSummary {
  readonly counts: readonly { readonly type: string; readonly state: ContentItemState; readonly n: number }[];
  readonly missingHinglish: number;
}

export interface ContentGateProblem {
  readonly gate: string;
  readonly path: string | null;
  readonly message: string;
}

export interface ContentItemDetail extends ContentItemRow {
  readonly item: unknown;
  readonly problems: readonly ContentGateProblem[];
  readonly warnings: readonly string[];
  readonly checkedAt: string | null;
}

export interface ContentCheck {
  readonly ok: boolean;
  readonly problems: readonly ContentGateProblem[];
  readonly warnings: readonly string[];
}

export interface ContentDraftSaved {
  readonly namespace: "problem" | "lesson";
  readonly slug: string;
  readonly version: number;
  readonly hash: string;
}

export interface PeerSolutionProblem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly listed: number;
}

export interface StaffPeerSolution {
  readonly id: string;
  readonly problem: string;
  readonly learner: string;
  readonly language: string;
  readonly source: string;
  readonly createdAt: string;
  readonly hiddenAt: string | null;
  readonly hiddenBy: string | null;
}

export interface LibraryPicture {
  readonly id: string;
  readonly alt: { readonly en: string; readonly "hi-Latn": string | null };
  readonly width: number;
  readonly height: number;
  readonly bytes: number;
  readonly url: string;
  readonly createdAt: string;
}
