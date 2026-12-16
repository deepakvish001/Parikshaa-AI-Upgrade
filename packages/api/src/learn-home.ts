import { socialProof, type LearnConfig, type OrgId } from "@parikshaa/core";
import type { LearnCounts, LearnCountsStore, PracticeSite, TopicCount } from "@parikshaa/store";

/**
 * Learn's dashboard numbers (TUF-PARITY-PLAN §2 items 23, 25 and 30): the public counts a promo card or a headline may
 * show, each through the site's floor (learn-config `socialProof`: null below it, never made up), and the popular
 * topics.
 *
 * The raw numbers are read once per COUNTS_CACHE_MS per organisation (a failed read is not kept); the floor is
 * applied on every answer, so a floor staff change shows at once. Topics: staff's list (learn-config
 * `popularTopics`) in their order, each with its published problems (one with none is left out: it would open an
 * empty list); with no list, the TOPICS_SHOWN patterns most practised in TOPIC_WINDOW_DAYS (learn-config `patterns`,
 * which staff edit), each named by the pattern and opening its most practised tag word. Only a tag a pattern holds
 * can rank: a problem's tags also carry its stage ("s0"), its subject and fine bundle labels ("print-exact-format"),
 * which are not topics. Lessons and minutes per topic wait for the catalog to tag them (null).
 */

/** The counts are kept this long per organisation. */
export const COUNTS_CACHE_MS = 5 * 60_000;
/** The dashboard lists at most this many topics it picks itself. */
export const TOPICS_SHOWN = 8;
/** "Most practised": learners who passed a problem of the topic in this many days. */
export const TOPIC_WINDOW_DAYS = 30;

export interface PublicCounts {
  readonly learners: number | null;
  readonly plans: number | null;
  readonly problemsSolved: number | null;
  readonly problems: number | null;
  readonly lessons: number | null;
}

export interface PopularTopicView {
  readonly tag: string;
  readonly label: string;
  /** Published problems with the tag. */
  readonly problems: number;
  /** Lessons on it, where the catalog knows. */
  readonly lessons: number | null;
  readonly minutes: number | null;
  /** Accepted submissions in 30 days, through the floor. */
  readonly solvedLast30d: number | null;
  /** A Learn address: `practice?topic=<tag>`. */
  readonly path: string;
}

export class LearnHome {
  readonly #store: LearnCountsStore;
  readonly #settings: (orgId: OrgId) => Promise<LearnConfig>;

  readonly #now: () => number;
  readonly #counts = new Map<string, { readonly at: number; readonly read: Promise<LearnCounts> }>();
  readonly #topics = new Map<string, { readonly at: number; readonly read: Promise<readonly TopicCount[]> }>();

  constructor(options: { readonly store: LearnCountsStore; readonly settings: (orgId: OrgId) => Promise<LearnConfig>; readonly now?: () => number }) {
    this.#store = options.store;
    this.#settings = options.settings;
    this.#now = options.now ?? (() => Date.now());
  }

  /** One organisation's read, kept COUNTS_CACHE_MS; a failed one is dropped so the next asks again. */
  #kept<T>(cache: Map<string, { readonly at: number; readonly read: Promise<T> }>, orgId: OrgId, read: () => Promise<T>): Promise<T> {
    const hit = cache.get(orgId);
    if (hit !== undefined && this.#now() - hit.at < COUNTS_CACHE_MS) return hit.read;
    const fresh = read();
    cache.set(orgId, { at: this.#now(), read: fresh });
    fresh.catch(() => {
      if (cache.get(orgId)?.read === fresh) cache.delete(orgId);
    });
    return fresh;
  }

  /** The store and the settings lane L5a counts with. */
  get parts() {
    return { store: this.#store, settings: this.#settings };
  }

  async counts(site: PracticeSite): Promise<PublicCounts> {
    // ---- TP1 L5a ----
    const [raw, config] = await Promise.all([this.#kept(this.#counts, site.orgId, () => this.#store.counts(site.orgId)), this.#settings(site.orgId)]);
    return {
      learners: socialProof(raw.learners, config),
      plans: socialProof(raw.plans, config),
      problemsSolved: socialProof(raw.problemsSolved, config),
      problems: socialProof(raw.problems, config),
      lessons: socialProof(raw.lessons, config),
    };
    // ---- end L5a ----
  }

  async topics(site: PracticeSite): Promise<readonly PopularTopicView[]> {
    const since = new Date(this.#now() - TOPIC_WINDOW_DAYS * 86_400_000);
    const [counts, config] = await Promise.all([this.#kept(this.#topics, site.orgId, () => this.#store.topicCounts(site.orgId, since)), this.#settings(site.orgId)]);
    return popularTopics(counts, config);
  }
}

/** A tag as Learn names it with no label from staff: the pattern whose words hold it; null when no pattern does (not a topic). */
export function topicLabel(tag: string, config: Pick<LearnConfig, "patterns">): string | null {
  return config.patterns.find((p) => p.words.includes(tag))?.name ?? null;
}

/** The dashboard's topics from the raw counts (most practised first) and the setting; see LearnHome. */
export function popularTopics(counts: readonly TopicCount[], config: Pick<LearnConfig, "popularTopics" | "patterns" | "socialProofFloor">): readonly PopularTopicView[] {
  const byTag = new Map(counts.map((c) => [c.tag, c]));
  const view = (count: TopicCount, label: string): PopularTopicView => ({
    tag: count.tag,
    label,
    problems: count.problems,
    lessons: null,
    minutes: null,
    solvedLast30d: socialProof(count.solvedSince, config),
    path: `practice?topic=${encodeURIComponent(count.tag)}`,
  });
  if (config.popularTopics.length > 0) {
    return config.popularTopics.flatMap((topic) => {
      const count = byTag.get(topic.tag);
      return count === undefined || count.problems === 0 ? [] : [view(count, topic.label)];
    });
  }
  // Most practised first (the store's order): each pattern once, by its most practised word.
  const seen = new Set<string>();
  const picked: PopularTopicView[] = [];
  for (const count of counts) {
    if (picked.length === TOPICS_SHOWN) break;
    const label = count.problems > 0 ? topicLabel(count.tag, config) : null;
    if (label === null || seen.has(label)) continue;
    seen.add(label);
    picked.push(view(count, label));
  }
  return picked;
}
