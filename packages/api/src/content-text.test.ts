import { describe, expect, it } from "vitest";
import { manifestLanguages, manifestProblems, schemaProblems } from "./content-bundle.js";
import { ruleProblems } from "./content-rules.js";
import { bilingualDsa, bilingualLesson, DSA_CP_TRACK, MANIFEST_V11 } from "./testing/content-v11-fixtures.js";

/**
 * CONTENT-FORMAT v1.1 at intake (plan P02b, launch preview): `translations`
 * in the four Learn types, the manifest's `languages`, `text_language` and
 * `tracks[].translations`, and `lesson.course: dsa` pass gate 1; gate 2 holds
 * each translation to the item where that is cheap (content-text.ts).
 */

const hi = (item: ReturnType<typeof bilingualDsa>) => item.translations["hi-Latn"];
const withHi = (patch: Record<string, unknown>) => {
  const item = bilingualDsa();
  return { ...item, translations: { "hi-Latn": { ...hi(item), ...patch } } };
};
const errors = (item: unknown, languages?: readonly string[]) => ruleProblems("dsa-problem", item, languages === undefined ? {} : { languages }).errors;

describe("v1.1 items at gates 1 and 2", () => {
  it("takes a bilingual DSA problem and a course dsa lesson", () => {
    expect(schemaProblems("dsa-problem", bilingualDsa())).toEqual([]);
    expect(ruleProblems("dsa-problem", bilingualDsa(), { languages: ["en", "hi-Latn"] })).toEqual({ errors: [], warnings: [] });
    expect(schemaProblems("lesson", bilingualLesson())).toEqual([]);
    expect(ruleProblems("lesson", bilingualLesson(), { languages: ["en", "hi-Latn"] }).errors).toEqual([]);
  });

  it("refuses a translation key the type has no text for, and a language that is not en or hi-Latn", () => {
    expect(schemaProblems("dsa-problem", withHi({ solutions: [] }))).toContain('translations.hi-Latn: unknown field "solutions"');
    expect(schemaProblems("dsa-problem", { ...bilingualDsa(), translations: { hi: { title: "x" } } }).join("\n")).toMatch(/translations: .*(property name|must be one of)/);
    expect(schemaProblems("lesson", { ...bilingualLesson(), course: "dsa-cp" }).join("\n")).toMatch(/course: must be one of/);
  });

  it("refuses a translation in the base language, and a missing language the manifest asks for", () => {
    const item = bilingualDsa();
    expect(errors({ ...item, translations: { en: hi(item) } })).toEqual(["translations.en: the item is written in en already; a translation is in the other language"]);
    const { translations: _, ...english } = item;
    expect(errors(english, ["en", "hi-Latn"])).toEqual(["translations.hi-Latn missing: this bundle's manifest asks for en and hi-Latn"]);
    expect(errors(english)).toEqual([]);
  });

  it("wants every text key the item has, and nothing it lacks", () => {
    const { statement: _, ...rest } = hi(bilingualDsa());
    expect(errors({ ...bilingualDsa(), translations: { "hi-Latn": rest } })).toEqual(["translations.hi-Latn.statement missing"]);
    expect(errors(withHi({ statement_rules: { output_when_empty: "Hamesha ek.", ties: "Barabari me pehla." } }))).toEqual(["translations.hi-Latn.statement_rules.ties: the item has no ties"]);
  });

  it("matches arrays by their key, else by position with the same count", () => {
    expect(errors(withHi({ hints: ["Ek.", "Do."] }))).toEqual(["translations.hi-Latn.hints: 2 entries, the item has 3 (the same count, in the same order)"]);
    expect(errors(withHi({ approaches: [{ name: "better", summary: "Beech ka raasta." }] }))).toEqual(["translations.hi-Latn.approaches[0]: the item has no entry with name better"]);
    expect(errors(withHi({ visuals: [{ id: "other", alt: "Kuch aur dikhata hai." }] }))).toEqual(["translations.hi-Latn.visuals[0]: the item has no entry with id other"]);
    expect(errors(withHi({ test_plan: [{ group: "samples", tests: [{ explanation: "6." }] }] }))).toEqual(["translations.hi-Latn.test_plan[group=samples].tests: 1 entries, the item has 2 (the same count, in the same order)"]);
  });

  it("holds code, markers and numbers to the item's", () => {
    const item = bilingualDsa();
    const editorial = hi(item).editorial;
    expect(errors(withHi({ editorial: editorial.replace("[[code-tabs]]", "```cpp\nint main() {}\n```\n\n[[code-tabs]]") }))).toEqual([
      "translations.hi-Latn.editorial: the code blocks differ from the item's (code is never translated; the same blocks, byte for byte)",
    ]);
    expect(errors(withHi({ editorial: editorial.replace("[[visual:walk]]", "") }))).toEqual(["translations.hi-Latn.editorial: the [[...]] markers or {{placeholders}} differ from the item's"]);
    // A number that decides the answer is an error; one in an editorial, a warning.
    expect(errors(withHi({ input_format: "Pehli line me n. Doosri me 2 integers." }))).toEqual(["translations.hi-Latn.input_format: the numbers differ from the item's (write numbers as digits in both languages)"]);
    const loose = ruleProblems("dsa-problem", withHi({ editorial: editorial.replace("64-bit", "teen-bit") }));
    expect(loose.errors).toEqual([]);
    expect(loose.warnings).toEqual(["translations.hi-Latn.editorial: the numbers differ from the item's (write numbers as digits in both languages)"]);
  });

  it("wants Hinglish in Latin script, and the Hinglish editorial headings", () => {
    expect(errors(withHi({ title: "सूची का टोटल" }))).toEqual(["translations.hi-Latn.title: Hinglish is written in Latin script, not Devanagari"]);
    const english = hi(bilingualDsa()).editorial.replace("## Samasya samjho", "## Understand The Problem");
    expect(errors(withHi({ editorial: english }))[0]).toMatch(/^translations\.hi-Latn\.editorial: ## headings must be exactly "Samasya", "Samasya samjho"/);
  });

  it("warns, not refuses, when prose is the item's own text", () => {
    const item = bilingualDsa();
    const copy = ruleProblems("dsa-problem", withHi({ statement: item.statement }));
    expect(copy.errors).toEqual([]);
    expect(copy.warnings).toEqual(["translations.hi-Latn.statement: the same as the item's text: is it translated?"]);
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
});
