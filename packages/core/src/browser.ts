/**
 * The part of the domain that runs anywhere.
 *
 * `index.ts` re-exports the ledger, which hashes with `node:crypto` and so
 * cannot be bundled for a browser. That is not an accident of packaging: a
 * client has no business holding the hashing code, because it has no business
 * producing ledger entries. Only the server appends.
 *
 * What a client does need is the vocabulary, the candidate projection, exam
 * validation and deterministic scoring — all pure.
 *
 * (A candidate verifying their own receipt in the browser would need a hash,
 * and would have to use WebCrypto's async digest. That is a real feature and
 * not this one.)
 */
export * from "./domain.js";
export * from "./chain.js";
export * from "./candidate-view.js";
export * from "./validate.js";
export * from "./paper.js";
export * from "./code.js";
export * from "./takehome.js";
export * from "./signature.js";
export * from "./scoring.js";
export * from "./timeline.js";
export * from "./text-language.js";
export * from "./content-markers.js";
export * from "./contest.js";
export * from "./integrity.js";
export * from "./learn-config.js";
export * from "./learn-catalog.js";
export * from "./learn-catalog-default.js";
export * from "./problem-extras.js";
export * from "./learn-search.js";
export * from "./learn-announcement.js";
// Dry-run documents: their types only. The code is on `@parikshaa/core/visual` (see visuals.ts), so it reaches a
// client in the player's lazy chunk, not in its entry.
export type * from "./visual.js";
export type * from "./visual-layout.js";
