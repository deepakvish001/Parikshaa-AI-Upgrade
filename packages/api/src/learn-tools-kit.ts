import { z } from "zod";
import { RESERVED_TOPICS, TEXT_LANGUAGES, TOOLS_LIMITS, topicTextProblems, type OrgId, type TextLanguage } from "@parikshaa/core";
import { practiceStaff, type SetDraft, type SetRow, type TopicDraft } from "@parikshaa/store";
import type { LearnAptitude } from "./learn-aptitude.js";
import type { Actor } from "./staff-auth.js";

/**
 * The content kit's file for aptitude topics, their cheat sheets, sets and mocks, and module and topic quizzes (TP7;
 * docs/content/practice-tools/practice-tools.schema.json, docs/content/CONTENT-FORMAT.md): what a writer hands over in one
 * piece. Its questions are the site's own, by address: they come in first, as a content bundle's mcq items.
 *
 * `kitProblems` reads the file alone (scripts/practice-tools-validate.mjs, offline); `importKit` also checks it against
 * the site, then writes. What is new comes in hidden; what is there already is changed where it stands, shown or not.
 */

const L = TOOLS_LIMITS;
const line = (max: number) => z.string().trim().min(1).max(max);
const slug = z.string().regex(/^[a-z0-9][a-z0-9-]{0,60}$/, "lower case letters, digits and dashes");
const problemSlug = z.string().regex(/^[a-z0-9][a-z0-9-]{0,120}$/, "a question's address");

export const cheatSection = z.discriminatedUnion("type", [
  z.strictObject({ type: z.literal("table"), title: line(L.title), columns: z.array(line(80)).min(1).max(L.columns).readonly(), rows: z.array(z.array(z.string().max(L.cell)).max(L.columns).readonly()).max(L.rows).readonly() }),
  z.strictObject({ type: z.literal("list"), title: line(L.title), items: z.array(line(L.cell)).max(L.rows).readonly() }),
  z.strictObject({ type: z.literal("faq"), title: line(L.title), items: z.array(z.strictObject({ q: line(300), a: line(2_000) })).max(L.rows).readonly() }),
  z.strictObject({ type: z.literal("text"), title: line(L.title), text: z.string().max(10_000) }),
]);

export const topicText = z.strictObject({
  title: line(L.title),
  summary: z.string().trim().max(L.summary).default(""),
  theory: z.string().max(L.theory).default("").describe("Markdown, with maths between $…$, or $$…$$ on lines of its own."),
  cheat: z
    .array(cheatSection)
    .max(L.cheatSections)
    .readonly()
    .default([])
    .refine((c) => Buffer.byteLength(JSON.stringify(c)) <= L.cheatBytes, "the cheat sheet is too long"),
});

const kitQuestion = z.union([problemSlug, z.strictObject({ slug: problemSlug, marks: z.number().int().min(1).max(L.marks).default(1), negative: z.number().min(0).max(L.marks).default(0) })]);
const kitPaper = {
  title: line(L.title).optional(),
  summary: z.string().trim().max(L.summary).default(""),
  hinglish: z.strictObject({ title: line(L.title).optional(), summary: z.string().trim().max(L.summary).optional() }).optional(),
  passPercent: z.number().int().min(1).max(100).nullable().default(null),
  shuffle: z.boolean().default(false),
  instructions: z.array(line(L.instruction)).min(1).max(L.instructions).nullable().default(null),
  questions: z.array(kitQuestion).min(1).max(L.questions),
};
const minutes = z.number().int().min(1).max(L.minutes);

export const practiceToolsKit = z.strictObject({
  schema: z.literal("parikshaa.content/practice-tools@1"),
  topics: z
    .array(
      z.strictObject({
        slug,
        section: z.string().regex(/^[a-z0-9][a-z0-9-]{0,40}$/),
        textLanguage: z.enum(TEXT_LANGUAGES).default("en"),
        videoUrl: z.union([z.literal(""), z.url({ protocol: /^https$/ }).max(500)]).optional().describe("Left out: the video the topic has stays; \"\" takes it away."),
        text: topicText.describe("In the topic's own language."),
        otherText: topicText.optional().describe("In the other language. Left out: what the topic has in it stays."),
        sets: z.array(z.strictObject({ number: z.number().int().min(1).max(L.sets), minutes, ...kitPaper })).max(L.sets).default([]),
        mocks: z.array(z.strictObject({ number: z.number().int().min(1).max(L.mocks), minutes, ...kitPaper })).max(L.mocks).default([]),
      }),
    )
    .max(50)
    .default([]),
  quizzes: z.array(z.strictObject({ kind: z.enum(["module_quiz", "topic_quiz"]), afterLesson: problemSlug, minutes: minutes.nullable().default(null), ...kitPaper, title: line(L.title) })).max(200).default([]),
});
export type PracticeToolsKit = z.infer<typeof practiceToolsKit>;

const twice = (values: readonly string[]) => [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
const slugOf = (q: z.infer<typeof kitQuestion>) => (typeof q === "string" ? q : q.slug);

/** What is wrong with a kit file by itself: its shape, its maths, a thing named twice. `kit` null when its shape is wrong. */
export function readKit(value: unknown): { readonly kit: PracticeToolsKit | null; readonly problems: readonly string[] } {
  const read = practiceToolsKit.safeParse(value);
  if (!read.success) return { kit: null, problems: read.error.issues.slice(0, 50).map((i) => `${i.path.map(String).join(".") || "file"}: ${i.message}`) };
  const kit = read.data;
  const problems: string[] = [
    ...twice(kit.topics.map((t) => t.slug)).map((s) => `topics: ${s} is there twice`),
    ...twice(kit.quizzes.map((q) => `${q.kind} after ${q.afterLesson}`)).map((s) => `quizzes: ${s} is there twice`),
  ];
  const paper = (where: string, questions: readonly z.infer<typeof kitQuestion>[]) => {
    problems.push(...twice(questions.map(slugOf)).map((s) => `${where}: ${s} is asked twice`));
    for (const q of questions) if (typeof q !== "string" && q.negative > q.marks) problems.push(`${where}: ${q.slug} takes away more than its marks`);
  };
  for (const t of kit.topics) {
    if (RESERVED_TOPICS.includes(t.slug)) problems.push(`${t.slug}: a page of its own under Aptitude has this address; choose another`);
    problems.push(...topicTextProblems(t.text, `${t.slug}: `), ...(t.otherText === undefined ? [] : topicTextProblems(t.otherText, `${t.slug}, other language: `)));
    for (const [kind, sets] of [["set", t.sets], ["mock", t.mocks]] as const) {
      problems.push(...twice(sets.map((s) => String(s.number))).map((n) => `${t.slug}: ${kind} ${n} is there twice`));
      for (const s of sets) paper(`${t.slug}, ${kind} ${s.number}`, s.questions);
    }
  }
  for (const q of kit.quizzes) paper(`quiz after ${q.afterLesson}`, q.questions);
  return { kit, problems };
}

/** The file's JSON Schema, for writers and their editors (docs/content/practice-tools/practice-tools.schema.json holds this, checked by learn-tools.test.ts). */
export const kitSchema = (): string => `${JSON.stringify({ $id: "practice-tools.schema.json", title: "Parikshaa content: aptitude topics, sets, mocks and lesson quizzes", ...z.toJSONSchema(practiceToolsKit, { io: "input" }) }, null, 2)}\n`;

export const kitProblems = (value: unknown): readonly string[] => readKit(value).problems;

export interface KitReport {
  readonly problems: readonly string[];
  /** What it makes and what it changes, by name. */
  readonly makes: readonly string[];
  readonly changes: readonly string[];
  readonly written: boolean;
}

/**
 * Check a kit against the site and, unless `dryRun`, write it: all of it or, when a step is refused, none. Sent twice, it
 * changes the same rows again. A language the file does not have stays as it is on the site.
 */
export async function importKit(lane: LearnAptitude, actor: Actor, value: unknown, dryRun: boolean): Promise<KitReport> {
  const { kit, problems: own } = readKit(value);
  if (kit === null) return { problems: own, makes: [], changes: [], written: false };
  const orgId: OrgId = actor.orgId;
  const scope = practiceStaff(orgId);
  const slugs = [...new Set([...kit.topics.flatMap((t) => [...t.sets, ...t.mocks]), ...kit.quizzes].flatMap((s) => s.questions.map(slugOf)))];
  const [settings, topics, sets, questions, lessons] = await Promise.all([
    lane.settings(orgId), lane.store.topics(scope), lane.store.sets(scope), lane.store.questions(orgId, { slugs }), lane.store.lessonTitles(orgId, kit.quizzes.map((q) => q.afterLesson)),
  ]);
  const bySlug = new Map(questions.map((q) => [q.slug, q]));
  const problems = [...own];
  for (const s of slugs) {
    const q = bySlug.get(s);
    if (q === undefined) problems.push(`question ${s} is not on the site: upload it first (Bulk upload)`);
    else if (q.kind !== "mcq" && q.kind !== "numeric") problems.push(`question ${s} is a code problem; a set asks choice and number questions`);
  }
  for (const t of kit.topics) if (!settings.aptitude.sections.some((s) => s.id === t.section)) problems.push(`${t.slug}: the site has no section "${t.section}"`);
  for (const q of kit.quizzes) if (!lessons.has(q.afterLesson)) problems.push(`quiz after ${q.afterLesson}: there is no such lesson`);

  const makes: string[] = [];
  const changes: string[] = [];
  const refusal = lane.mayShow(actor);
  const note = (name: string, there: { readonly published: boolean } | undefined) => {
    (there === undefined ? makes : changes).push(name);
    // Said now, with the rest of what is wrong, and not half-way through writing.
    if (there?.published === true && refusal !== null) problems.push(`${name} is shown to learners. ${refusal.message}`);
  };
  const topicOf = (s: string) => topics.find((t) => t.slug === s);
  const setOf = (topicId: string | undefined, kind: string, number: number) => sets.find((s) => topicId !== undefined && s.topicId === topicId && s.kind === kind && s.number === number);
  for (const t of kit.topics) {
    const there = topicOf(t.slug);
    note(`topic ${t.slug}`, there);
    for (const [kind, list] of [["set", t.sets], ["mock", t.mocks]] as const) for (const s of list) note(`${t.slug} ${kind} ${s.number}`, setOf(there?.id, kind, s.number));
  }
  const quizOf = (q: PracticeToolsKit["quizzes"][number]) => sets.find((s) => s.kind === q.kind && s.afterLesson === q.afterLesson);
  for (const q of kit.quizzes) note(`${q.kind === "module_quiz" ? "module" : "topic"} quiz after ${q.afterLesson}`, quizOf(q));
  if (dryRun || problems.length > 0) return { problems, makes, changes, written: false };

  const paperOf = (s: { questions: readonly z.infer<typeof kitQuestion>[] }) => s.questions.map((q) => ({ problemId: bySlug.get(slugOf(q))!.id, marks: typeof q === "string" ? 1 : q.marks, negative: typeof q === "string" ? 0 : q.negative }));
  type Paper = Omit<PracticeToolsKit["topics"][number]["sets"][number], "number" | "minutes"> & { readonly minutes: number | null };
  const other = (lang: TextLanguage): TextLanguage => (lang === "en" ? "hi-Latn" : "en");
  /** A set's words in the other language: the file's over what is there, whichever of the two the set was first written in. */
  const translated = (lang: TextLanguage, s: Paper, there: SetRow | undefined): SetDraft["translations"] => {
    const kept = there === undefined ? undefined : there.textLanguage === lang ? there.translations[other(lang)] : { title: there.title, summary: there.summary };
    const words = { ...kept, ...s.hinglish };
    return Object.keys(words).length === 0 ? {} : { [other(lang)]: words };
  };
  await lane.atOnce(orgId, async (all) => {
    const save = (place: Pick<SetDraft, "kind" | "topicId" | "number" | "afterLesson" | "textLanguage">, s: Paper, there: SetRow | undefined, title: string) =>
      all.saveSet(
        actor, there?.id ?? null,
        { ...place, title: s.title ?? title, summary: s.summary, translations: translated(place.textLanguage, s, there), minutes: s.minutes, passPercent: s.passPercent, shuffle: s.shuffle, instructions: s.instructions, published: there?.published ?? false, items: paperOf(s) },
        there?.version ?? 0,
      );
    for (const t of kit.topics) {
      const there = topicOf(t.slug);
      const kept: TopicDraft["words"] = there === undefined ? {} : (await all.staffTopic(orgId, there.id)).words;
      // The file's words over what is there; a language with neither stays out.
      const said = (lang: TextLanguage) => (lang === t.textLanguage ? t.text : (t.otherText ?? kept[lang]));
      const [en, hinglish] = [said("en"), said("hi-Latn")];
      const words: TopicDraft["words"] = { ...(en === undefined ? {} : { en }), ...(hinglish === undefined ? {} : { "hi-Latn": hinglish }) };
      const topic = await all.saveTopic(actor, there?.id ?? null, { slug: t.slug, section: t.section, textLanguage: t.textLanguage, videoUrl: t.videoUrl ?? there?.videoUrl ?? "", published: there?.published ?? false, words }, there?.version ?? 0);
      for (const [kind, list] of [["set", t.sets], ["mock", t.mocks]] as const) {
        for (const s of list) await save({ kind, topicId: topic.id, number: s.number, afterLesson: null, textLanguage: t.textLanguage }, s, setOf(there?.id, kind, s.number), kind === "set" ? `Set ${s.number}` : `Mock test ${s.number}`);
      }
    }
    for (const q of kit.quizzes) await save({ kind: q.kind, topicId: null, number: null, afterLesson: q.afterLesson, textLanguage: "en" }, q, quizOf(q), q.title);
  });
  return { problems: [], makes, changes, written: true };
}
