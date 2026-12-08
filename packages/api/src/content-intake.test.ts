import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { schemaProblems } from "./content-bundle.js";
import { LONG_EDITORIAL_WORDS, ruleProblems } from "./content-rules.js";

/**
 * The writer kit's intake (tracker 142w; STAGING-FINISH §4 lane 2G, §6.3 G1-G6; docs/content/INTAKE.md):
 * scripts/content-from-docs.mjs reads a writer's lesson folder (lesson.md, quiz.md, images/, and the Hinglish
 * lesson.hg.md, quiz.hg.md) back as a lesson@1 item, and scripts/content-intake.mjs takes a delivery (DSA editorials,
 * lessons) into the launch content through the gates: G1 the upload's gates 1-2, G2 the version and the editorial's
 * length, G3 the diff guard, G4 depth, G5 worked examples run through the Python reference, G6 one slug and title.
 * The editorial pilot's 10 items (STAGING-FINISH §6.3) pass through intake; the template converts to a valid item.
 * G1 and G6 use packages/api/dist ("npm run build", which `npm run check` does first).
 */

type Item = Record<string, unknown> & {
  slug: string;
  version: number;
  sections: { kind: string; heading: string; body: string; code?: { lang: string; src: string; stdin?: string; expected_output?: string; caption?: string }[]; visual?: { id: string; kind: string; alt: string; data: { schema: string; layers: { id: string; layer: string; label: string }[]; frames: { step: string; caption: string; state: Record<string, unknown> }[] } }; qa?: { q: string; a: string }[] }[];
  quiz: { stem: string; options: string[]; correct: number; explanation: string }[];
  revision_card: { front: string; back: string };
  media?: { key: string; file: string; alt: string; caption?: string }[];
  translations?: Record<string, Record<string, unknown> & { sections?: { heading: string; body: string; code?: { caption: string }[]; visual?: { alt: string; data: { frames: { caption: string }[] } } }[] }>;
};
type Converted = { item: Item; pictures: { key: string; path: string; file: string }[]; warnings: string[]; base: string | null };
type FromDocs = {
  convert(dir: string, options?: { base?: { item: unknown; file: string } | null; root?: string }): Converted;
  layout(item: Item): { json: Item; files: Map<string, string> };
  writeLesson(result: Converted, out: string): string[];
  frontMatter(md: string): { data: Record<string, string | string[]>; body: string; bodyLine: number };
  pictureInfo(bytes: Uint8Array): { format: string; width: number | null; height: number | null } | null;
  pictureKey(path: string): string;
  asOutcome(o: string): string;
  DocsError: new (message: string) => Error;
  main(argv: readonly string[], out?: (s: string) => void, err?: (s: string) => void): number;
};
type Report = { kind: string; slug: string; status: string; changed: boolean; version?: { from: number; to: number }; gates: Record<string, string[]>; warnings: string[]; notes: string[]; examples?: { checked: number; skipped: number }; target?: string };
type Intake = {
  intake(paths: string[], options?: { root?: string; dryRun?: boolean }): Promise<{ reports: Report[]; global: string[]; ok: boolean; written: string[] }>;
  workedExamples(md: string): { examples: { line: number; input: string; output: string; inline?: boolean }[]; skipped: number };
  main(argv: readonly string[], out?: (s: string) => void, err?: (s: string) => void): Promise<number>;
};

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
const LAUNCH = join(ROOT, "content", "launch");
const TEMPLATES = join(ROOT, "docs", "content", "templates");
let docs: FromDocs;
let take: Intake;
let briefs: { slidesTable(visual: unknown): string | null };
const scratch = mkdtempSync(join(tmpdir(), "content-intake-test-"));
beforeAll(async () => {
  docs = (await import(new URL("../../../scripts/content-from-docs.mjs", import.meta.url).href)) as FromDocs;
  take = (await import(new URL("../../../scripts/content-intake.mjs", import.meta.url).href)) as Intake;
  briefs = (await import(new URL("../../../scripts/content-briefs.mjs", import.meta.url).href)) as typeof briefs;
});
afterAll(() => rmSync(scratch, { recursive: true, force: true }));

let folders = 0;
const fresh = (name: string) => {
  const dir = join(scratch, `${name}-${++folders}`);
  mkdirSync(dir, { recursive: true });
  return dir;
};

/** A WebP picture's first bytes (a lossless VP8L header) of this size: what the converter reads of a picture. */
function webp(width: number, height = 900): Uint8Array {
  const b = Buffer.alloc(40);
  b.write("RIFF", 0);
  b.writeUInt32LE(32, 4);
  b.write("WEBP", 8);
  b.write("VP8L", 12);
  b.writeUInt32LE(20, 16);
  b[20] = 0x2f;
  b.writeUInt32LE((((width - 1) & 0x3fff) | (((height - 1) & 0x3fff) << 14)) >>> 0, 21);
  return new Uint8Array(b);
}
const png = (width: number) => {
  const b = Buffer.alloc(33);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(b, 0);
  b.writeUInt32BE(13, 8);
  b.write("IHDR", 12);
  b.writeUInt32BE(width, 16);
  b.writeUInt32BE(1000, 20);
  return new Uint8Array(b);
};

/** Prose of about `words` words, every sentence its own numbers (no repeat), in English or Hinglish. */
const prose = (from: number, words: number, hg = false): string => {
  const paragraphs: string[] = [];
  let sentences: string[] = [];
  let n = 0;
  for (let i = from; n < words; i++) {
    sentences.push(hg ? `Kadam ${i} par chalti ginti ${i * 3} ko seema ${i * 7} se milao, phir aage badho.` : `Step ${i} compares the running count ${i * 3} with the limit ${i * 7}, then moves on.`);
    n += hg ? 14 : 13;
    if (sentences.length === 4) {
      paragraphs.push(sentences.join(" "));
      sentences = [];
    }
  }
  if (sentences.length > 0) paragraphs.push(sentences.join(" "));
  return paragraphs.join("\n\n");
};

const CPP = "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a + b << \"\\n\";\n    return 0;\n}";
const JAVA = "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        int a = in.nextInt();\n        int b = in.nextInt();\n        System.out.println(a + b);\n    }\n}";
const fence = (info: string, body: string) => `\`\`\`${info}\n${body}\n\`\`\``;

/** A whole lesson in the writer kit's Markdown, in English or in Hinglish (the same parts, code and data). */
function lessonMd(o: { slug: string; stage: string; title: string; hg?: boolean; seo?: boolean }): string {
  const hg = o.hg === true;
  const t = (en: string, hi: string) => (hg ? hi : en);
  return [
    "---",
    `slug: ${o.slug}`,
    `title: "${o.title}"`,
    `stage: ${o.stage}`,
    `chapter: ${o.slug}`,
    "outcomes:",
    `  - ${t("make a decision table for a problem with many conditions", "kai conditions wale sawaal ki decision table banana")}`,
    `  - ${t("check every condition at 0 and at each threshold", "har condition ko 0 par aur har seema par jaanchna")}`,
    ...(o.seo === true
      ? ['seo_title: "If-else practice: decision tables in C++ and Java"', 'seo_description: "Revise if-else with a decision table: check 0, equal values and every boundary, then solve mixed problems in C++ and Java."', "seo_keywords: [if else practice, decision table, boundary testing, java if else]"]
      : []),
    "---",
    "",
    "<!-- The writer's note: it never shows. -->",
    "",
    `## [why] ${t("Why this matters", "Ye kyun zaroori hai")}`,
    "",
    prose(1, 220, hg),
    "",
    `## [concept] ${t("One idea in plain words", "Ek idea, saral shabdon me")}`,
    "",
    prose(100, 240, hg),
    "",
    `![${t("An if-else ladder drawn as stairs: the walk stops at the first true step.", "Seedhi jaisi if-else ladder: chalna pehli sach wali seedhi par rukta hai.")}](images/stairs.webp "${t("The ladder stops at the first true condition.", "Ladder pehli sach condition par rukti hai.")}")`,
    "",
    "> [!NOTE]",
    `> ${t("A ladder checks its steps from the top.", "Ladder apni seedhiyan upar se jaanchti hai.")}`,
    "",
    "> [!STEPS]",
    `> 1. **${t("Read", "Padho")}**: ${t("read the 3 sides.", "3 bhujayein padho.")}`,
    `> 2. **${t("Check", "Jaancho")}**: ${t("each side is less than the sum of the other 2.", "har bhuja baaki 2 ke jod se chhoti hai.")}`,
    "",
    `## [example] ${t("Worked examples", "Hal kiye udaharan")}`,
    "",
    `### ${t("Example 1: add two numbers", "Example 1: do number jodo")}`,
    "",
    prose(200, 120, hg),
    "",
    fence("cpp run", CPP),
    "",
    fence("java run", JAVA),
    "",
    fence("input", "3 4"),
    "",
    fence("output", "7"),
    "",
    "> [!STEPS]",
    `> ${t("Dry run of Example 1 on 3 4: both numbers are read, added, and 7 is printed.", "3 4 par Example 1 ka dry run: dono number padhe, jode, aur 7 chhapa.")}`,
    ">",
    `> | Step | What happens | Variables | Output |`,
    "> |---|---|---|---|",
    `> | 1 | ${t("Read `a = 3`.", "`a = 3` padho.")} | a = 3 | |`,
    `> | 2 | ${t("Read `b = 4`.", "`b = 4` padho.")} | a = 3; b = 4 | |`,
    `> | 3 | ${t("Add them: 3 + 4 = 7.", "Jodo: 3 + 4 = 7.")} | a = 3; b = 4 | |`,
    `> | 4 | ${t("Print 7.", "7 chhapo.")} | a = 3; b = 4 | 7 |`,
    `> | 5 | ${t("The program ends.", "Program khatam.")} | a = 3; b = 4 | 7 |`,
    "",
    `## [misconception] ${t("Where people slip", "Log kahan fisalte hain")}`,
    "",
    prose(300, 160, hg),
    "",
    `## [interview] ${t("Interview questions", "Interview ke sawaal")}`,
    "",
    t("Questions an interviewer asks about ladders.", "Ladder par interviewer ke sawaal."),
    "",
    `**Q:** ${t("Why does the order of the steps matter?", "Seedhiyon ka kram kyun maayne rakhta hai?")}`,
    "",
    `**A:** ${t("The ladder stops at the first true step, so a general step put first hides the specific ones below it.", "Ladder pehli sach seedhi par rukti hai, isliye pehle rakhi aam seedhi neeche ki khaas seedhiyon ko chhupa deti hai.")}`,
    "",
    `**Q:** ${t("How do you test a threshold of 500?", "500 ki seema kaise test karte ho?")}`,
    "",
    `**A:** ${t("Run 499, 500 and 501, so each side of the boundary and the boundary itself are seen.", "499, 500 aur 501 chalao, taaki seema ke dono taraf aur seema khud dikhe.")}`,
    "",
    `## [summary] ${t("Cheat sheet", "Cheat sheet: yaad rakho")}`,
    "",
    `- ${t("Make the decision table first.", "Pehle decision table banao.")}`,
    `- ${t("Test 0, equal values and each threshold.", "0, barabar values aur har seema test karo.")}`,
    "",
    `**Card front:** ${t("How do you solve a problem with many cases?", "Kai cases wala sawaal kaise hal karte ho?")}`,
    "",
    `**Card back:** ${t("Make the decision table, order the rows, and test each threshold and its 2 neighbours.", "Decision table banao, rows ka kram tay karo, aur har seema aur uske 2 padosi test karo.")}`,
    "",
  ].join("\n");
}

function quizMd(hg = false): string {
  const t = (en: string, hi: string) => (hg ? hi : en);
  return [
    `## 1. ${t("Sides 4 4 4. A ladder checks two equal before all equal. What does it print?", "Bhujayein 4 4 4. Ladder sab barabar se pehle do barabar jaanchti hai. Kya chhapega?")}`,
    "",
    "- [ ] Equilateral",
    "- [x] Isosceles",
    "- [ ] Scalene",
    `- [ ] ${t("Not a triangle", "Triangle nahi")}`,
    "",
    `**Why:** ${t("The ladder stops at the first true check, and two equal is true first.", "Ladder pehli sach jaanch par rukti hai, aur do barabar pehle sach hota hai.")}`,
    "",
    `## 2. ${t("What does this print?", "Ye kya chhapta hai?")}`,
    "",
    fence("cpp", 'int x = 7;\nif (x = 5) cout << "five";'),
    "",
    "- [x] `five`",
    `- [ ] ${t("nothing", "kuch nahi")}`,
    "- [ ] `7`",
    `- [ ] ${t("it does not compile", "compile nahi hota")}`,
    "",
    `**Why:** ${t("`x = 5` puts 5 in `x`, and 5 counts as true.", "`x = 5` `x` me 5 rakhta hai, aur 5 sach maana jaata hai.")}`,
    "",
    `## 3. ${t("Which inputs test a threshold of 500?", "500 ki seema kaunse input test karte hain?")}`,
    "",
    "- [ ] 0, 500, 1000",
    "- [x] 499, 500, 501",
    "- [ ] 500, 600, 700",
    "- [ ] 1, 2, 3",
    "",
    `**Why:** ${t("Just below, on and just above the threshold.", "Seema se thoda neeche, seema par aur thoda upar.")}`,
    "",
  ].join("\n");
}

/** A writer's lesson folder: lesson.md, quiz.md, images/stairs.webp, and the Hinglish unless `hg` is false. */
function lessonFolder(dir: string, o: { slug: string; stage: string; title: string; hg?: boolean; seo?: boolean }) {
  mkdirSync(join(dir, "images"), { recursive: true });
  writeFileSync(join(dir, "lesson.md"), lessonMd(o));
  writeFileSync(join(dir, "quiz.md"), quizMd());
  writeFileSync(join(dir, "images", "stairs.webp"), webp(1600));
  if (o.hg !== false) {
    writeFileSync(join(dir, "lesson.hg.md"), lessonMd({ ...o, hg: true, seo: false }));
    writeFileSync(join(dir, "quiz.hg.md"), quizMd(true));
  }
  return dir;
}

const BOTH = ["en", "hi-Latn"];
const gateErrors = (item: unknown, assets: Map<string, Uint8Array>, languages = BOTH) => {
  const schema = schemaProblems("lesson", item);
  return schema.length > 0 ? schema : ruleProblems("lesson", item, { assets, file: "item.json", languages, sources: [] }).errors;
};
const STAIRS = new Map([["images/stairs.webp", webp(1600)]]);

describe("the lesson converter (content-from-docs)", () => {
  it("turns the writer kit's templates into a valid lesson item: every part where the format says", () => {
    const dir = fresh("template");
    cpSync(join(TEMPLATES, "lesson.md"), join(dir, "lesson.md"));
    cpSync(join(TEMPLATES, "quiz.md"), join(dir, "quiz.md"));
    mkdirSync(join(dir, "images"));
    writeFileSync(join(dir, "images", "picture-name.webp"), webp(1600));
    const { item, warnings, base } = docs.convert(dir, { base: null });
    expect(base).toBeNull();
    expect(schemaProblems("lesson", item)).toEqual([]);
    // The template's placeholder text is short: the 800-word floor is the one rule it misses.
    const rules = ruleProblems("lesson", item, { assets: new Map([["images/picture-name.webp", webp(1600)]]), file: "item.json", languages: ["en"], sources: [] });
    expect(rules.errors).toEqual([expect.stringMatching(/^sections: \d+ words, a lesson needs at least 800/)]);
    expect(warnings).toContainEqual(expect.stringMatching(/slides table has 3 steps/));
    expect(item.sections.map((s) => s.kind)).toEqual(["why", "concept", "example", "note", "misconception", "interview", "summary"]);
    expect(item.outcomes).toEqual(["can first thing the learner can do after this lesson (start with a verb)", "can second thing the learner can do"]);
    const example = item.sections[2]!;
    expect(example.body).toBe("### Example 1: a short name for it\n\nThe problem in one or two lines, and how we think about it.");
    expect(example.code!.map((c) => [c.lang, c.stdin, c.expected_output, c.caption])).toEqual([
      ["cpp", "3 4\n", "7\n", "Example 1: a short name for it, C++"],
      ["java", "3 4\n", "7\n", "Example 1: a short name for it, Java"],
    ]);
    expect(example.visual).toMatchObject({ id: "s03-slides", kind: "dry-run", alt: "Dry run of Example 1 on 3 4: both numbers are read, added, and 7 is printed." });
    expect(example.visual!.data.schema).toBe("parikshaa.visual/frames@1");
    expect(example.visual!.data.layers).toEqual([
      { id: "vars", layer: "vars", label: "variables" },
      { id: "output", layer: "output", label: "output" },
    ]);
    expect(example.visual!.data.frames.at(-1)).toEqual({ step: "3", caption: "Print `a + b = 7`.", state: { vars: { vars: [{ name: "a", v: "3" }, { name: "b", v: "4" }] }, output: { lines: ["7"] } } });
    expect(item.sections[1]!.body).toContain("[[img:picture-name]]");
    expect(item.sections[1]!.body).toContain("> [!STEPS]\n> 1. **First step**: one line.");
    expect(item.media).toEqual([{ key: "picture-name", file: "images/picture-name.webp", alt: "What the picture shows, for someone who cannot see it (15-300 characters).", caption: "One line under the picture." }]);
    expect(item.sections[5]).toMatchObject({ kind: "interview", body: "Questions an interviewer asks about this idea.", qa: [{ q: "The question an interviewer asks?", a: "The answer, in 2-5 sentences." }, { q: "A second question?", a: "Its answer." }] });
    expect(item.revision_card).toEqual({ front: "One question that checks the whole lesson?", back: "Its answer in about 3 lines." });
    expect(item.sections[6]!.body).toBe("- First thing to remember.\n- Second thing to remember.");
    expect(item.quiz.map((q) => q.correct)).toEqual([1, 0, 2]);
    expect(item.quiz[1]!.stem).toBe('The second question, which may show code:\n\n```cpp\nint x = 7;\nif (x = 5) cout << "five";\n```\n\nWhat does it print?');
    const text = JSON.stringify(item);
    for (const gone of ["<!--", "```cpp run", "```input", "```output", "**Q:**", "**Card front:**", "| Step |"]) expect(text).not.toContain(gone);
  });

  it("makes a whole lesson in two languages that passes the gates, the Hinglish matched part by part", () => {
    const dir = lessonFolder(fresh("whole"), { slug: "ladder-practice", stage: "S1", title: "Ladders in practice", seo: true });
    const { item, warnings } = docs.convert(dir, { base: null });
    expect(warnings).toEqual(['the chapter "ladder-practice" is not in the curriculum: no placement']);
    expect(gateErrors(item, STAIRS)).toEqual([]);
    expect(item.seo).toEqual({ title: "If-else practice: decision tables in C++ and Java", description: expect.any(String), keywords: ["if else practice", "decision table", "boundary testing", "java if else"] });
    const hg = item.translations!["hi-Latn"]!;
    expect(hg.title).toBe("Ladders in practice");
    expect(hg.sections!.map((s) => s.heading)[0]).toBe("Ye kyun zaroori hai");
    expect(hg.sections![2]!.code).toEqual([{ caption: "Example 1: do number jodo, C++" }, { caption: "Example 1: do number jodo, Java" }]);
    expect(hg.sections![2]!.visual!.alt).toBe("3 4 par Example 1 ka dry run: dono number padhe, jode, aur 7 chhapa.");
    expect(hg.sections![2]!.visual!.data.frames.map((f) => f.caption)).toEqual(["`a = 3` padho.", "`b = 4` padho.", "Jodo: 3 + 4 = 7.", "7 chhapo.", "Program khatam."]);
    expect(hg.media).toEqual([{ key: "stairs", alt: "Seedhi jaisi if-else ladder: chalna pehli sach wali seedhi par rukta hai.", caption: "Ladder pehli sach condition par rukti hai." }]);
    expect(hg.revision_card).toEqual({ front: "Kai cases wala sawaal kaise hal karte ho?", back: expect.stringContaining("Decision table banao") });
    expect((hg.quiz as { options: string[] }[])[1]!.options).toEqual(["`five`", "kuch nahi", "`7`", "compile nahi hota"]);
  });

  it("writes the item in the repo's layout: a file per section and language, the pictures in images/", () => {
    const dir = lessonFolder(fresh("layout"), { slug: "ladder-practice", stage: "S1", title: "Ladders in practice" });
    const result = docs.convert(dir, { base: null });
    const out = fresh("layout-out");
    const written = docs.writeLesson(result, out);
    expect(written).toContain("s01-why.md");
    expect(written).toContain("s06-summary.hg.md");
    expect(written).toContain("images/stairs.webp");
    const json = JSON.parse(readFileSync(join(out, "item.json"), "utf8")) as Item;
    expect(json.sections[0]!.body).toEqual({ $file: "s01-why.md" });
    expect(json.translations!["hi-Latn"]!.sections![0]!.body).toEqual({ $file: "s01-why.hg.md" });
    expect(readFileSync(join(out, "s01-why.md"), "utf8")).toBe(`${result.item.sections[0]!.body}\n`);
  });

  it("takes the fields a writer does not write from the lesson it replaces", () => {
    const file = join(LAUNCH, "S1", "dohraao-decisions", "lesson", "item.json");
    const base = JSON.parse(readFileSync(file, "utf8")) as Item;
    const dir = lessonFolder(fresh("based"), { slug: "dohraao-decisions", stage: "S1", title: "Revision 2: decisions" });
    const { item } = docs.convert(dir, { base: { item: base, file } });
    for (const key of ["placement", "tags", "course", "difficulty", "prerequisites", "next", "tier", "version"]) expect(item[key], key).toEqual(base[key]);
    expect(item.authoring).toMatchObject({ generated_with: "human", review: { state: "draft" } });
  });

  it("refuses a folder it cannot read as the guide says, naming the file and line", () => {
    const cases: [string, (dir: string) => void, RegExp][] = [
      ["no quiz", (d) => rmSync(join(d, "quiz.md")), /no quiz\.md/],
      ["an unknown kind", (d) => edit(d, "lesson.md", "## [why]", "## [intro]"), /lesson\.md line \d+: \[intro\] is not a kind of section/],
      ["a heading without a kind", (d) => edit(d, "lesson.md", "## [misconception] Where people slip", "## Where people slip"), /a section starts "## \[kind\] Heading"/],
      ["a program with no output", (d) => edit(d, "lesson.md", "```output\n7\n```", ""), /has no ```output block after it/],
      ["a 7th code block", (d) => edit(d, "lesson.md", "```input\n3 4\n```", ["```input\n3 4\n```\n\n```output\n7\n```", fence("cpp run", CPP), fence("java run", JAVA), "```input\n3 4\n```\n\n```output\n7\n```", fence("cpp run", CPP), fence("java run", JAVA), fence("cpp run", CPP), "```input\n3 4\n```"].join("\n\n")), /7 code blocks; at most 6/],
      ["a second slides table", (d) => edit(d, "lesson.md", "## [misconception]", "> [!STEPS]\n> Again.\n>\n> | Step | What happens |\n> |---|---|\n> | 1 | a |\n> | 2 | b |\n\n## [misconception]"), /a second slides table in this section/],
      ["two right options", (d) => edit(d, "quiz.md", "- [ ] Scalene", "- [x] Scalene"), /two options are marked \[x\]/],
      ["no right option", (d) => edit(d, "quiz.md", "- [x] 499, 500, 501", "- [ ] 499, 500, 501"), /quiz\.md question 3 .*no option is marked \[x\]/],
      ["an SVG picture", (d) => writeFileSync(join(d, "images", "stairs.webp"), '<svg xmlns="http://www.w3.org/2000/svg"></svg>'), /images\/stairs\.webp is not a PNG, JPEG or WebP picture/],
      ["a narrow picture", (d) => writeFileSync(join(d, "images", "stairs.webp"), webp(1200)), /1200 px wide; a picture is at least 1600 px wide/],
      ["a missing picture", (d) => rmSync(join(d, "images", "stairs.webp")), /the picture images\/stairs\.webp is not in the folder/],
      ["a picture inside a sentence", (d) => edit(d, "lesson.md", "![An if-else", "See ![An if-else"), /put the picture alone in its paragraph/],
      ["an interview with no line of its own", (d) => edit(d, "lesson.md", "Questions an interviewer asks about ladders.\n\n", ""), /has no text of its own: write a line before the first \*\*Q:\*\*/],
      ["a Hinglish program changed", (d) => edit(d, "lesson.hg.md", "cout << a + b", "cout << b + a"), /lesson\.hg\.md line \d+: the programs, their input or their output differ/],
      ["a Hinglish slide value changed", (d) => edit(d, "lesson.hg.md", "| 4 | 7 chhapo. | a = 3; b = 4 | 7 |", "| 4 | 7 chhapo. | a = 3; b = 5 | 7 |"), /slides table's steps or values differ/],
      ["a Hinglish section missing", (d) => edit(d, "lesson.hg.md", /## \[misconception\][\s\S]*?(?=## \[interview\])/, ""), /lesson\.hg\.md: 5 sections, the English has 6/],
      ["search fields in the Hinglish", (d) => edit(d, "lesson.hg.md", "chapter: ladder-practice", "chapter: ladder-practice\nseo_title: Ek title jo yahan nahi"), /search fields are English only/],
      ["an unclosed code block", (d) => edit(d, "lesson.md", "```output\n7\n```", "```output\n7\n"), /never closed/],
    ];
    for (const [what, change, message] of cases) {
      const dir = lessonFolder(fresh("bad"), { slug: "ladder-practice", stage: "S1", title: "Ladders in practice" });
      change(dir);
      expect(() => docs.convert(dir, { base: null }), what).toThrow(message);
    }
  });

  it("reads a picture's format and width from its bytes", () => {
    expect(docs.pictureInfo(webp(1600, 900))).toEqual({ format: "webp", width: 1600, height: 900 });
    expect(docs.pictureInfo(png(2000))).toEqual({ format: "png", width: 2000, height: 1000 });
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x04, 0x00, 0x00, 0xff, 0xc0, 0x00, 0x11, 0x08, 0x03, 0x84, 0x06, 0x40, 0x03, 0x01, 0x22, 0x00]);
    expect(docs.pictureInfo(jpeg)).toEqual({ format: "jpeg", width: 1600, height: 900 });
    expect(docs.pictureInfo(new TextEncoder().encode("GIF89a........"))).toBeNull();
    expect(docs.pictureKey("images/Number Line.webp")).toBe("number-line");
    expect(docs.asOutcome("Make a table")).toBe("can make a table");
    expect(docs.asOutcome("can make a table")).toBe("can make a table");
  });

  it("reads front matter: scalars, quoted text, inline lists and lists below a key", () => {
    const fm = docs.frontMatter('---\ntitle: "A: title"\nkeys: [a, "b, c"]\nlist:\n  - one\n  - "two"\n---\nbody\n');
    expect(fm.data).toEqual({ title: "A: title", keys: ["a", "b, c"], list: ["one", "two"] });
    expect(fm.body).toBe("body\n");
    expect(fm.bodyLine).toBe(8);
  });

  it("reads Windows line ends (a Word or Docs export) as plain ones", () => {
    const lf = fresh("lf");
    const crlf = fresh("crlf");
    for (const dir of [lf, crlf]) {
      mkdirSync(join(dir, "images"));
      writeFileSync(join(dir, "images", "picture-name.webp"), webp(1600));
    }
    for (const f of ["lesson.md", "quiz.md"]) {
      const text = readFileSync(join(TEMPLATES, f), "utf8");
      writeFileSync(join(lf, f), text);
      writeFileSync(join(crlf, f), text.replace(/\n/g, "\r\n"));
    }
    expect(readFileSync(join(crlf, "lesson.md"), "utf8")).toContain("---\r\nslug: ");
    const fromCrlf = docs.convert(crlf, { base: null });
    expect(fromCrlf.item).toEqual(docs.convert(lf, { base: null }).item);
    expect(JSON.stringify(fromCrlf.item)).not.toContain("\\r");
    expect(fromCrlf.item.sections[2]!.code).toHaveLength(2);
    // Without front matter too: the programs are still seen as programs.
    expect(docs.frontMatter("# Title\r\n\r\nText\r\n").body).toBe("# Title\n\nText\n");
  });

  it("reads **Q:** / **A:** (the colon needed) as questions only in the interview section; elsewhere they are text", () => {
    const dir = lessonFolder(fresh("qa"), { slug: "ladder-practice", stage: "S1", title: "Ladders in practice" });
    // As S4's prefix-2d-and-difference-arrays lesson says it: a bold one-letter name, not a question.
    const prefix = "**Q** is the rectangle we want. **B** is the strip above it, **A** the strip to its left, and **C** the corner both of them count.";
    const strip = "**A** is the strip to the left of the rectangle; we take it away once.";
    const labelled = "**Q:** a question in a concept section stays as text.";
    edit(dir, "lesson.md", "> [!NOTE]", `${prefix}\n\n${strip}\n\n${labelled}\n\n> [!NOTE]`);
    edit(dir, "lesson.hg.md", "> [!NOTE]", `${prefix}\n\n${strip}\n\n${labelled}\n\n> [!NOTE]`);
    const { item, warnings } = docs.convert(dir, { base: null });
    for (const text of [prefix, strip, labelled]) expect(item.sections[1]!.body).toContain(text);
    expect(item.sections[1]!.qa).toBeUndefined();
    expect(item.sections[4]!.qa).toHaveLength(2);
    expect(warnings.filter((w) => w.startsWith("lesson.md "))).toEqual([expect.stringMatching(/^lesson\.md line \d+: a \*\*Q:\*\* paragraph outside the \[interview\] section stays as text/)]);
    // In the interview section, a bold "**A** ..." without its colon is the answer's text, not a second answer.
    edit(dir, "lesson.md", "**A:** The ladder stops", "**A:** **A** ladder stops");
    expect(docs.convert(dir, { base: null }).item.sections[4]!.qa![0]!.a).toMatch(/^\*\*A\*\* ladder stops/);
  });

  it("prints the item, or a fault with exit code 1", () => {
    const dir = lessonFolder(fresh("cli"), { slug: "ladder-practice", stage: "S1", title: "Ladders in practice" });
    let out = "";
    let err = "";
    expect(docs.main([dir, "--no-base"], (s) => (out += s), (s) => (err += s))).toBe(0);
    expect((JSON.parse(out) as Item).slug).toBe("ladder-practice");
    edit(dir, "quiz.md", "- [x] Isosceles", "- [ ] Isosceles");
    expect(docs.main([dir, "--no-base"], () => {}, (s) => (err += s))).toBe(1);
    expect(err).toMatch(/FAIL quiz\.md question 1/);
    expect(docs.main([], () => {}, () => {})).toBe(2);
  });
});

/** Sections put into a writer's lesson before its [misconception] section, in English and in Hinglish. */
function addSections(dir: string, en: string[], hg: string[]) {
  edit(dir, "lesson.md", "## [misconception]", `${en.join("\n")}\n\n## [misconception]`);
  edit(dir, "lesson.hg.md", "## [misconception]", `${hg.join("\n")}\n\n## [misconception]`);
}

function edit(dir: string, file: string, from: string | RegExp, to: string) {
  const path = join(dir, file);
  const text = readFileSync(path, "utf8");
  const next = text.replace(from, to);
  if (next === text) throw new Error(`${file}: "${String(from)}" not found`);
  writeFileSync(path, next);
}

/** The editorial pilot (STAGING-FINISH §6.3): one item per stage and level. */
const PILOT = ["token-number-call", "mobile-number-long", "kth-smallest-by-counting", "snack-box-packing", "first-broken-entry", "equal-weight-cart-pairs", "first-missing-positive-shelf", "ring-road-chai-best-stretch", "every-letter-at-least-k", "museum-solo-guard-duty"];

/** Where a launch problem's folder is: content/launch/<stage>/<chapter>/problems/<slug>. */
function problemDir(slug: string): string {
  for (const stage of readdirSync(LAUNCH)) {
    const sdir = join(LAUNCH, stage);
    if (!existsSync(join(sdir, "manifest.json"))) continue;
    for (const chapter of readdirSync(sdir)) {
      const dir = join(sdir, chapter, "problems", slug);
      if (existsSync(join(dir, "item.json"))) return dir;
    }
  }
  throw new Error(`no launch problem ${slug}`);
}

/** A small launch content: copies of these problem and lesson folders with their stages' manifests. */
function contentCopy(problems: readonly string[], lessons: readonly string[] = []): string {
  const root = fresh("root");
  const copy = (dir: string) => {
    const rel = dir.slice(LAUNCH.length + 1);
    cpSync(dir, join(root, rel), { recursive: true });
    const stage = rel.split(/[\\/]/)[0]!;
    if (!existsSync(join(root, stage, "manifest.json"))) cpSync(join(LAUNCH, stage, "manifest.json"), join(root, stage, "manifest.json"));
    return join(root, rel);
  };
  for (const slug of problems) copy(problemDir(slug));
  for (const chapter of lessons) {
    const stage = readdirSync(LAUNCH).find((s) => existsSync(join(LAUNCH, s, chapter, "lesson", "item.json")))!;
    copy(join(LAUNCH, stage, chapter, "lesson"));
  }
  return root;
}
const inRoot = (root: string, slug: string) => join(root, problemDir(slug).slice(LAUNCH.length + 1));
const SEO = ['seo_title: "Token call at the ration shop in C++ and Java"', 'seo_description: "Print a fixed sentence around a number exactly: no extra space before the comma, no zeros in front, the full stop kept. Solved in C++ and Java."', "seo_keywords: [print exact output, string formatting, beginner c++, java println]"];

/** A delivery folder with each problem's editorials as the repo has them now (and, for one, its search fields). */
function editorialDelivery(slugs: readonly string[], seoFor?: string): string {
  const dir = fresh("delivery");
  for (const slug of slugs) {
    const from = problemDir(slug);
    mkdirSync(join(dir, slug));
    const en = readFileSync(join(from, "editorial.md"), "utf8");
    writeFileSync(join(dir, slug, "editorial.md"), slug === seoFor ? ["---", ...SEO, "---", "", en].join("\n") : en);
    cpSync(join(from, "editorial.hg.md"), join(dir, slug, "editorial.hg.md"));
  }
  return dir;
}
/** The launch copy's editorials as they were before the pilot: here, the first part of each. */
function older(root: string, slugs: readonly string[]) {
  for (const slug of slugs) {
    for (const f of ["editorial.md", "editorial.hg.md"]) {
      const path = join(inRoot(root, slug), f);
      writeFileSync(path, readFileSync(path, "utf8").slice(0, 3000));
    }
  }
}
const failures = (r: Report) => Object.entries(r.gates).flatMap(([g, ps]) => ps.map((p) => `${g}: ${p}`));

describe("intake (content-intake)", () => {
  it("takes the editorial pilot's 10 items through every gate: version + 1, the level's length, the search fields", async () => {
    const root = contentCopy(PILOT);
    older(root, PILOT);
    const delivery = editorialDelivery(PILOT, "token-number-call");
    const dry = await take.intake([delivery], { root, dryRun: true });
    expect(dry.global).toEqual([]);
    expect(dry.reports.map((r) => [r.slug, r.status, failures(r)])).toEqual([...PILOT].sort().map((s) => [s, "PASS", []]));
    expect(dry.ok).toBe(true);
    expect(dry.written).toEqual([]);
    // Every pilot editorial's worked examples (the sample, in both languages) were run through its reference.
    for (const r of dry.reports) expect(r.examples!.checked, r.slug).toBeGreaterThanOrEqual(2);
    // A dry run writes nothing.
    expect(JSON.parse(readFileSync(join(inRoot(root, "token-number-call"), "item.json"), "utf8"))).toEqual(JSON.parse(readFileSync(join(problemDir("token-number-call"), "item.json"), "utf8")));

    const done = await take.intake([delivery], { root });
    expect(done.ok).toBe(true);
    expect(done.written).toHaveLength(10);
    for (const slug of PILOT) {
      const before = JSON.parse(readFileSync(join(problemDir(slug), "item.json"), "utf8")) as { version: number; level: keyof typeof LONG_EDITORIAL_WORDS };
      const after = JSON.parse(readFileSync(join(inRoot(root, slug), "item.json"), "utf8")) as Record<string, unknown>;
      expect(after.version, slug).toBe(before.version + 1);
      expect(after.editorial_length, slug).toEqual({ form: "long", target_words: LONG_EDITORIAL_WORDS[before.level] });
      expect(readFileSync(join(inRoot(root, slug), "editorial.hg.md"), "utf8")).toBe(readFileSync(join(problemDir(slug), "editorial.hg.md"), "utf8"));
      // Nothing else of the item changed.
      const { version: _v, seo: _s, ...rest } = after;
      const { version: _bv, ...was } = before as Record<string, unknown>;
      expect(rest, slug).toEqual(was);
    }
    const tokenItem = JSON.parse(readFileSync(join(inRoot(root, "token-number-call"), "item.json"), "utf8")) as { seo: unknown };
    expect(tokenItem.seo).toEqual({ title: "Token call at the ration shop in C++ and Java", description: expect.stringMatching(/^Print a fixed sentence/), keywords: ["print exact output", "string formatting", "beginner c++", "java println"] });
    // The front matter is not part of the editorial.
    expect(readFileSync(join(inRoot(root, "token-number-call"), "editorial.md"), "utf8")).toBe(readFileSync(join(problemDir("token-number-call"), "editorial.md"), "utf8"));

    // Taken in again, nothing has changed: the same version, nothing written.
    const again = await take.intake([delivery], { root });
    expect(again.reports.map((r) => r.status)).toEqual(Array(10).fill("UNCHANGED"));
    expect(again.written).toEqual([]);
    // With Windows line ends (the search fields' front matter too) it reads the same: still nothing to write.
    const token = join(delivery, "token-number-call");
    for (const f of ["editorial.md", "editorial.hg.md"]) writeFileSync(join(token, f), readFileSync(join(token, f), "utf8").replace(/\n/g, "\r\n"));
    const crlf = await take.intake([token], { root });
    expect(crlf.reports.map((r) => [r.status, failures(r)])).toEqual([["UNCHANGED", []]]);
    expect(readFileSync(join(inRoot(root, "token-number-call"), "editorial.md"), "utf8")).not.toContain("\r");
  }, 120_000);

  it("refuses the whole delivery when one item fails a gate, and names the gate", async () => {
    const two = ["token-number-call", "mobile-number-long"];
    const root = contentCopy(two);
    older(root, two);
    const cases: [string, (dir: string) => void, string, RegExp][] = [
      ["a file a delivery may not hold", (d) => writeFileSync(join(d, "token-number-call", "reference.py"), "print(1)\n"), "G3", /^reference\.py: a DSA editorial delivery holds only editorial\.md and editorial\.hg\.md/],
      ["a wrong sample output", (d) => edit(d, "token-number-call/editorial.md", "Output: Token 7, please come to counter 1.", "Output: Token 7, please come to counter 2."), "G5", /^en example at line \d+: the editorial says the output is "Token 7, please come to counter 2\.", the reference prints "Token 7, please come to counter 1\."/],
      ["a repeated paragraph", (d) => edit(d, "token-number-call/editorial.md", "## Understand The Problem", `${"The same long paragraph says the same thing twice over, word for word, to fill the page up."}\n\n${"The same long paragraph says the same thing twice over, word for word, to fill the page up."}\n\n## Understand The Problem`), "G4", /^en: .*twice/],
      ["a search description too short", (d) => edit(d, "token-number-call/editorial.md", /^/, '---\nseo_title: "Token call in C++ and Java"\nseo_description: "Too short."\nseo_keywords: [a b, c d, e f, g h]\n---\n\n'), "G1", /seo/],
      ["a cut-short editorial", (d) => writeFileSync(join(d, "token-number-call", "editorial.md"), readFileSync(join(problemDir("token-number-call"), "editorial.md"), "utf8").slice(0, 6000)), "G1", /editorial: \d+ words/],
      ["search fields in the Hinglish", (d) => edit(d, "token-number-call/editorial.hg.md", /^/, "---\nseo_title: Ek title\n---\n"), "G3", /search fields are English only/],
    ];
    for (const [what, change, gate, message] of cases) {
      const delivery = editorialDelivery(two);
      change(delivery);
      const result = await take.intake([delivery], { root });
      expect(result.ok, what).toBe(false);
      expect(result.written, what).toEqual([]);
      const token = result.reports.find((r) => r.slug === "token-number-call")!;
      expect(token.status, what).toBe("FAIL");
      expect(token.gates[gate], what).toContainEqual(expect.stringMatching(message));
      expect(result.reports.find((r) => r.slug === "mobile-number-long")!.status, what).toBe("PASS");
    }
    // Nothing was written by any of them.
    expect(JSON.parse(readFileSync(join(inRoot(root, "mobile-number-long"), "item.json"), "utf8"))).toEqual(JSON.parse(readFileSync(join(problemDir("mobile-number-long"), "item.json"), "utf8")));
    // A slug the content does not have.
    const unknown = fresh("unknown");
    mkdirSync(join(unknown, "no-such-problem"));
    writeFileSync(join(unknown, "no-such-problem", "editorial.md"), "## Problem\n");
    const missing = await take.intake([unknown], { root });
    expect(missing.reports[0]!.gates.G3).toEqual([expect.stringMatching(/^no problem no-such-problem under /)]);
  }, 120_000);

  it("replaces a chapter's lesson with a writer's, keeping its place, and says its programs need a run", async () => {
    const root = contentCopy([], ["dohraao-decisions", "else-if-and-switch"]);
    const target = join(root, "S1", "dohraao-decisions", "lesson");
    const before = JSON.parse(readFileSync(join(target, "item.json"), "utf8")) as Item;
    const delivery = fresh("lesson-delivery");
    const lesson = lessonFolder(join(delivery, "dohraao-decisions"), { slug: "dohraao-decisions", stage: "S1", title: "Revision 2: decisions", seo: true });
    // The lesson now shows a decision table and a dry run with its check: the writer kit writes neither as it is.
    const bare = await take.intake([delivery], { root, dryRun: true });
    expect(bare.reports[0]!.gates.G3).toEqual([
      expect.stringMatching(/^lesson\.md: the visual "decision-table" of the section "Spot the pattern: which tool when" shows a table on the page now, which the writer kit cannot write: it would be lost\. Put <!-- keep visual --> in a section headed "Spot the pattern: which tool when"/),
      expect.stringMatching(/^lesson\.md: the visual "courier-dry-run" of the section "Mixed worked examples" shows its check on the page now, .*or write its walk there as a slides table$/),
    ]);
    // The writer keeps the table, and writes the courier walk from the brief's slides table in better words.
    const courier = before.sections[3]!.visual!;
    const courierHg = (before.translations!["hi-Latn"]!.sections as { visual?: { alt: string; data: { frames: { caption: string }[] } } }[])[3]!.visual!;
    const reworded = courier.data.frames.map((f, n) => `Step ${n + 1}: ${f.caption}`);
    const table = (alt: string, captions: string[]) => briefs.slidesTable({ ...courier, alt, data: { ...courier.data, frames: courier.data.frames.map((f, n) => ({ ...f, caption: captions[n]! })) } })!.split("\n\n")[0]!;
    addSections(
      lesson,
      ["## [concept] Spot the pattern: which tool when", "", prose(500, 120), "", "<!-- keep visual -->", "", "## [example] Mixed worked examples", "", prose(600, 120), "", table(courier.alt, reworded)],
      ["## [concept] Pattern pehchano", "", prose(500, 120, true), "", "<!-- keep visual -->", "", "## [example] Mile-jule udaharan", "", prose(600, 120, true), "", table(courierHg.alt, courierHg.data.frames.map((f) => f.caption))],
    );
    const result = await take.intake([delivery], { root });
    const r = result.reports[0]!;
    expect(failures(r)).toEqual([]);
    expect(r).toMatchObject({ kind: "lesson", slug: "dohraao-decisions", status: "PASS", changed: true, version: { from: before.version, to: before.version + 1 } });
    expect(r.notes).toContainEqual(expect.stringMatching(/^needs a run: its programs or slides changed; gate 8 runs them on the runner: node scripts\/content-validate\.mjs /));
    expect(result.written).toEqual([target]);
    const after = JSON.parse(readFileSync(join(target, "item.json"), "utf8")) as Item;
    expect(after.version).toBe(before.version + 1);
    for (const key of ["placement", "tags", "course", "difficulty", "prerequisites", "next"]) expect(after[key], key).toEqual(before[key]);
    expect(after.sections.map((s) => s.body)).toEqual(after.sections.map((s, i) => ({ $file: `s${String(i + 1).padStart(2, "0")}-${s.kind}.md` })));
    // The old section files went, the new ones and the picture came.
    expect(readdirSync(target).sort()).toEqual(["images", "item.json", ...after.sections.flatMap((s, i) => [`s${String(i + 1).padStart(2, "0")}-${s.kind}.hg.md`, `s${String(i + 1).padStart(2, "0")}-${s.kind}.md`])].sort());
    expect(readdirSync(join(target, "images"))).toEqual(["stairs.webp"]);
    // The table as it was, in both languages; the walk with its check, steps and values, in the writer's words.
    const at = (heading: string) => after.sections.findIndex((s) => s.heading === heading);
    const hgAfter = after.translations!["hi-Latn"]!.sections as { visual?: unknown }[];
    expect(after.sections[at("Spot the pattern: which tool when")]!.visual).toEqual(before.sections[2]!.visual);
    expect(hgAfter[at("Spot the pattern: which tool when")]!.visual).toEqual((before.translations!["hi-Latn"]!.sections as { visual?: unknown }[])[2]!.visual);
    const walk = after.sections[at("Mixed worked examples")]!.visual!;
    expect(walk).toEqual({ ...courier, data: { ...courier.data, frames: courier.data.frames.map((f, n) => ({ ...f, caption: reworded[n] })) } });
    expect(hgAfter[at("Mixed worked examples")]!.visual).toEqual(courierHg);
    // The same lesson again: nothing changed, nothing written; with Windows line ends, the same.
    const again = await take.intake([delivery], { root });
    expect(again.reports.map((x) => [x.status, x.version, failures(x)])).toEqual([["UNCHANGED", { from: before.version + 1, to: before.version + 1 }, []]]);
    expect(again.written).toEqual([]);
    for (const f of ["lesson.md", "quiz.md", "lesson.hg.md", "quiz.hg.md"]) writeFileSync(join(lesson, f), readFileSync(join(lesson, f), "utf8").replace(/\n/g, "\r\n"));
    const crlf = await take.intake([delivery], { root });
    expect(crlf.reports.map((x) => [x.status, failures(x)])).toEqual([["UNCHANGED", []]]);
    // A picture redrawn under the same name is a change: version + 1, the new bytes in.
    const redrawn = webp(2000);
    writeFileSync(join(lesson, "images", "stairs.webp"), redrawn);
    const picture = await take.intake([delivery], { root });
    expect(picture.reports.map((x) => [x.status, x.version, failures(x)])).toEqual([["PASS", { from: before.version + 1, to: before.version + 2 }, []]]);
    expect(new Uint8Array(readFileSync(join(target, "images", "stairs.webp")))).toEqual(redrawn);
    // Another walk (a value changed): the old one's check cannot follow it, which the report says.
    for (const f of ["lesson.md", "lesson.hg.md"]) edit(lesson, f, /weight = 1100/g, "weight = 1200");
    const changed = await take.intake([delivery], { root, dryRun: true });
    expect(changed.reports.map((x) => [x.status, failures(x)])).toEqual([["PASS", []]]);
    expect(changed.reports[0]!.warnings).toContainEqual(expect.stringMatching(/the visual "courier-dry-run" of the section "Mixed worked examples" shows its check, which a slides table cannot; the section now has another walk/));
  }, 120_000);

  it("keeps a lesson's hands-on tasks, and their files, as they are", async () => {
    const root = contentCopy([], ["intervals"]);
    const target = join(root, "S5", "intervals", "lesson");
    const before = JSON.parse(readFileSync(join(target, "item.json"), "utf8")) as Item;
    expect(before.hands_on).toBeDefined();
    const delivery = fresh("hands-on");
    lessonFolder(join(delivery, "intervals"), { slug: "intervals", stage: "S5", title: before.title as string });
    const result = await take.intake([delivery], { root });
    expect(result.reports.map((r) => [r.status, failures(r)])).toEqual([["PASS", []]]);
    const after = JSON.parse(readFileSync(join(target, "item.json"), "utf8")) as Item;
    expect(after.hands_on).toEqual(before.hands_on);
    expect((after.translations!["hi-Latn"] as Record<string, unknown>).hands_on).toEqual((before.translations!["hi-Latn"] as Record<string, unknown>).hands_on);
  }, 120_000);

  it("refuses a lesson whose title another lesson has (G6) and one delivered for the wrong stage (G3)", async () => {
    const root = contentCopy([], ["dohraao-decisions", "else-if-and-switch"]);
    const other = JSON.parse(readFileSync(join(root, "S1", "else-if-and-switch", "lesson", "item.json"), "utf8")) as Item;
    const delivery = fresh("lesson-clash");
    lessonFolder(join(delivery, "dohraao-decisions"), { slug: "dohraao-decisions", stage: "S1", title: other.title as string });
    const clash = await take.intake([delivery], { root, dryRun: true });
    expect(clash.reports[0]!.gates.G6).toContainEqual(expect.stringMatching(/^lesson title \(en\) ".*" is used 2 times/));
    const wrong = fresh("lesson-stage");
    lessonFolder(join(wrong, "dohraao-decisions"), { slug: "dohraao-decisions", stage: "S2", title: "Revision 2: decisions" });
    const staged = await take.intake([wrong], { root, dryRun: true });
    expect(staged.reports[0]!.gates.G3).toContainEqual("lesson.md: stage S2 in the front matter, but the chapter dohraao-decisions is in S1");
  }, 120_000);

  it("reads worked examples in the checked forms, and skips the ones that only show their data", () => {
    const md = [
      "```text\nInput:  7\nOutput: Token 7\n```",
      "```\nInput:\n2\n5 6\n\nOutput:\n11\n```",
      "```text\nInput:  Jaipur\n        302001\nOutput: City: Jaipur\n        PIN: 302001\n```",
      "```text\nInput:  10\nOutput: 5\n\nInput:  100\nOutput: 19\n```",
      "```text\nInput        Output\n7 3          1\n4 1 4        4\n```",
      "```text\nInput:  \"chai  and  samosa\"\nOutput: samosa 6\n```",
      "```text\nInput:  7\nOutput: 7 x 1 = 7\n        ...\n```",
      "```text\nInput      Output\n1          6\n-2 4 -5 -1 -3 2 -2\n```",
      "```cpp\nInput: 5\nOutput: 6\n```",
      "```text\nweights 0 0 5,  k = 1 2 3\n```",
    ].join("\n\n");
    const { examples, skipped } = take.workedExamples(md);
    expect(examples.map((e) => [e.input, e.output])).toEqual([
      ["7", "Token 7"],
      ["2\n5 6", "11"],
      ["Jaipur\n302001", "City: Jaipur\nPIN: 302001"],
      ["10", "5"],
      ["100", "19"],
      ["7 3\n4 1 4", "1\n4"],
    ]);
    expect(skipped).toBe(3);
  });

  it("answers a usage error with exit code 2", async () => {
    let err = "";
    expect(await take.main([], () => {}, (s) => (err += s))).toBe(2);
    expect(await take.main([join(scratch, "not-there")], () => {}, (s) => (err += s))).toBe(2);
    expect(err).toMatch(/not a folder/);
    expect(await take.main(["--nope"], () => {}, () => {})).toBe(2);
  });
});
