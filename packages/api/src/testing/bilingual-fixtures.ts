import { sqlItem } from "./content-fixtures.js";
import { bilingualDsa, bilingualLesson, bilingualMcq, hinglish, MANIFEST_V11 } from "./content-v11-fixtures.js";

/**
 * A bilingual bundle and the ways its Hinglish goes wrong (plan P03;
 * docs/learn/launch/F1-bilingual.md §3.3, F1-A1..A3): every Learn type in
 * English with its `translations["hi-Latn"]`, as one folder (with the
 * convention's `*.hg.md` files) or one JSON bundle, and items each with one
 * fault the language gate names by its path: missing, cut short, untranslated,
 * a number changed, a link to a host not on the list. The upload's route test
 * (content-language.test.ts) and the offline validator get the same verdicts.
 */

export { bilingualDsa, bilingualLesson, bilingualMcq, hinglish };

/** The manifest: both languages for every item. */
export const BILINGUAL_MANIFEST = { ...MANIFEST_V11, bundle_id: "content-tests-bilingual" };

/** An SQL problem in English with its Hinglish. */
export function bilingualSql(over: Record<string, unknown> = {}) {
  const item = sqlItem();
  const editorial = item.editorial
    .replace("## Problem", "## Samasya")
    .replace("## Understand The Problem", "## Samasya samjho")
    .replace("## Coming Up With The Solution", "## Hal tak pahuncho")
    .replace("## Writing The Solution", "## Code likho")
    .replace("## Testing / Reflection", "## Jaancho aur seekho")
    .replace("Why this example?", "Kyun ye example?")
    .replace("The time complexity is", "Samay (time complexity)");
  return {
    ...item,
    translations: {
      "hi-Latn": {
        title: "Har customer ne kitna kharch kiya",
        stem: "Table `orders(id INTEGER PRIMARY KEY, customer TEXT NOT NULL, amount INTEGER)`; amount NULL ho sakta hai. Har us customer ke liye jiska kam se kam ek amount pata hai, `customer, total` lautao: uske jaane hue amounts ka jod. Koi bhi order.",
        hints: ["Rows ko customer ke hisaab se group karo.", "SUM khud NULL chhod deta hai.", "Jinka koi amount pata nahi, unhe hata do."],
        approaches: [{ name: "group by", summary: "Customer ke hisaab se group karo aur jaane hue amounts jodo." }],
        editorial: hinglish(editorial),
      },
    },
    ...over,
  };
}

/** The four Learn items, each in both languages: what passes gate 2's language rules. */
export const bilingualItems = () => [bilingualDsa(), bilingualSql(), bilingualMcq(), bilingualLesson()];

/** The same item with its Hinglish patched (a key set to undefined is removed). */
export function withHinglish<T extends { translations: { "hi-Latn": Record<string, unknown> } }>(item: T, patch: Record<string, unknown>): T {
  const hi: Record<string, unknown> = { ...item.translations["hi-Latn"], ...patch };
  for (const [k, v] of Object.entries(patch)) if (v === undefined) delete hi[k];
  return { ...item, translations: { "hi-Latn": hi } };
}

const { translations: _drop, ...englishDsa } = bilingualDsa({ slug: "list-total-english", title: "Total of a list, English only" });

/**
 * One fault each, and the language error naming it (as the upload and the
 * validator say it, under the gate `language`). Slugs and titles of their own,
 * so one bundle can hold them all.
 */
export const LANGUAGE_FAULTS = (() => {
  const dsa = (slug: string, patch: Record<string, unknown>) => withHinglish(bilingualDsa({ slug, title: `Total of a list (${slug})` }), patch);
  const statement = bilingualDsa().translations["hi-Latn"].statement;
  const editorial = bilingualDsa().translations["hi-Latn"].editorial;
  return {
    missing: { item: englishDsa, error: "translations.hi-Latn missing: this bundle's manifest asks for en and hi-Latn" },
    "cut-short": { item: dsa("list-total-cut", { statement: statement.split(" ").slice(0, 14).join(" ") }), error: "translations.hi-Latn.statement: 14 words, the item has 56: it looks cut short" },
    untranslated: { item: dsa("list-total-copy", { statement: bilingualDsa().statement }), error: "translations.hi-Latn.statement: not translated: 100% the same words as the item's text" },
    "field-missing": { item: dsa("list-total-gap", { statement: undefined }), error: "translations.hi-Latn.statement missing" },
    "number-changed": { item: dsa("list-total-number", { constraints: "1 ≤ n ≤ 10^6, -1000 ≤ a_i ≤ 1000" }), error: "translations.hi-Latn.constraints: the numbers differ from the item's (write numbers as digits in both languages)" },
    "unknown-link": {
      item: dsa("list-total-link", { editorial: editorial.replace("[[code-tabs]]", "[[code-tabs]]\n\nAur padhna ho to [ye dekho](https://example.org/sum).") }),
      error: "translations.hi-Latn.editorial: link to example.org is not on the allowed list (cppreference.com, en.cppreference.com, docs.oracle.com, docs.python.org, developer.mozilla.org, www.postgresql.org, cp-algorithms.com)",
    },
  } as const;
})();

/**
 * The bilingual bundle as a folder, path to file: the DSA editorial in
 * `editorial.md` and its Hinglish in `editorial.hg.md` (the `$file`
 * convention, CONTENT-FORMAT §2h); `swap: true` puts each in the other's place,
 * which gate 2 warns about (L13).
 */
export function bilingualFolder(options: { readonly swap?: boolean; readonly faults?: boolean } = {}): Record<string, string> {
  const dsa = bilingualDsa();
  const en = options.swap === true ? "editorial.hg.md" : "editorial.md";
  const hi = options.swap === true ? "editorial.md" : "editorial.hg.md";
  const files: Record<string, string> = {
    "manifest.json": JSON.stringify({ schema: "parikshaa.content/bundle@1", manifest: BILINGUAL_MANIFEST }),
    "dsa/list-total/item.json": JSON.stringify({ ...dsa, editorial: { $file: en }, translations: { "hi-Latn": { ...dsa.translations["hi-Latn"], editorial: { $file: hi } } } }),
    [`dsa/list-total/${en}`]: dsa.editorial,
    [`dsa/list-total/${hi}`]: dsa.translations["hi-Latn"].editorial,
    "sql/sql-customer-totals/item.json": JSON.stringify(bilingualSql()),
    "aptitude/apt-quant-two-numbers/item.json": JSON.stringify(bilingualMcq()),
    "lessons/os-what-a-process-is/item.json": JSON.stringify(bilingualLesson()),
  };
  if (options.faults === true) for (const [name, f] of Object.entries(LANGUAGE_FAULTS)) files[`faults/${name}/item.json`] = JSON.stringify(f.item);
  return files;
}
