import type { SearchQuery, SearchResults } from "@parikshaa/core";
import type { Learner, LearnSearchStore, PracticeSite } from "@parikshaa/store";

/**
 * Learn's global search (TUF-PARITY-PLAN §2 item 3; @parikshaa/core learn-search.ts): courses and sheets, lessons,
 * problems, topics and companies, grouped by type, in the learner's scope (published only), a type whose screen is
 * off never searched, titles in the reading language where they have one.
 *
 * Seam (S0b): answers no groups; lane L5b fills `search` (LearnSearchStore's queries, the catalog's courses).
 */
export class LearnSearch {
  readonly #store: LearnSearchStore;

  constructor(options: { readonly store: LearnSearchStore }) {
    this.#store = options.store;
  }

  /** The store lane L5b queries. */
  get store(): LearnSearchStore {
    return this.#store;
  }

  async search(_site: PracticeSite, _learner: Learner | null, query: SearchQuery): Promise<SearchResults> {
    // ---- TP1 L5b ----
    // ---- end L5b ----
    return { q: query.text, groups: [] };
  }
}
