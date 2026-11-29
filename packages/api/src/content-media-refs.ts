import type { ContentType } from "@parikshaa/store";
import type { McqItem } from "./content/types.js";
import type { RuleContext, RuleReport } from "./content-rules.js";

/**
 * Gate 2's rules on pictures an item refers to (docs/content/CONTENT-FORMAT.md
 * §11, §12; plan P02a, D17). The MCQ-picture rule was in `content-rules.ts`; it
 * lives here so the picture checks (F3 §3.3 M7–M12, plan P05) can grow without
 * touching the other rules. The offline validator calls this same function,
 * from `packages/api/dist/`, and both hand it the bundle's files
 * (`context.assets`), which the picture checks read.
 *
 * P05 adds here: `collectMedia`, M7–M12. P18 deletes `MCQ_IMAGES_PASS` and its
 * rule, once the upload stores pictures.
 */

/**
 * Whether an MCQ with pictures (`images`) may pass. The upload cannot store
 * pictures from a bundle yet (CONTENT-FORMAT §12), so by default it fails, and
 * says why, rather than publish a question without the picture it needs.
 * Waiting on the owner (17 Nov 2026): true lets it pass with a warning.
 */
export const MCQ_IMAGES_PASS = false;

/** The pictures the item refers to, once its type's own rules have run. */
export function mediaRefProblems(type: ContentType, item: unknown, r: RuleReport, _context: RuleContext = {}): void {
  if (type !== "mcq") return;
  if (((item as McqItem).images ?? []).length > 0) {
    if (MCQ_IMAGES_PASS) r.warnings.push("images: the pictures are not uploaded with the bundle yet; add them in the console after publishing");
    else r.errors.push("images: pictures in an upload are not taken yet (the platform does not store them from a bundle); write the question without one, or add it in the console after publishing");
  }
}
