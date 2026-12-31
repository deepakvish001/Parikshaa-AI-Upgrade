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
export * from "./test-levels.js";
// The contest's own checks: types only, so a client that does not use them does not carry them.
export type * from "./contest-checks.js";
export * from "./integrity.js";
export * from "./learn-config.js";
export * from "./problem-families.js";
export * from "./learn-notices.js";
export * from "./learn-catalog.js";
export * from "./learn-catalog-default.js";
export * from "./learn-plans.js";
export * from "./problem-extras.js";
export * from "./learn-search.js";
export * from "./learn-announcement.js";
// Dry-run documents: their types only. The code is on `@parikshaa/core/visual` (see visuals.ts), so it reaches a
// client in the player's lazy chunk, not in its entry.
export type * from "./visual.js";
export type * from "./visual-layout.js";
// TP2-TP8's lanes: types only, as the player's above (docs/learn/launch/tp-all/SEAM.md).
// ---- Lane A ----
export type * from "./learn-badges.js";
// ---- Lane B ----
export type * from "./learn-social.js";
// ---- Lane C ----
export type * from "./learn-planner.js";
export type * from "./plan-ask.js";
// ---- Lane D ----
export type * from "./learn-space.js";
// ---- Lane E ----
export type * from "./learn-account.js";
// ---- Lane F ----
export type * from "./learn-contests.js";
export type * from "./learn-stage-tests.js";
export type * from "./learn-projects.js";
export type * from "./project-agent.js";
export type * from "./learn-battles.js";
export type * from "./learn-friends.js";
export type { ProjectLanguage } from "./project-kit.js";
export type * from "./lab.js";
export type * from "./lab-score.js";
// ---- Lane G ----
export type * from "./learn-practice-tools.js";
// ---- Lane H ----
export type * from "./learn-public.js";
// ---- end lanes ----
