import type { ContentType } from "@parikshaa/store";
import type { McqItem, MediaRef } from "./content/types.js";
import type { RuleContext, RuleReport } from "./content-rules.js";

/**
 * Gate 2's rules on pictures an item refers to (docs/content/CONTENT-FORMAT.md
 * §11, §12; plan P02a, P02b, D17). The MCQ-picture rule was in
 * `content-rules.ts`; it lives here so the picture checks (F3 §3.3 M7–M12,
 * plan P05) can grow without touching the other rules. The offline validator
 * calls this same function, from `packages/api/dist/`, and both hand it the
 * bundle's files (`context.assets`), which the picture checks read.
 *
 * v1.1 (P02b, F3 §3.2): an item's `media[]` names each picture once by its
 * key, and every `[[img:<key>]]` in its Markdown names one of them (a marker
 * inside code is text). Whether a `file` is in the bundle and is a picture,
 * and the alt rules, are P05's (M7–M12); publishing refuses an item with
 * pictures until Learn shows them (content-publish-rules.ts).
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

/** Keys whose strings are code, tests or data, never Markdown: a `[[img:…]]` there is not a marker. */
const NOT_MARKDOWN = new Set([
  "schema",
  "slug",
  "src",
  "starters",
  "starter",
  "solution",
  "solutions",
  "solver",
  "source",
  "generators",
  "validator",
  "checker",
  "schema_sql",
  "rows_sql",
  "reference",
  "alternatives",
  "wrong",
  "gen",
  "input",
  "expected",
  "stdin",
  "expected_output",
  "content",
  "files",
  "solution_files",
  "media",
  "images",
  "translations",
  "authoring",
  "tags",
  "variants",
  "placement",
]);

const IMG = /\[\[img:([^\]]*)\]\]/g;
/** Markdown with its code (fences, then inline spans) blanked out: a marker in code is literal text. */
const withoutCode = (md: string) => md.replace(/(`{3,})[\s\S]*?\1/g, " ").replace(/`[^`\n]*`/g, " ");

/** Every `[[img:key]]` in the item's Markdown, with where it is (translations mirror the base's markers, content-text.ts). */
export function imgMarkers(item: unknown): { readonly key: string; readonly at: string }[] {
  const out: { key: string; at: string }[] = [];
  const walk = (value: unknown, at: string) => {
    if (typeof value === "string") {
      for (const [, key] of withoutCode(value).matchAll(IMG)) out.push({ key: key!, at });
    } else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${at}[${i}]`));
    else if (typeof value === "object" && value !== null) {
      for (const [k, v] of Object.entries(value)) if (!NOT_MARKDOWN.has(k)) walk(v, at === "" ? k : `${at}.${k}`);
    }
  };
  walk(item, "");
  return out;
}

/** The pictures the item refers to, once its type's own rules have run. */
export function mediaRefProblems(type: ContentType, item: unknown, r: RuleReport, _context: RuleContext = {}): void {
  if (type === "mcq" && ((item as McqItem).images ?? []).length > 0) {
    if (MCQ_IMAGES_PASS) r.warnings.push("images: the pictures are not uploaded with the bundle yet; add them in the console after publishing");
    else r.errors.push("images: pictures in an upload are not taken yet (the platform does not store them from a bundle); write the question without one, or add it in the console after publishing");
  }
  const media = ((item as { media?: readonly MediaRef[] }).media ?? []) as readonly MediaRef[];
  const keys = new Set<string>();
  for (const m of media) {
    if (keys.has(m.key)) r.errors.push(`media: the key ${m.key} twice (each picture has its own key)`);
    keys.add(m.key);
  }
  const named = new Set<string>();
  for (const { key, at } of imgMarkers(item)) {
    if (named.has(`${at}\u0000${key}`)) continue;
    named.add(`${at}\u0000${key}`);
    if (!keys.has(key)) r.errors.push(`${at}: [[img:${key}]] names no picture in media${keys.size === 0 ? " (the item has none)" : ` (its keys: ${[...keys].join(", ")})`}`);
  }
}
