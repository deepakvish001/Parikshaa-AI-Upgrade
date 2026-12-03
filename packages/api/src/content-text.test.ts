import { describe, expect, it } from "vitest";
import { manifestLanguages, manifestProblems, schemaProblems } from "./content-bundle.js";
import { countWords, jaccard, lessonWords, ruleGates, ruleProblems, shingles, TextIndex, type RuleContext } from "./content-rules.js";
import { CONTENT_SCHEMAS } from "./content/schemas.js";
import { duplicateProblems, inLanguage, keepable, keptInBase, keptNote, languageDocs, LINK_HOSTS, linkProblems, mainTexts, REQUIRED_TEXT_LANGUAGES, textKept, textProblems } from "./content-text.js";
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
    // A statement rule under 20 words, cut down to two: the Hinglish learner loses the rule.
    const rule = "If no shop sells it, print -1 on its own line and print nothing else for that case.";
    const short = withHinglish({ ...bilingualDsa(), statement_rules: { ...bilingualDsa().statement_rules, no_answer: rule } }, { statement_rules: { ...hi(bilingualDsa()).statement_rules, no_answer: "-1 chhapo." } });
    expect(countWords(rule)).toBeLessThan(20);
    expect(errors(short)).toEqual([`translations.hi-Latn.statement_rules.no_answer: 2 words, the item has ${countWords(rule)}: it looks cut short`]);
    // Under 8 words, a field is too short to say.
    expect(errors(withHi({ statement_rules: { output_when_empty: "Ek." } }))).toEqual([]);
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
    // The formats and constraints are prose around their code, held to it like any other field.
    const format = "The first line contains a single integer `t`, the number of test cases. Each test case has 2 lines: the first holds `n`, the second holds `n` integers.";
    expect(errors(withHinglish({ ...bilingualDsa(), input_format: format }, { input_format: format }))).toEqual(["translations.hi-Latn.input_format: not translated: 100% the same words as the item's text"]);
    const rules = "Every date is a real date with a year from `2000` to `2099`, and the return date is never before the issue date, in every test of this problem.";
    expect(errors(withHinglish({ ...bilingualDsa(), constraints: rules }, { constraints: rules }))).toEqual(["translations.hi-Latn.constraints: not translated: 100% the same words as the item's text"]);
    // A format that is all code is rightly the same in both.
    const notation = "`n`\n`a_1 a_2 ... a_n`";
    expect(errors(withHinglish({ ...bilingualDsa(), input_format: notation }, { input_format: notation }))).toEqual([]);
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
    // Not rounded down to the limit it is over: 20, 20, 20 and 22 words are 20.5 on average.
    const twenty = "One two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty. ";
    const over = `${twenty.repeat(3)}One two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty more words.`;
    expect(warnings({ ...bilingualDsa(), statement: over }).filter((w) => w.startsWith("statement: sentences"))).toEqual(["statement: sentences have 20.5 words on average; simple English keeps them to 20 or fewer"]);
    expect(warnings({ ...bilingualDsa(), statement: twenty.repeat(4) }).filter((w) => w.startsWith("statement: sentences"))).toEqual([]);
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

  it("reads links as Learn's renderer does: the host a browser goes to, a label across lines, a backtick in the label, ``` mid-line", () => {
    // The same line in the English editorial and in its Hinglish, so only the link is at fault.
    const both = (line: string) => {
      const add = (md: string) => md.replace("[[code-tabs]]", `[[code-tabs]]\n\n${line}`);
      return { ...withHi({ editorial: add(hi(bilingualDsa()).editorial) }), editorial: add(bilingualDsa().editorial) };
    };
    const links = (line: string) => errors(both(line), BOTH).filter((e) => e.includes("link to"));
    const hosts = LINK_HOSTS.join(", ");
    const at = ["editorial", "translations.hi-Latn.editorial"];
    expect(links("Padho [ye](https://en.cppreference.com:x@example.org/sum).")).toEqual(
      at.map((a) => `${a}: link to example.org has a name or password before its host ("https://en.cppreference.com:x@example.org/sum"): a link is a web address on ${hosts}, written plainly`),
    );
    const other = at.map((a) => `${a}: link to example.org is not on the allowed list (${hosts})`);
    expect(links("Padho [ye\ndekho](https://example.org/sum).")).toEqual(other);
    expect(links("Padho [ye`dekho](https://example.org/x) aur `n` likho.")).toEqual(other);
    expect(links("Likho ``` yahan, [Aur](https://example.org/after).\n\n```\nx = 1\n```")).toEqual(other);
    // An allowed host, written plainly, passes; a name before it does not.
    expect(links("Padho [ye](https://en.cppreference.com/w/cpp/algorithm/accumulate).")).toEqual([]);
    expect(links("Padho [ye](https://me@en.cppreference.com/w/).")[0]).toMatch(/^editorial: link to en\.cppreference\.com has a name or password before its host/);
  });

  it("names a line that looks like a heading's start but shows as text on Learn's page", () => {
    const line = (md: string) => errors(withHi({ editorial: hi(bilingualDsa()).editorial.replace("[[code-tabs]]", `[[code-tabs]]\n\n${md}`) })).filter((e) => e.includes("shows as plain text on Learn's page"));
    expect(line("Ye dekho:\n  ### andar khiski heading")).toEqual([expect.stringMatching(/^translations\.hi-Latn\.editorial: line \d+ shows as plain text on Learn's page: ``` or ~~~ opens a code block only with a language name alone after it, and a # heading starts at the beginning of its line$/)]);
  });

  it("reads a visual's data by its kind: captions and notes in each translation, links in it, its script", () => {
    const item = bilingualDsa();
    const alt = item.translations["hi-Latn"].visuals[0]!.alt;
    // The Hinglish dry run without its notes, or with one of them.
    expect(errors(withHi({ visuals: [{ id: "walk", alt }] }))).toEqual(["translations.hi-Latn.visuals[id=walk].data missing"]);
    expect(errors(withHi({ visuals: [{ id: "walk", alt, data: { frames: [{ note: "1 jodo" }, {}] } }] }))).toEqual(["translations.hi-Latn.visuals[id=walk].data.frames[1].note missing"]);
    // A trace@1 dry run: each step's caption and the end's; a view's label only when it says something else.
    const trace = {
      ...item,
      visuals: [{ id: "walk", kind: "dry-run", alt: item.visuals[0]!.alt, data: { schema: "parikshaa.visual/trace@1", steps: { add: { caption: "Add {x} to the total.", focus: { layer: "a", at: "i" } } }, end: { caption: "The total is printed." }, view: [{ id: "a", layer: "array", label: "a", value: "a" }] } }],
    };
    const traced = (data: unknown) => withHinglish(trace as never, { visuals: [{ id: "walk", alt, data }] }) as unknown;
    expect(errors(traced({ steps: { add: { caption: "Total me {x} jodo." } }, end: { caption: "Total chhapa jata hai." } }))).toEqual([]);
    expect(errors(traced({ steps: {}, end: { caption: "Total chhapa jata hai." } }))).toEqual(["translations.hi-Latn.visuals[id=walk].data.steps.add missing"]);
    // A link in a note, in the item and in its Hinglish: the published editorial shows each note in its table.
    const note = "add 1 [x](https://example.org/a)";
    const linked = { ...item, visuals: [{ ...item.visuals[0]!, data: { frames: [{ step: 1, note, vars: { total: "[v](https://example.org/v)" } }, item.visuals[0]!.data.frames[1]!] } }] };
    const hinglishLinked = withHinglish(linked as never, { visuals: [{ id: "walk", alt, data: { frames: [{ note: "1 jodo [x](https://example.org/a)" }, { note: "2 jodo" }] } }] });
    const hosts = LINK_HOSTS.join(", ");
    expect(errors(hinglishLinked)).toEqual([
      `visuals[0].data.frames[0].note: link to example.org is not on the allowed list (${hosts})`,
      `visuals[0].data.frames[0].vars.total: link to example.org is not on the allowed list (${hosts})`,
      `translations.hi-Latn.visuals[id=walk].data.frames[0].note: link to example.org is not on the allowed list (${hosts})`,
    ]);
    // A Hinglish item's own dry run is in Latin script too.
    const { translations: _, ...english } = item;
    const devanagari = { ...english, text_language: "hi-Latn", editorial: hi(item).editorial, visuals: [{ ...item.visuals[0]!, data: { frames: [{ step: 1, note: "1 जोड़ो", vars: { total: 1 } }] } }] };
    expect(errors(devanagari)).toContain("visuals[0].data.frames[0].note: Hinglish is written in Latin script, not Devanagari");
  });
});

describe("fields kept in the item's language on purpose (keep_base)", () => {
  // The English contest statement of the Hinglish chapter that teaches reading one (DSA-CP §5d).
  const format = "The first line contains a single integer `t`, the number of test cases. Each test case has 2 lines: the first holds `n`, the second holds `n` integers.";
  const english = (over: Record<string, unknown> = {}) => ({ ...bilingualDsa(), input_format: format, ...over });
  const copied = (keep: readonly string[] | undefined, over: Record<string, unknown> = {}, patch: Record<string, unknown> = {}) => {
    const item = english(over);
    return withHinglish(item, { statement: item.statement, input_format: format, keep_base: keep, ...patch });
  };

  it("lets L8 pass exactly the fields it names, and nothing else", () => {
    expect(errors(copied(undefined))).toEqual([
      "translations.hi-Latn.statement: not translated: 100% the same words as the item's text",
      "translations.hi-Latn.input_format: not translated: 100% the same words as the item's text",
    ]);
    expect(errors(copied(["statement"]))).toEqual(["translations.hi-Latn.input_format: not translated: 100% the same words as the item's text"]);
    expect(errors(copied(["statement", "input_format"]))).toEqual([]);
    // Its schema: a list of the type's statement fields, in the translation only.
    expect(schemaProblems("dsa-problem", copied(["statement", "input_format"]))).toEqual([]);
    expect(schemaProblems("dsa-problem", copied([]))).toEqual([expect.stringMatching(/^translations\.hi-Latn\.keep_base: /)]);
    const statementFields = '"statement", "input_format", "output_format", "constraints", "statement_rules.case", "statement_rules.ties", "statement_rules.no_answer", "statement_rules.multiple_answers", "statement_rules.output_when_empty", "statement_rules.floating"';
    expect(schemaProblems("dsa-problem", copied(["Statement"]))).toEqual([`translations.hi-Latn.keep_base[0]: must be one of ${statementFields}`]);
    expect(schemaProblems("dsa-problem", { ...english(), keep_base: ["statement"] })).toContain('(item): unknown field "keep_base"');
  });

  it("is the item's text exactly, or left out: Learn shows the item's text there, never the copy", () => {
    const kept = "translations.hi-Latn.statement: kept in English (keep_base), so it is the item's text exactly, or left out: Learn shows the item's text there, never this one";
    const item = english({ statement: `${english().statement} Print \`total\` at the end.` });
    const keep = (statement: string) => errors(withHinglish(item, { statement, input_format: format, keep_base: ["statement", "input_format"] }));
    expect(keep(item.statement)).toEqual([]);
    // A changed code span, a line on top that Learn would never show, other words with the same code and numbers.
    expect(keep(item.statement.replace("`total`", "the total"))).toEqual([kept]);
    expect(keep(`*Ye statement jaan-boojh kar English me rakha gaya hai.*\n\n${item.statement}`)).toEqual([kept]);
    expect(keep(`${item.statement} `)).toEqual([kept]);
    const sameTokens = `Ek list ke saare numbers jodo; ${[...item.statement.matchAll(/`[^`]*`|\d+/g)].map((m) => m[0]).join(" ")}.`;
    expect(keep(sameTokens)).toEqual([kept]);
  });

  it("lets the translation leave a kept field out, at any depth, and reads it as the item's language", () => {
    const item = english();
    expect(errors(withHinglish(item, { statement: undefined, input_format: format, keep_base: ["input_format"] }))).toEqual(["translations.hi-Latn.statement missing"]);
    expect(errors(withHinglish(item, { statement: undefined, input_format: undefined, keep_base: ["statement", "input_format"] }))).toEqual([]);
    // statement_rules.output_when_empty is the item's only rule: kept, the translation needs no statement_rules.
    expect(errors(copied(["statement", "input_format", "statement_rules.output_when_empty"], {}, { statement_rules: undefined }))).toEqual([]);
    expect(errors(copied(["statement", "input_format"], {}, { statement_rules: undefined }))).toEqual(["translations.hi-Latn.statement_rules missing"]);
    // The report counts only the translated words, and says what is kept.
    const line = languagesLine(warnings(copied(["statement", "input_format"]), { languages: BOTH }));
    expect(line).toEqual([expect.stringMatching(/^languages: en \d+ words, hi-Latn \d+ words \(statement, input_format kept in English\)$/)]);
    // English kept in a Hinglish translation is not counted against its Hinglish (L10), as a copy would be.
    const l10 = (keep?: readonly string[]) => {
      const r = { errors: [] as string[], warnings: [] as string[] };
      const own = { text_language: "en", title: "Total of a list", statement: item.statement };
      textProblems("dsa-problem", { ...own, translations: { "hi-Latn": { title: "List ka total", statement: item.statement, ...(keep === undefined ? {} : { keep_base: keep }) } } }, r);
      return r.warnings.filter((w) => w.includes("common Hindi words"));
    };
    expect(l10()).toHaveLength(1);
    expect(l10(["statement"])).toEqual([]);
  });

  it("refuses a key that is not a statement field of the type, and one the item has no text at", () => {
    const wrong = (keep: readonly string[]) => errors(copied(["statement", "input_format", ...keep]));
    const fields = "statement, input_format, output_format, constraints, statement_rules.case, statement_rules.ties, statement_rules.no_answer, statement_rules.multiple_answers, statement_rules.output_when_empty, statement_rules.floating";
    const refused = (path: string) => `translations.hi-Latn.keep_base: "${path}" may not be kept in the item's language; dsa-problem keeps only ${fields} (the text the learner is asked to read)`;
    expect(wrong(["solutions"])).toEqual([refused("solutions")]);
    // A list, an object of fields, a key of the item that is not text: not a statement field.
    expect(wrong(["hints"])).toEqual([refused("hints")]);
    expect(wrong(["statement_rules"])).toEqual([refused("statement_rules")]);
    expect(wrong(["keep_base"])).toEqual([refused("keep_base")]);
    expect(wrong(["statement_rules.ties"])).toEqual(["translations.hi-Latn.keep_base: the item has no text at statement_rules.ties to keep"]);
    // An unknown key does not excuse a copy.
    expect(errors(copied(["statement", "inputformat"]))).toEqual([refused("inputformat"), "translations.hi-Latn.input_format: not translated: 100% the same words as the item's text"]);
    // Another type has its own fields; a lesson keeps none.
    expect(errors(withHinglish(bilingualMcq(), { keep_base: ["statement"] }), undefined, "mcq")[0]).toBe(
      `translations.hi-Latn.keep_base: "statement" may not be kept in the item's language; mcq keeps only stem, passage.title, passage.text (the text the learner is asked to read)`,
    );
    expect(keepable("sql-problem")).toEqual(["stem"]);
    expect(keepable("lesson")).toEqual([]);
    expect(errors(withHinglish(bilingualLesson(), { keep_base: ["title"] }), undefined, "lesson")).toContain("translations.hi-Latn.keep_base: lesson keeps no field in the item's language; translate every field");
    expect(schemaProblems("lesson", withHinglish(bilingualLesson(), { keep_base: ["title"] }))).toContain('translations.hi-Latn: unknown field "keep_base"');
  });

  it("never keeps a title, a hint, an editorial, an explanation or a revision card: the gate still reads them", () => {
    // The probe: everything but the lists kept, with a Hinglish of a few hundred words, used to pass with no error.
    const item = english();
    const hi = item.translations["hi-Latn"] as Record<string, unknown>;
    const all = ["title", "statement", "input_format", "output_format", "constraints", "editorial", "revision_card.front", "revision_card.back"];
    const lists = Object.fromEntries(Object.entries(hi).filter(([, v]) => Array.isArray(v)));
    const probe = { ...item, translations: { "hi-Latn": { ...lists, keep_base: all } } };
    const found = errors(probe);
    for (const k of ["title", "editorial", "revision_card.front", "revision_card.back"]) expect(found).toContain(`translations.hi-Latn.keep_base: "${k}" may not be kept in the item's language; dsa-problem keeps only ${keepable("dsa-problem").join(", ")} (the text the learner is asked to read)`);
    expect(found).toContain("translations.hi-Latn.title missing");
    expect(found).toContain("translations.hi-Latn.editorial missing");
    // The schema refuses them before gate 2 does.
    expect(schemaProblems("dsa-problem", withHinglish(item, { keep_base: ["editorial"] })).join("\n")).toMatch(/^translations\.hi-Latn\.keep_base\[0\]: must be one of "statement", /);
    expect(schemaProblems("mcq", withHinglish(bilingualMcq(), { keep_base: ["explanation"] })).join("\n")).toMatch(/^translations\.hi-Latn\.keep_base\[0\]: must be one of "stem", "passage\.title", "passage\.text"$/);
    // Every name a schema lists is one text field of its type.
    for (const type of ["dsa-problem", "sql-problem", "mcq", "lesson"] as const) {
      const listed = (((CONTENT_SCHEMAS[`${type}.schema.json`] as { $defs: { text: { properties: Record<string, { items?: { enum?: string[] } }> } } }).$defs.text.properties.keep_base?.items?.enum) ?? []);
      expect(keepable(type)).toEqual(listed);
    }
  });

  it("names the kept fields for the validator's note and for Learn", () => {
    const item = copied(["statement", "input_format"]);
    expect(keptInBase("dsa-problem", item)).toEqual([{ lang: "hi-Latn", fields: ["statement", "input_format"] }]);
    expect(keptNote(item, keptInBase("dsa-problem", item)[0]!)).toBe(
      "translations.hi-Latn keeps statement, input_format in English on purpose (keep_base): L8 (not translated) does not hold them, and Learn shows the item's English text for them",
    );
    // Only the valid ones; none for an item without keep_base.
    expect(keptInBase("dsa-problem", copied(["statement", "solutions"]))).toEqual([{ lang: "hi-Latn", fields: ["statement"] }]);
    expect(keptInBase("dsa-problem", bilingualDsa())).toEqual([]);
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

  it("holds a later version to the kept draft's languages while the live version's are not stored", () => {
    const over = (languages: readonly string[], manifest?: readonly string[]) => ({ ...(manifest === undefined ? {} : { languages: manifest }), published: { version: 1, languages: null, draft: { version: 2, languages }, similarity: 0.95 } });
    // v1 live, v2 a bilingual draft, v3 in English only: v3 would take Hinglish away.
    expect(ruleProblems("dsa-problem", english, over(["en", "hi-Latn"])).errors).toEqual([
      "translations.hi-Latn missing: the kept version 2, a draft over the live version 1, has Hinglish; keep it in every later version (which languages the live version has is not stored, so this version must not drop one the draft has)",
    ]);
    expect(ruleProblems("dsa-problem", item, over(["en", "hi-Latn"])).errors).toEqual([]);
    // The manifest asks for Hinglish and the draft has none: a warning that names whose languages it read.
    const asked = ruleProblems("dsa-problem", english, over(["en"], BOTH));
    expect(asked.errors).toEqual([]);
    expect(asked.warnings).toContain("translations.hi-Latn missing: add Hinglish in the next version (the kept version 2, a draft over the live version 1, has none, and this one changes its text by less than 20%)");
  });

  it("measures how much of the live text a later version keeps, word by word", () => {
    const stem = "Pens and price\nIf 3 pens cost Rs 45 in a shop near the school, how much do 7 pens cost at the same price?";
    const typo = stem.replace("shop", "store");
    // One word of 25: a typo fix keeps 96%; word 3-grams would say 77%, a change of more than 20%.
    expect(textKept(stem, typo)).toBeCloseTo(1 - 2 / 50, 5);
    expect(jaccard(shingles(stem), shingles(typo))).toBeLessThan(0.8);
    expect(textKept(stem, stem)).toBe(1);
    expect(textKept("", "")).toBe(1);
    expect(textKept(stem, "A train covers 120 km in 2 hours. How far does it go in 5 hours at the same speed?")).toBeLessThan(0.8);
    // A long text with a fifth of its words changed is just at the line; with more, under it.
    const words = Array.from({ length: 500 }, (_, i) => `w${i}`);
    const changed = (n: number) => words.map((w, i) => (i % Math.round(500 / n) === 0 ? `x${i}` : w)).join(" ");
    expect(textKept(words.join(" "), changed(50))).toBeGreaterThan(0.8);
    expect(textKept(words.join(" "), changed(125))).toBeLessThan(0.8);
  });
});

describe("the gate's cost", () => {
  it("reads a long run of [ in a lesson in well under a second", () => {
    const lesson = bilingualLesson();
    for (const run of ["[".repeat(100_000), "[a](".repeat(25_000)]) {
      const sections = lesson.sections.map((s, i) => (i === 0 ? { ...s, body: `${s.body}\n\n${run}` } : s));
      const started = performance.now();
      ruleProblems("lesson", { ...lesson, sections }, { languages: BOTH });
      expect(performance.now() - started).toBeLessThan(1000);
    }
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
    // The same slug again (a later version, in both languages), against the site holding the first as #indexSite adds it
    // (one key for the slug, in every language): not a copy of itself.
    const site = new TextIndex();
    const live = "the site's problem sql-customer-totals";
    for (const t of mainTexts("sql-problem", first)) site.add({ label: t.base ? live : inLanguage(live, t.lang), key: "problem:sql-customer-totals", shingles: shingles(t.text) });
    expect(duplicateProblems(site, languageDocs("sql-problem", { ...first, version: 2 }), "problem:sql-customer-totals", "item 1 (sql-customer-totals)")).toEqual({ errors: [], warnings: [] });
    // Another slug with the same text is a copy, in each language.
    expect(duplicateProblems(site, languageDocs("sql-problem", first), "problem:sql-totals-again", "item 2 (sql-totals-again)").errors).toEqual([
      `the text is 100% the same as ${live}: a copy is not taken`,
      `translations.hi-Latn: the text is 100% the same as ${live} in Hinglish: a copy is not taken`,
    ]);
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

  it("takes links in a track's description only to the allowed hosts, in each language", () => {
    const hosts = LINK_HOSTS.join(", ");
    const linked = { ...MANIFEST_V11, tracks: [{ ...DSA_CP_TRACK, description: "Course notes: [read more](https://example.org/x)", translations: { "hi-Latn": { ...DSA_CP_TRACK.translations["hi-Latn"], description: "Notes: [aur padho](https://en.cppreference.com:x@example.org/)" } } }] };
    expect(manifestProblems(doc(linked))).toEqual([
      { gate: "manifest", message: `manifest: tracks dsa-cp: description: link to example.org is not on the allowed list (${hosts})` },
      { gate: "manifest", message: `manifest: tracks dsa-cp: translations.hi-Latn.description: link to example.org has a name or password before its host ("https://en.cppreference.com:x@example.org/"): a link is a web address on ${hosts}, written plainly` },
    ]);
    expect(linkProblems("See [sort](https://en.cppreference.com/w/cpp/algorithm/sort).")).toEqual([]);
  });

  it("refuses a translation key the type has no text for, and a language that is not en or hi-Latn", () => {
    expect(schemaProblems("dsa-problem", withHi({ solutions: [] }))).toContain('translations.hi-Latn: unknown field "solutions"');
    expect(schemaProblems("dsa-problem", { ...bilingualDsa(), translations: { hi: { title: "x" } } }).join("\n")).toMatch(/translations: .*(property name|must be one of)/);
    expect(schemaProblems("lesson", { ...bilingualLesson(), course: "dsa-cp" }).join("\n")).toMatch(/course: must be one of/);
  });
});
