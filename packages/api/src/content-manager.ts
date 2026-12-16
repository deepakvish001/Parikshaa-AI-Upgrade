import type { ContentStore } from "@parikshaa/store";

/**
 * The console's content manager (plans P17, P26 and P29a-lite; TUF-PARITY-PLAN §4 TP1 lane L6;
 * docs/learn/launch/tp1/map-console.md C1): every content item in one list (type, state, languages, "missing
 * Hinglish"), an item's page with its last report, and a JSON editor that saves a draft through the same gates as an
 * upload. Nothing here publishes: publishing stays POST /practice-admin/content/publish (a reviewer's).
 *
 * Seam (S0b): the shapes; lane L6 fills them from ContentStore (a keyset page over content_items without the item
 * body, counts by type and state, an item with its report).
 */

export const CONTENT_ITEM_TYPES = ["dsa", "sql", "mcq", "lesson"] as const;
export type ContentItemType = (typeof CONTENT_ITEM_TYPES)[number];
export const CONTENT_ITEM_STATES = ["draft", "published", "changed"] as const;
export type ContentItemState = (typeof CONTENT_ITEM_STATES)[number];

export interface ContentItemRow {
  readonly namespace: "problem" | "lesson";
  readonly slug: string;
  readonly type: string;
  readonly title: string;
  /** draft: never published; published: the live version is the latest; changed: a draft newer than the live one. */
  readonly state: ContentItemState;
  /** Its own language first, then its translations. */
  readonly languages: readonly string[];
  readonly version: number;
  readonly hash: string;
  readonly publishedVersion: number | null;
  readonly updatedAt: string;
}

export interface ContentItemSummary {
  readonly counts: readonly { readonly type: string; readonly state: ContentItemState; readonly n: number }[];
  /** Items with no Hinglish yet. */
  readonly missingHinglish: number;
}

export class ContentManager {
  readonly #store: ContentStore;

  constructor(options: { readonly store: ContentStore }) {
    this.#store = options.store;
  }

  /** The store lane L6 reads. */
  get store(): ContentStore {
    return this.#store;
  }

  // ---- TP1 L6 ----
  // ---- end L6 ----
}
