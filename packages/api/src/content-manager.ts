import type { OrgId } from "@parikshaa/core";
import type { ContentNamespace, ContentStore, ContentType, GateProblem } from "@parikshaa/store";
import { collectMedia } from "./content-media-refs.js";

/**
 * The console's content manager (plans P17, P26 and P29a-lite; TUF-PARITY-PLAN §4 TP1 lane L6;
 * docs/learn/launch/tp1/map-console.md C1): every content item in one list (type, state, languages, "missing
 * Hinglish"), an item's page with its last report, and a JSON editor that saves a draft through the same gates as an
 * upload. Nothing here publishes: publishing stays POST /practice-admin/content/publish (a reviewer's).
 *
 * Seam (S0b): the shapes; lane L6 fills them from ContentStore (a keyset page over content_items without the item
 * body, counts by type and state, an item with its report).
 */

export const CONTENT_ITEM_TYPES = ["dsa", "sql", "web", "mcq", "lesson"] as const;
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
  /** A page of the list, newest change first. `after`: the last page's `next` (InvalidCursor when it is not one). */
  async list(orgId: OrgId, filter: ContentItemFilter): Promise<{ readonly items: readonly ContentItemRow[]; readonly next: string | null }> {
    const page = await this.#store.catalog(orgId, {
      ...(filter.type === undefined ? {} : { types: [STORE_TYPE[filter.type]] }),
      ...(filter.state === undefined ? {} : { state: filter.state }),
      ...(filter.lang === undefined ? {} : { lacking: HINGLISH }),
      ...(filter.q === undefined ? {} : { q: filter.q }),
      after: filter.after ?? null,
      limit: filter.limit ?? 50,
    });
    return { items: page.items.map((r) => ({ ...r, type: shortType(r.type) })), next: page.next };
  }

  async summary(orgId: OrgId): Promise<ContentItemSummary> {
    const s = await this.#store.summary(orgId, HINGLISH);
    return { counts: s.counts.map((c) => ({ ...c, type: shortType(c.type) })), missingHinglish: s.lacking };
  }

  /** An item's page: its latest version whole, what is live, and its slug's last report (a failed save's included). Null: nothing kept. */
  async detail(orgId: OrgId, namespace: ContentNamespace, slug: string): Promise<ContentItemDetail | null> {
    const d = await this.#store.detail(orgId, namespace, slug);
    if (d === null) return null;
    const state = d.state === "published" ? "published" : d.publishedVersion === null ? "draft" : "changed";
    return {
      namespace: d.namespace,
      slug: d.slug,
      type: shortType(d.type),
      title: d.title,
      state,
      languages: d.languages,
      version: d.version,
      hash: d.hash,
      publishedVersion: d.publishedVersion,
      updatedAt: d.updatedAt,
      item: d.item,
      problems: (d.report?.problems ?? []).map(locate),
      warnings: d.report?.warnings ?? d.warnings,
      checkedAt: d.report?.checkedAt ?? null,
      uploadId: d.uploadId,
      publishedHash: d.publishedHash,
      publishedAt: d.publishedAt,
      publishedBy: d.publishedBy?.name ?? null,
      report: d.report === null ? null : { uploadId: d.report.uploadId, version: d.report.version, hash: d.report.hash, status: d.report.status },
      places: placesOf(d.item),
      notEditable: notEditable(d.type, d.item),
    };
  }
  // ---- end L6 ----
}

// ---- TP1 L6 ----
/** The language an item may lack in the list's filter (owner, 16 Dec: content is English and Hinglish). */
export const HINGLISH = "hi-Latn";

const STORE_TYPE: Record<ContentItemType, ContentType> = { dsa: "dsa-problem", sql: "sql-problem", web: "web-problem", mcq: "mcq", lesson: "lesson" };
/** The list's type words: `dsa`, `sql`, `mcq`, `lesson`; a project or a system-design case as the store names it. */
export const shortType = (type: string): string => (type === "dsa-problem" ? "dsa" : type === "sql-problem" ? "sql" : type === "web-problem" ? "web" : type);

export interface ContentItemFilter {
  readonly type?: ContentItemType | undefined;
  readonly state?: ContentItemState | undefined;
  readonly lang?: "missing-hi-Latn" | undefined;
  readonly q?: string | undefined;
  readonly after?: string | undefined;
  readonly limit?: number | undefined;
}

export interface LocatedProblem {
  readonly gate: string;
  /** Where in the item, as the message starts with it (`tags.topics`, `translations.hi-Latn.title`); null when it names no field. */
  readonly path: string | null;
  readonly message: string;
}

export interface ContentItemDetail extends ContentItemRow {
  readonly item: unknown;
  readonly problems: readonly LocatedProblem[];
  readonly warnings: readonly string[];
  readonly checkedAt: string | null;
  /** The upload the latest version came from: what Publish names. */
  readonly uploadId: string;
  readonly publishedHash: string | null;
  readonly publishedAt: string | null;
  readonly publishedBy: string | null;
  /** The slug's last report, if a later save than the kept version made it (a failed or waiting one). */
  readonly report: { readonly uploadId: string; readonly version: number; readonly hash: string; readonly status: string } | null;
  /** Where its placement puts it: track, module, position. */
  readonly places: readonly { readonly track: string; readonly module: string; readonly position: number | null }[];
  /** Why the editor cannot save it as it is kept (see `notEditable`); null when it can. */
  readonly notEditable: string | null;
}

/**
 * Why an item cannot go through the JSON editor as it is, or null when it can. The editor sends one item with no files
 * beside it, so a picture named by its `file` (one a bundle carried) cannot be read again, and a lesson whose hands-on
 * tests were moved to storage (`storedTests`) no longer holds the tests its format asks for. Either would fail at
 * intake, an untouched save too (its hash was taken over the files and the inline tests). The way out: name each
 * picture from the library by its `media` id, and upload a lesson with stored tests again as a bundle.
 */
export function notEditable(type: ContentType, item: unknown): string | null {
  const files = collectMedia(type, item).entries.filter((e) => e.file !== undefined);
  if (files.length > 0) {
    return `${files.map((e) => e.label).join(", ")} ${files.length === 1 ? "names its picture" : "name their pictures"} by a file from its upload, which the editor cannot send: name ${files.length === 1 ? "it" : "each"} from the picture library by its "media" id instead, or upload the item again as a bundle`;
  }
  const handsOn = isObject(item) && Array.isArray(item.hands_on) ? item.hands_on : [];
  const stored = handsOn.flatMap((task, i) => (isObject(task) && "storedTests" in task ? [`hands_on[${i}]`] : []));
  if (stored.length > 0) {
    return `${stored.join(", ")} keeps its tests in storage, not in the item, so the editor cannot send them: upload this lesson again as a bundle to change it`;
  }
  return null;
}

const FIELD = /^(\(item\)|[A-Za-z_$][\w$-]*(?:\[\d+\])*(?:\.[\w$-]+(?:\[\d+\])*)*): /;

/** A gate's problem with the field it is about, when its message starts with one (`stem: missing`), for the editor to point at. */
export function locate(problem: GateProblem): LocatedProblem {
  const at = FIELD.exec(problem.message)?.[1] ?? null;
  return { gate: problem.gate, path: at === null || at === "(item)" ? null : at, message: problem.message };
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

function placesOf(item: unknown): ContentItemDetail["places"] {
  const placement = isObject(item) && Array.isArray(item.placement) ? item.placement : [];
  return placement.flatMap((p) =>
    isObject(p) && typeof p.track === "string" && typeof p.module === "string" ? [{ track: p.track, module: p.module, position: typeof p.position === "number" ? p.position : null }] : [],
  );
}
// ---- end L6 ----
