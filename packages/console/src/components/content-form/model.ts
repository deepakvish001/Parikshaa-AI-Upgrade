/**
 * The form view's edits to a content item (CONTENT-FORMAT v1.2), as pure functions over the parsed item. Every edit
 * changes the item object it is given at one path and keeps everything else as it was, fields the form does not show
 * included (TP1-PLAN §11 risk: never rebuild an item from the form's state).
 *
 * Languages (owner, 16 Dec 2026): an item is written in its `text_language` (English or Hinglish) and may carry the
 * other in `translations[<lang>]`, with the same keys and nesting, lists matched by position. A list's length and
 * order are the item's own: adding, removing or moving an entry happens in the item's language, and the same
 * position change is made in each translation so the two stay matched.
 */

export type Lang = "en" | "hi-Latn";
export type Item = Readonly<Record<string, unknown>>;
export type Path = readonly (string | number)[];

export const LANG_NAME: Readonly<Record<Lang, string>> = { en: "English", "hi-Latn": "Hinglish" };

/** The item's own language: the one its fields are written in. */
export const baseOf = (item: Item): Lang => (item["text_language"] === "hi-Latn" ? "hi-Latn" : "en");
const isObject = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === "object" && !Array.isArray(v);

export function getIn(value: unknown, path: Path): unknown {
  let at = value;
  for (const key of path) {
    if (Array.isArray(at) && typeof key === "number") at = at[key];
    else if (isObject(at) && typeof key === "string") at = at[key];
    else return undefined;
  }
  return at;
}

/** `value` with `next` at `path` (made where missing); `next` undefined removes an object's key. */
function setIn(value: unknown, path: Path, next: unknown): unknown {
  if (path.length === 0) return next;
  const [key, ...rest] = path as [string | number, ...Path];
  if (typeof key === "number") {
    const list = Array.isArray(value) ? [...(value as unknown[])] : [];
    list[key] = setIn(list[key], rest, next);
    return list;
  }
  const object: Record<string, unknown> = isObject(value) ? { ...value } : {};
  const inner = setIn(object[key], rest, next);
  if (inner === undefined) delete object[key];
  else object[key] = inner;
  return object;
}

/** Where a learner-visible text of `path` lives when `lang` is edited: the item's field, or its translation's. */
export const textPath = (item: Item, lang: Lang, path: Path): Path => (lang === baseOf(item) ? path : ["translations", lang, ...path]);

/**
 * A translation without the empty bits a form leaves behind (schema: texts are at least a character, objects at least a
 * key): empty texts and objects removed, lists cut after their last filled entry. An empty entry inside a list stays,
 * as "" or {} like the item's entry at that place, so later entries keep their positions.
 */
function tidy(text: unknown, base: unknown): unknown {
  if (typeof text === "string") return text === "" ? undefined : text;
  if (Array.isArray(text)) {
    // Array.from, not map: a list written past its end has holes, and map skips them.
    const out = Array.from(text, (entry: unknown, i) => tidy(entry, Array.isArray(base) ? base[i] : undefined));
    while (out.length > 0 && out[out.length - 1] === undefined) out.pop();
    const texts = out.some((entry) => typeof entry === "string");
    return out.length === 0 ? undefined : out.map((entry, i) => entry ?? (texts || typeof (base as unknown[] | undefined)?.[i] === "string" ? "" : {}));
  }
  if (isObject(text)) {
    const out: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(text)) {
      const kept = tidy(value, isObject(base) ? base[key] : undefined);
      if (kept !== undefined) out[key] = kept;
    }
    return Object.keys(out).length === 0 ? undefined : out;
  }
  return text;
}

function tidyTranslation(item: Item, lang: Lang): Item {
  const translations = isObject(item["translations"]) ? item["translations"] : {};
  if (!(lang in translations)) return item;
  const kept = tidy(translations[lang], item);
  const next = setIn(item, ["translations", lang], kept) as Item;
  return isObject(next["translations"]) && Object.keys(next["translations"]).length === 0 ? (setIn(next, ["translations"], undefined) as Item) : next;
}

/** The languages the item has a translation in. */
const translated = (item: Item): Lang[] => (isObject(item["translations"]) ? (Object.keys(item["translations"]).filter((l) => l === "en" || l === "hi-Latn") as Lang[]) : []);

/** Read a learner-visible text in `lang` ("" when not written). */
export const readText = (item: Item, lang: Lang, path: Path): string => {
  const value = getIn(item, textPath(item, lang, path));
  return typeof value === "string" ? value : "";
};

/**
 * Write a learner-visible text in `lang`. In the item's own language an empty text is kept (the gates name a missing
 * required one) unless the field is `optional`, when it is removed; in a translation an empty text is always removed.
 */
export function writeText(item: Item, lang: Lang, path: Path, text: string, optional = false): Item {
  if (lang === baseOf(item)) return setIn(item, path, text === "" && optional ? undefined : text) as Item;
  return tidyTranslation(setIn(item, textPath(item, lang, path), text) as Item, lang);
}

/** Write a field that is the same in every language (a level, a link, which option is right); undefined removes it. */
export const writePlain = (item: Item, path: Path, value: unknown): Item => setIn(item, path, value) as Item;

/** Remove a field from the item and from every translation (a problem's predict question taken out). */
export function dropEverywhere(item: Item, path: Path): Item {
  let next = setIn(item, path, undefined) as Item;
  for (const lang of translated(next)) next = tidyTranslation(setIn(next, ["translations", lang, ...path], undefined) as Item, lang);
  return next;
}

export type ListChange = { readonly add: unknown } | { readonly remove: number } | { readonly move: number; readonly to: number };

function changed(list: readonly unknown[], change: ListChange, padTo = 0): unknown[] {
  const next = [...list];
  if ("add" in change) next.push(change.add);
  else if ("remove" in change) {
    if (change.remove < next.length) next.splice(change.remove, 1);
  } else {
    while (next.length <= Math.max(change.move, change.to, padTo - 1)) next.push(undefined);
    const [moved] = next.splice(change.move, 1);
    next.splice(change.to, 0, moved);
  }
  return next;
}

/**
 * Add, remove or move an entry of a list in the item's own language. A translation's list at the same place gets the
 * same removal or move (an added entry has no translation yet). An `optional` list left empty is removed.
 */
export function changeList(item: Item, path: Path, change: ListChange, optional = false): Item {
  const list = getIn(item, path);
  const next = changed(Array.isArray(list) ? list : [], change);
  let out = setIn(item, path, next.length === 0 && optional ? undefined : next) as Item;
  if ("add" in change) return out;
  for (const lang of translated(out)) {
    const mirror = getIn(out, ["translations", lang, ...path]);
    if (!Array.isArray(mirror)) continue;
    out = tidyTranslation(setIn(out, ["translations", lang, ...path], changed(mirror, change)) as Item, lang);
  }
  return out;
}

/** Where the entry at `index` is after a list change; null when it was the one removed. */
export function followIndex(index: number, change: ListChange): number | null {
  if ("add" in change) return index;
  if ("remove" in change) return change.remove === index ? null : change.remove < index ? index - 1 : index;
  if (change.move === index) return change.to;
  if (change.move < index && change.to >= index) return index - 1;
  if (change.move > index && change.to <= index) return index + 1;
  return index;
}

/**
 * An MCQ's option numbers follow their options when options move or go (`at`: where the question is in the item).
 * The right option follows its option; when it is the one removed, `correct` is removed too, so the form asks for the
 * right option again rather than marking a wrong one. Each wrong option's mistake (`distractors[].option`, in the item
 * and, matched by option, in every translation) follows its option, and goes with it when it is removed.
 */
export function followOptions(item: Item, change: ListChange, at: Path = []): Item {
  if ("add" in change) return item;
  let out = item;
  const correct = getIn(out, [...at, "correct"]);
  if (typeof correct === "number") out = setIn(out, [...at, "correct"], followIndex(correct, change) ?? undefined) as Item;
  const remap = (list: unknown): unknown[] | undefined => {
    if (!Array.isArray(list)) return undefined;
    const kept = list.flatMap((entry: unknown) => {
      if (!isObject(entry) || typeof entry["option"] !== "number") return [entry];
      const option = followIndex(entry["option"], change);
      return option === null ? [] : [{ ...entry, option }];
    });
    return kept.length === 0 ? undefined : kept;
  };
  if (Array.isArray(getIn(out, [...at, "distractors"]))) out = setIn(out, [...at, "distractors"], remap(getIn(out, [...at, "distractors"]))) as Item;
  for (const lang of translated(out)) {
    if (!Array.isArray(getIn(out, ["translations", lang, ...at, "distractors"]))) continue;
    out = tidyTranslation(setIn(out, ["translations", lang, ...at, "distractors"], remap(getIn(out, ["translations", lang, ...at, "distractors"]))) as Item, lang);
  }
  return out;
}

/** A path as the gates write it: `check.options[2]`. */
export const pathKey = (path: Path): string => path.map((key, i) => (typeof key === "number" ? `[${key}]` : i === 0 ? key : `.${key}`)).join("");

/** The same path from a gate's report, in either of its forms (`/check/options/2` or `check.options[2]`). */
export function normalPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return pathKey(path.slice(1).split("/").map((key) => (/^\d+$/.test(key) ? Number(key) : key.replace(/~1/g, "/").replace(/~0/g, "~"))));
}

/** What is wrong with a text the form can tell at once (the gates check the rest when it is saved), or null. */
export function textProblem(text: string, rule: { readonly min?: number; readonly max?: number; readonly https?: boolean; readonly required?: boolean }): string | null {
  const length = [...text].length;
  if (text === "") return rule.required === true ? "Write this." : null;
  if (rule.https === true && !text.startsWith("https://")) return "A link starting with https://.";
  if (rule.min !== undefined && length < rule.min) return `At least ${rule.min} characters (now ${length}).`;
  if (rule.max !== undefined && length > rule.max) return `At most ${rule.max} characters (now ${length}).`;
  return null;
}
