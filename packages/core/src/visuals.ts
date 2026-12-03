/**
 * `@parikshaa/core/visual`: dry-run documents (`visual.ts`) and their layout
 * (`visual-layout.ts`), on a path of their own.
 *
 * Not in `browser.ts` as code, only as types: every client's entry imports that
 * barrel, so anything it re-exports lands in the entry chunk, ahead of the page
 * that needs it. The guard, the reader's sentence and the layout come in with the
 * lazily loaded player (`@parikshaa/brand/dryrun` imports this path), so a page
 * without a dry run downloads none of it (F2 §3.7: 0 bytes before the editorial
 * opens). The API and the content tools import the same path.
 */
export * from "./visual.js";
export * from "./visual-layout.js";
