import type { LearnConfig, OrgId } from "@parikshaa/core";
import type { LearnCountsStore, PracticeSite } from "@parikshaa/store";

/**
 * Learn's dashboard numbers (TUF-PARITY-PLAN §2 items 23, 25 and 30): the public counts a promo card or a headline may
 * show, each through the site's floor (learn-config `socialProof`: null below it, never made up), and the popular
 * topics.
 *
 * Seam (S0b): every count null and no topics; lane L5a counts (LearnCountsStore, kept COUNTS_CACHE_MS) and ranks.
 */

/** The counts are kept this long per organisation. */
export const COUNTS_CACHE_MS = 5 * 60_000;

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

  constructor(options: { readonly store: LearnCountsStore; readonly settings: (orgId: OrgId) => Promise<LearnConfig> }) {
    this.#store = options.store;
    this.#settings = options.settings;
  }

  /** The store and the settings lane L5a counts with. */
  get parts() {
    return { store: this.#store, settings: this.#settings };
  }

  async counts(_site: PracticeSite): Promise<PublicCounts> {
    // ---- TP1 L5a ----
    // ---- end L5a ----
    return { learners: null, plans: null, problemsSolved: null, problems: null, lessons: null };
  }

  async topics(_site: PracticeSite): Promise<readonly PopularTopicView[]> {
    return [];
  }
}
