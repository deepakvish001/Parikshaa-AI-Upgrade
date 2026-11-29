import type { ContentType } from "@parikshaa/store";
import type { RuleContext, RuleReport } from "./content-rules.js";

/**
 * Gate 2's rules on an item's text in each language (docs/learn/launch/F1-bilingual.md
 * §3.3; plan P02a stub, D15, D17). Nothing is checked here yet: the module
 * exists so the language rules land in their own file, called from
 * `ruleProblems()` and from the offline validator alike.
 *
 * P03 adds here: the walker over `$defs/text`, rules L1–L15 (gate name
 * `language` in the report), `REQUIRED_TEXT_LANGUAGES` and `LINK_HOSTS`;
 * P19 adds `localizeItem` and `textOf`.
 */

/** The item's text, once its type's own rules and the visual and picture rules have run. */
export function textProblems(_type: ContentType, _item: unknown, _r: RuleReport, _context: RuleContext = {}): void {
  // P03: L1–L15.
}
