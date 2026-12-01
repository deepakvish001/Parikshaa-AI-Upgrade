import { describe, expect, it } from "vitest";
import { manifestLanguages, manifestProblems, schemaProblems } from "./content-bundle.js";
import { countWords, lessonWords, ruleGates, ruleProblems, TextIndex, type RuleContext } from "./content-rules.js";
import { duplicateProblems, languageDocs, LINK_HOSTS, mainTexts, REQUIRED_TEXT_LANGUAGES, textProblems } from "./content-text.js";
import { bilingualDsa, bilingualItems, bilingualLesson, bilingualMcq, bilingualSql, LANGUAGE_FAULTS, withHinglish } from "./testing/bilingual-fixtures.js";
import { dsaItem, lessonItem } from "./testing/content-fixtures.js";
import { DSA_CP_TRACK, MANIFEST_V11, pictureMcq } from "./testing/content-v11-fixtures.js";

/**
 * Gate 2's language rules, L1–L15 (content-text.ts; plan P02b, P03; F1 §3.3,
 * §3.6, F1-A1..A3): the walk over each type's `$defs/text`, each rule passing
 * and failing, the rule for a later version of a live item, and the duplicate
 * check in each language.
 */

const hi = (item: ReturnType<typeof bilingualDsa>) => item.translations["hi-Latn"];
const withHi = (patch: Record<string, unknown>) => withHinglish(bilingualDsa(), patch);
const BOTH = ["en", "hi-Latn"] as const;
const errors = (item: unknown, languages?: readonly string[], type: Parameters<typeof ruleProblems>[0] = "dsa-problem") => ruleProblems(type, item, languages === undefined ? {} : { languages }).errors;
const warnings = (item: unknown, context: RuleContext = {}, type: Parameters<typeof ruleProblems>[0] = "dsa-problem") => ruleProblems(type, item, context).warnings;
/** The report's languages line, which every bilingual Learn item has. */
const languagesLine = (w: readonly string[]) => w.filter((x) => x.startsWith("languages: "));

describe("the text schema walk, for the four Learn types", () => {
  it("passes a bilingual item of each type, with its languages and their words in the report", () => {
    const types = ["dsa-problem", "sql-problem", "mcq", "lesson"] as const;
    for (const [i, item] of bilingualItems().entries()) {
      expect(schemaProblems(types[i]!, item), types[i]).toEqual([]);
      const report = ruleProblems(types[i]!, item, { languages: BOTH });
      expect(report.errors, types[i]).toEqual([]);
      expect(languagesLine(report.warnings), types[i]).toEqual([expect.stringMatching(/^languages: en \d+ words, hi-Latn \d+ words$/)]);
    }
  });

  it("names the language rules' errors under the gate language, the rest under rules", () => {
    const item = { ...withHi({ title: "सूची" }), hints: ["One.", "Two."] };
    const gates = ruleGates("dsa-problem", item);
    expect(gates.errors).toEqual([
      { gate: "rules", message: "hints: 2, need 3" },
      { gate: "language", message: "translations.hi-Latn.title: Hinglish is written in Latin script, not Devanagari" },
      { gate: "language", message: "translations.hi-Latn.hints: 3 entries, the item has 2 (the same count, in the same order)" },
    ]);
  });

  it("wants every text key the item has, at every depth, and nothing it lacks", () => {
    const { statement: _, ...rest } = hi(bilingualDsa());
    expect(errors({ ...bilingualDsa(), translations: { "hi-Latn": rest } })).toEqual(["translations.hi-Latn.statement missing"]);
    expect(errors(withHi({ statement_rules: { output_when_empty: "Hamesha ek.", ties: "Barabari me pehla." } }))).toEqual(["translations.hi-Latn.statement_rules.ties: the item has no ties"]);
    // A lesson: an answer deep in a section, and a hands-on task matched by id.
    const lesson = bilingualLesson();
    const sections = lesson.translations["hi-Latn"].sections.map((s, i) => (i === 4 ? { ...s, qa: [s.qa![0]!, { q: s.qa![1]!.q }] } : s));
    expect(errors(withHinglish(lesson, { sections }), undefined, "lesson")).toEqual(["translations.hi-Latn.sections[4].qa[1].a missing"]);
    expect(errors(withHinglish(lesson, { hands_on: [] }), undefined, "lesson")).toEqual(["translations.hi-Latn.hands_on[id=add-two] missing"]);
    // A key the schema matches by, and a group with no text in the item: not wanted.
    expect(errors(withHi({ approaches: [{ name: "brute", summary: "Loop me values ek ek karke jodo." }] }))).toEqual(["translations.hi-Latn.approaches[name=optimal] missing"]);
    expect(errors(withHi({ test_plan: [] }))).toEqual(["translations.hi-Latn.test_plan[group=samples] missing"]);
  });

  it("matches arrays by id, group, name, option, file or media, key and term, else by position with the same count", () => {
    expect(errors(withHi({ hints: ["Ek.", "Do."] }))).toEqual(["translations.hi-Latn.hints: 2 entries, the item has 3 (the same count, in the same order)"]);
    expect(errors(withHi({ approaches: [...hi(bilingualDsa()).approaches, { name: "better", summary: "Beech ka raasta." }] }))).toEqual(["translations.hi-Latn.approaches[2]: the item has no entry with name better"]);
    expect(errors(withHi({ visuals: [{ id: "other", alt: "Kuch aur dikhata hai." }] }))).toEqual(["translations.hi-Latn.visuals[0]: the item has no entry with id other", "translations.hi-Latn.visuals[id=walk] missing"]);
    expect(errors(withHi({ test_plan: [{ group: "samples", tests: [{ explanation: "6." }] }] }))).toEqual(["translations.hi-Latn.test_plan[group=samples].tests: 1 entries, the item has 2 (the same count, in the same order)"]);
    const mcq = bilingualMcq();
    expect(errors(withHinglish(mcq, { distractors: mcq.translations["hi-Latn"].distractors.slice(1) }), undefined, "mcq")).toEqual(["translations.hi-Latn.distractors[option=1] missing"]);
    expect(errors(withHinglish(mcq, { glossary: [{ term: "heap", meaning: "Dher." }] }), undefined, "mcq")).toEqual(["translations.hi-Latn.glossary[0]: the item has no entry with term heap", "translations.hi-Latn.glossary[term=pile] missing"]);
    const pictures = pictureMcq("media");
    const media = (pictures.translations["hi-Latn"] as { media: { key: string; alt: string }[] }).media;
    expect(errors(withHinglish(pictures, { media: media.filter((m) => m.key !== "opt-b") }), undefined, "mcq")).toEqual(["translations.hi-Latn.media[key=opt-b] missing"]);
  });

  it("holds code, markers, headings, callouts and tables to the item's", () => {
    const editorial = hi(bilingualDsa()).editorial;
    expect(errors(withHi({ editorial: editorial.replace("[[code-tabs]]", "```cpp\nint main() {}\n```\n\n[[code-tabs]]") }))).toEqual([
      "translations.hi-Latn.editorial: the code blocks differ from the item's (code is never translated; the same blocks, byte for byte)",
    ]);
    expect(errors(withHi({ editorial: editorial.replace("[[visual:walk]]", "") }))).toEqual(["translations.hi-Latn.editorial: the [[...]] markers or {{placeholders}} differ from the item's"]);
    expect(errors(withHi({ editorial: editorial.replace("### Optimal", "### Optimal\n\n### Ek aur baat") }))).toEqual(['translations.hi-Latn.editorial: 3 "###" headings, the item has 2 (the same structure in both languages)']);
    expect(errors(withHi({ editorial: `${editorial}\n\n> **Note:** Ek aur note.` }))).toEqual(['translations.hi-Latn.editorial: 2 "> **Note:**" callouts, the item has 1 (the same structure in both languages)']);
    expect(errors(withHi({ editorial: `${editorial}\n\n| a | b |\n|---|---|\n| x | y |` }))).toEqual(["translations.hi-Latn.editorial: 1 tables, the item has 0 (the same structure in both languages)"]);
  });

  it("holds numbers, inline code and web addresses: an error where they decide the answer, a warning elsewhere", () => {
    const editorial = hi(bilingualDsa()).editorial;
    expect(errors(withHi({ input_format: "Pehli line me n. Doosri me 2 integers." }))).toEqual(["translations.hi-Latn.input_format: the numbers differ from the item's (write numbers as digits in both languages)"]);
    const loose = ruleProblems("dsa-problem", withHi({ editorial: editorial.replace("64-bit", "teen-bit") }));
    expect(loose.errors).toEqual([]);
    expect(loose.warnings).toContain("translations.hi-Latn.editorial: the numbers differ from the item's (write numbers as digits in both languages)");
    const item = { ...bilingualDsa(), output_format: "One integer: the `total`." };
    expect(errors(withHinglish(item, { output_format: "Ek integer: total." }))).toEqual(["translations.hi-Latn.output_format: the `code` spans differ from the item's (code is never translated, in backticks too)"]);
    expect(errors(withHinglish(item, { output_format: "Ek integer: `total`." }))).toEqual([]);
    const code = ruleProblems("dsa-problem", withHi({ editorial: editorial.replace("[[code-tabs]]", "[[code-tabs]]\n\nYahan `total` chalta hai.") }));
    expect(code.errors).toEqual([]);
    expect(code.warnings).toContain("translations.hi-Latn.editorial: the `code` spans differ from the item's (code is never translated, in backticks too)");
  });

  it("wants about as many words as the item's: an error when cut short, a warning outside 75%–160%", () => {
    const { item, error } = LANGUAGE_FAULTS["cut-short"];
    expect(errors(item)).toEqual([error]);
    const long = hi(bilingualDsa()).statement;
    const twice = ruleProblems("dsa-problem", withHi({ statement: `${long} ${long.replace(/\bye\b/g, "wo")}` }));
    expect(twice.errors).toEqual([]);
    const [hw, bw] = [2 * countWords(long), countWords(bilingualDsa().statement)];
    expect(twice.warnings).toContain(`translations.hi-Latn.statement: ${hw} words against the item's ${bw} (${Math.round((hw / bw) * 100)}%): check it says the same, no less and no more`);
    expect(hw / bw).toBeGreaterThan(1.6);
  });

  it("holds each language to the editorial's and the lesson's length targets", () => {
    const en = countWords(bilingualDsa().editorial);
    const hg = countWords(hi(bilingualDsa()).editorial);
    const target = Math.max(en, hg) + 5;
    const r = ruleProblems("dsa-problem", { ...bilingualDsa(), editorial_length: { form: "standard", target_words: target } });
    expect(r.errors).toEqual([]);
    expect(r.warnings).toEqual(expect.arrayContaining([`editorial: ${en} words, under the target ${target}`, `translations.hi-Latn.editorial: ${hg} words, under the target ${target}`]));
    const far = ruleProblems("dsa-problem", { ...bilingualDsa(), editorial_length: { form: "standard", target_words: Math.ceil(hg / 0.8) } });
    expect(far.errors).toContain(`translations.hi-Latn.editorial: ${hg} words, below 85% of the target ${Math.ceil(hg / 0.8)}`);
    // An L0 problem's editorial: 800 words are enough in each language, whatever its own target says.
    const l0 = ruleProblems("dsa-problem", { ...bilingualDsa(), level: "L0", editorial_length: { form: "standard", target_words: 1000 } });
    expect(l0.errors).toEqual(expect.arrayContaining([`editorial: ${en} words, below 85% of the L0 target 800`, `translations.hi-Latn.editorial: ${hg} words, below 85% of the L0 target 800`]));
    const lesson = bilingualLesson();
    const sections = lesson.translations["hi-Latn"].sections.map((s) => ({ ...s, body: s.body.split(" ").slice(0, 60).join(" ") }));
    const words = lessonWords(sections);
    expect(words).toBeLessThan(800);
    expect(errors(withHinglish(lesson, { sections }), undefined, "lesson")).toContain(`translations.hi-Latn.sections: ${words} words, a lesson needs at least 800 in each language`);
  });

  it("refuses a translation that is the item's own text, but not a hint or an option that is all code", () => {
    const { item, error } = LANGUAGE_FAULTS.untranslated;
    expect(errors(item)).toEqual([error]);
    const code = { ...bilingualDsa(), hints: ["Walk the list once.", "Keep a running total as you go.", "`total = total + a[i]` for `i` from `0` to `n - 1`, then `print(total)` and `return total` at the end."] };
    expect(errors(withHinglish(code, { hints: ["List par ek baar chalo.", "Chalte chalte total rakho.", code.hints[2]] }))).toEqual([]);
  });

  it("wants Hinglish in Latin script, in a translation and in a Hinglish item, and the Hinglish editorial headings", () => {
    expect(errors(withHi({ title: "सूची का टोटल" }))).toEqual(["translations.hi-Latn.title: Hinglish is written in Latin script, not Devanagari"]);
    const { translations: _, ...english } = bilingualDsa();
    expect(errors({ ...english, text_language: "hi-Latn", title: "सूची", editorial: hi(bilingualDsa()).editorial })).toContain("title: Hinglish is written in Latin script, not Devanagari");
    const wrong = hi(bilingualDsa()).editorial.replace("## Samasya samjho", "## Understand The Problem");
    expect(errors(withHi({ editorial: wrong }))[0]).toMatch(/^translations\.hi-Latn\.editorial: ## headings must be exactly "Samasya", "Samasya samjho"/);
  });

  it("warns when Hinglish does not read as Hinglish, and when English is not simple", () => {
    const english = hi(bilingualDsa()).editorial;
    expect(warnings(withHi({ editorial: bilingualDsa().editorial.replace("## Problem", "## Samasya").replace("## Understand The Problem", "## Samasya samjho").replace("## Coming Up With The Solution", "## Hal tak pahuncho").replace("## Writing The Solution", "## Code likho").replace("## Testing / Reflection", "## Jaancho aur seekho") }))).toEqual(
      expect.arrayContaining([expect.stringMatching(/^translations\.hi-Latn: \d+% of its words are common Hindi words .*: is it written in Hinglish\?$/)]),
    );
    expect(english).toBeTruthy();
    const long = "This sentence keeps going with one more clause and then another clause after it so that it is far longer than twenty words. ";
    expect(warnings({ ...bilingualDsa(), statement: long.repeat(4) })).toContain("statement: sentences have 23 words on average; simple English keeps them to 20 or fewer");
    expect(warnings({ ...bilingualDsa(), statement: `${bilingualDsa().statement} We utilize a plethora of loops.` })).toContain(`the item's English: hard words for a second-year student: "utilize" (say use), "plethora" (say many)`);
    // "me" and "tab" are English words too.
    expect(warnings({ ...bilingualDsa(), statement: `${bilingualDsa().statement} Give me the tab.` }).filter((w) => w.includes("are Hindi"))).toEqual([]);
  });

  it("warns when a $file named for one language holds the other's text", () => {
    const sources = [
      { at: "editorial", file: "editorial.hg.md" },
      { at: "translations.hi-Latn.editorial", file: "editorial.md" },
      { at: "translations.hi-Latn.statement", file: "statement.en.md" },
    ];
    expect(warnings(bilingualDsa(), { sources }).filter((w) => w.includes("swapped"))).toEqual([
      "editorial: editorial.hg.md is named for Hinglish but holds the English text: are two files swapped?",
      "translations.hi-Latn.statement: statement.en.md is named for English but holds the Hinglish text: are two files swapped?",
    ]);
  });

  it("takes links only to the allowed hosts, in every language, and nothing inside code", () => {
    const { item, error } = LANGUAGE_FAULTS["unknown-link"];
    expect(errors(item)).toEqual([error]);
    const ok = (host: string) => withHi({ editorial: hi(bilingualDsa()).editorial.replace("[[code-tabs]]", `[[code-tabs]]\n\nAur padhna ho to [ye dekho](https://${host}/x).`) });
    for (const host of LINK_HOSTS) expect(errors(ok(host)), host).not.toEqual(expect.arrayContaining([expect.stringContaining("link to")]));
    // The English editorial too, and a target that is not a web address.
    const base = { ...bilingualDsa(), editorial: bilingualDsa().editorial.replace("[[code-tabs]]", "[[code-tabs]]\n\nSee [the lesson](/learn/big-o).") };
    expect(errors(base)).toContain('editorial: link to "/learn/big-o" is not on the allowed list: a link is a web address on cppreference.com, en.cppreference.com, docs.oracle.com, docs.python.org, developer.mozilla.org, www.postgresql.org, cp-algorithms.com');
    // A C++ lambda in a code span is code, not a link.
    expect(errors({ ...bilingualDsa(), hints: [...bilingualDsa().hints.slice(0, 2), "Sort with `sort(a.begin(), a.end(), [](int x)(y))`."] }, undefined).filter((e) => e.includes("link"))).toEqual([]);
  });
});

describe("the languages an item needs (L1, L2)", () => {
  const item = bilingualDsa();
  const { translations: _, ...english } = item;

  it("needs no language of its own while REQUIRED_TEXT_LANGUAGES is empty, and says so", () => {
    expect(REQUIRED_TEXT_LANGUAGES).toEqual([]);
    expect(errors(english)).toEqual([]);
    expect(warnings(english)).toContain("only English: Learn shows English to every learner");
  });

  it("refuses a translation in the base language, and a missing language the manifest asks for", () => {
    expect(errors({ ...item, translations: { en: hi(item) } })).toEqual(["translations.en: the item is written in en already; a translation is in the other language"]);
    expect(errors(english, BOTH)).toEqual([LANGUAGE_FAULTS.missing.error]);
  });

  it("asks only the Learn types: a project or a design case is not on Learn", () => {
    const r = { errors: [] as string[], warnings: [] as string[] };
    textProblems("project", { schema: "parikshaa.content/project@1", text_language: "en" }, r, { languages: BOTH });
    expect(r).toEqual({ errors: [], warnings: ["not on Learn: language not required (hi-Latn)"] });
  });

  it("lets a later version of a live one-language item miss the new language, unless its text changed by more than 20%", () => {
    const live = (similarity: number, languages: readonly string[] | null = ["en"]) => ({ languages: BOTH, published: { version: 1, languages, similarity } });
    const typo = ruleProblems("dsa-problem", english, live(0.93));
    expect(typo.errors).toEqual([]);
    expect(typo.warnings).toContain("translations.hi-Latn missing: add Hinglish in the next version (the live version 1 has none, and this one changes its text by less than 20%)");
    expect(ruleProblems("dsa-problem", english, live(0.93, null)).errors).toEqual([]);
    expect(errors(english, undefined).length).toBe(0);
    expect(ruleProblems("dsa-problem", english, live(0.6)).errors).toEqual(["translations.hi-Latn missing: the text changed by more than 20% since the live version 1, so this version needs Hinglish too"]);
    // A language the live version has stays, whatever the manifest says.
    expect(ruleProblems("dsa-problem", english, { published: { version: 3, languages: ["en", "hi-Latn"], similarity: 1 } }).errors).toEqual(["translations.hi-Latn missing: the live version 3 has Hinglish; keep it in every later version"]);
    expect(ruleProblems("dsa-problem", item, { published: { version: 3, languages: ["en", "hi-Latn"], similarity: 1 } }).errors).toEqual([]);
  });
});

describe("the duplicate check in each language (L14)", () => {
  it("gives each language's main text", () => {
    expect(mainTexts("dsa-problem", bilingualDsa()).map((t) => [t.lang, t.base, t.text.split("\n")[0]])).toEqual([
      ["en", true, "Total of a list"],
      ["hi-Latn", false, "List ka total"],
    ]);
    expect(mainTexts("lesson", lessonItem()).map((t) => t.lang)).toEqual(["en"]);
  });

  it("catches a translated copy, under its language, and never compares an item with itself", () => {
    const index = new TextIndex();
    const first = bilingualSql();
    expect(duplicateProblems(index, languageDocs("sql-problem", first), "problem:sql-customer-totals", "item 1 (sql-customer-totals)")).toEqual({ errors: [], warnings: [] });
    // Another item whose Hinglish is the first one's Hinglish, its English its own.
    const other = withHinglish(dsaItem({ slug: "copy-of-orders", translations: { "hi-Latn": first.translations["hi-Latn"] } }) as never, {});
    const found = duplicateProblems(index, languageDocs("dsa-problem", other), "problem:copy-of-orders", "item 2 (copy-of-orders)");
    expect(found.errors).toEqual(["translations.hi-Latn: the text is 100% the same as item 1 (sql-customer-totals) in Hinglish: a copy is not taken"]);
    // The same slug again (a later version): not a copy of itself.
    expect(duplicateProblems(new TextIndex(), languageDocs("sql-problem", first), "problem:sql-customer-totals", "x").errors).toEqual([]);
  });
});

describe("v1.1 manifests", () => {
  const doc = (manifest: unknown) => ({ schema: "parikshaa.content/bundle@1", manifest });

  it("takes languages, text_language and a track's translations", () => {
    expect(manifestProblems(doc(MANIFEST_V11))).toEqual([]);
    expect(manifestLanguages(MANIFEST_V11)).toEqual(["en", "hi-Latn"]);
    expect(manifestLanguages({})).toEqual([]);
  });

  it("refuses module titles that do not mirror the track's, and a translation in the tracks' own language", () => {
    const track = DSA_CP_TRACK;
    const short = { ...MANIFEST_V11, tracks: [{ ...track, translations: { "hi-Latn": { ...track.translations["hi-Latn"], modules: ["Seekhna kaise hai"] } } }] };
    expect(manifestProblems(doc(short))).toEqual([{ gate: "manifest", message: "manifest: tracks dsa-cp: translations.hi-Latn.modules has 1 titles, the track has 2 modules (the same count, in the same order)" }]);
    const same = { ...MANIFEST_V11, tracks: [{ ...track, translations: { en: track.translations["hi-Latn"] } }] };
    expect(manifestProblems(doc(same))).toEqual([{ gate: "manifest", message: "manifest: tracks dsa-cp: translations.en is the tracks' own language (text_language en)" }]);
    expect(manifestProblems(doc({ ...MANIFEST_V11, languages: ["en", "hi"] })).map((p) => p.message).join("\n")).toMatch(/languages\[1\]: must be one of/);
  });

  it("refuses a translation key the type has no text for, and a language that is not en or hi-Latn", () => {
    expect(schemaProblems("dsa-problem", withHi({ solutions: [] }))).toContain('translations.hi-Latn: unknown field "solutions"');
    expect(schemaProblems("dsa-problem", { ...bilingualDsa(), translations: { hi: { title: "x" } } }).join("\n")).toMatch(/translations: .*(property name|must be one of)/);
    expect(schemaProblems("lesson", { ...bilingualLesson(), course: "dsa-cp" }).join("\n")).toMatch(/course: must be one of/);
  });
});
