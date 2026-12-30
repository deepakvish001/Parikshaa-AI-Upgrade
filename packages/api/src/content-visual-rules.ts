import { familyOf } from "@parikshaa/core";
import { guardScene } from "@parikshaa/core/scene";
import type { ContentType } from "@parikshaa/store";
import type { DsaItem, LessonItem } from "./content/types.js";
import type { RuleContext, RuleReport } from "./content-rules.js";

/**
 * Gate 2's rules on visuals (docs/content/CONTENT-FORMAT.md §11; plan P02a,
 * D15, D17): the dry runs and diagrams an editorial or a lesson shows. They
 * were in `content-rules.ts`; they live here so the traced dry runs (F2, plan
 * P04) can grow without touching the other rules. The offline validator
 * (`scripts/content-validate.mjs`) calls these same functions, from
 * `packages/api/dist/`.
 *
 * P04 adds here: the F2 §3.4 rows (where a traced visual may sit, a sample's
 * stdin, alt text without links, caps) and `DRY_RUN_TRACE_REQUIRED`.
 */

/** Every `[[visual:id]]` in an editorial names one of the item's visuals. */
export function editorialVisualMarkers(md: string, visuals: readonly { readonly id: string }[], r: RuleReport): void {
  for (const [, id] of md.matchAll(/\[\[visual:([a-z0-9-]+)\]\]/g)) if (!visuals.some((v) => v.id === id)) r.errors.push(`editorial: [[visual:${id}]] has no visual with that id`);
}

/** The item's visuals, once its type's own rules have run. */
export function visualProblems(type: ContentType, item: unknown, r: RuleReport, _context: RuleContext = {}): void {
  if (type === "dsa-problem") {
    const dsa = item as DsaItem;
    // A dry run traces the Python reference; a language track's problem is about its own language, so it may have none.
    const scenes = (dsa.visuals ?? []).filter((v) => v.kind === "scene");
    // The interactive picture under a statement (an ML problem's): one, and one the page can draw.
    if (scenes.length > 1) r.errors.push("visuals: at most one scene");
    for (const v of scenes) {
      const checked = guardScene(v.data);
      if (!checked.ok) r.errors.push(`visuals: ${checked.error}`);
    }
    if ((dsa.languages.length === 1 || ["lld", "hld"].includes(familyOf(dsa.slug))) && (dsa.visuals ?? []).length === scenes.length) return;
    if (!(dsa.visuals ?? []).some((v) => v.kind === "dry-run")) r.errors.push("visuals: at least one dry-run visual");
    if (!dsa.editorial.includes("[[visual:")) r.errors.push("editorial: no [[visual:...]] marker");
  } else if (type === "lesson") {
    for (const s of (item as LessonItem).sections) if (s.visual !== undefined && s.visual.alt.length < 15) r.errors.push("sections: a visual needs alt text");
  }
}
