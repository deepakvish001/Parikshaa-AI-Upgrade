import { familyOf } from "@parikshaa/core/browser";
import type { ProblemSummary } from "../practice/client.ts";
import { tagWords } from "./tag-words.ts";

/**
 * The site's choice and number questions, by section and topic: aptitude and core CS (question-area.tsx) and the page they
 * are answered on (LearnAptitude.tsx) read them here. A question's first tag is its section, its second its topic (the
 * content kit and the starter packs tag them so). A lesson's quiz questions stay in their lesson.
 */

/** The content kit's sections (docs/content/schema/mcq.schema.json), named; anything else shows its own tag. */
const SECTION_NAMES: Readonly<Record<string, string>> = {
  "aptitude-quant": "Quantitative aptitude",
  "aptitude-logical": "Logical reasoning",
  "aptitude-verbal": "Verbal ability",
  "cs-cn": "Computer networks",
  "cs-os": "Operating systems",
  "cs-dbms": "DBMS",
  "cs-oop": "Object-oriented programming",
  "cs-lld": "Low-level design",
  "sd-hld": "High-level design",
  "sql-concept": "SQL",
  "dsa-concept": "Data structures and complexity",
  "lang-c": "Read the code: C",
  "lang-cpp": "Read the code: C++",
  "lang-java": "Read the code: Java",
  "lang-python": "Read the code: Python",
  "lang-javascript": "Read the code: JavaScript",
};
/** Aptitude's own sections first, then reading code, then core CS, in this order; the rest as the site has them. */
const FIRST = ["aptitude-quant", "aptitude-logical", "aptitude-verbal", "lang-c", "lang-cpp", "lang-java", "lang-python", "lang-javascript", "cs-os", "cs-dbms", "sql-concept", "cs-cn", "cs-oop", "dsa-concept"];
const LEVEL = { easy: 0, medium: 1, hard: 2 } as const;
export interface AptTopic {
  /** Its address under its page: section and topic, as a slug. */
  readonly slug: string;
  /** Its own tag, as a slug: `percentages`. */
  readonly key: string;
  readonly name: string;
  readonly problems: readonly ProblemSummary[];
}

export interface AptSection {
  /** Its tag (`aptitude-quant`), or "" for questions without tags. */
  readonly id: string;
  readonly topics: readonly AptTopic[];
}

/**
 * The first tag of a lesson's quiz question: its course (content-publish.ts; docs/content/schema/lesson.schema.json).
 * It asks about its lesson, and is asked there. The lang-* courses are left out: a "Read the code" question has the
 * same first tag.
 */
const LESSON_COURSES: ReadonlySet<string> = new Set(["dsa", "sql", "cn", "os", "dbms", "lld", "ood", "hld"]);

/** A choice or number question to practise here: never a lesson's quiz question, nor one of FDE, LLD or HLD Problems, which have pages of their own. */
export const isChoiceProblem = (p: ProblemSummary): boolean => (p.kind === "mcq" || p.kind === "numeric") && familyOf(p.slug) === "dsa" && !LESSON_COURSES.has(p.tags[0] ?? "");

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
    .replace(/-+$/, "");

/** The site's choice and number problems by section (the first tag) and topic (the second, else the first), in the site's order; a topic's own from easy to hard. */
export function aptitudeOf(all: readonly ProblemSummary[]): readonly AptSection[] {
  const sections = new Map<string, Map<string, { key: string; name: string; problems: ProblemSummary[] }>>();
  for (const p of all.filter(isChoiceProblem)) {
    const section = p.tags[0] ?? "";
    const topic = p.tags[1] ?? p.tags[0] ?? "";
    const topics = sections.get(section) ?? new Map<string, { key: string; name: string; problems: ProblemSummary[] }>();
    sections.set(section, topics);
    const slug = slugify(`${section} ${topic}`) || "questions";
    const entry = topics.get(slug) ?? { key: slugify(topic) || "questions", name: topic === "" ? "" : tagWords(topic), problems: [] };
    topics.set(slug, entry);
    entry.problems.push(p);
  }
  const rank = (id: string) => (FIRST.includes(id) ? FIRST.indexOf(id) : FIRST.length + (id === "" ? 1 : 0));
  return [...sections.entries()]
    .map(([id, topics]) => ({ id, topics: [...topics.entries()].map(([slug, t]) => ({ slug, key: t.key, name: t.name, problems: t.problems.sort((a, b) => LEVEL[a.difficulty] - LEVEL[b.difficulty]) })) }))
    .sort((a, b) => rank(a.id) - rank(b.id));
}

export const rightOf = (problems: readonly ProblemSummary[]) => problems.filter((p) => p.status === "solved").length;
export const missesOf = (problems: readonly ProblemSummary[]) => problems.filter((p) => isChoiceProblem(p) && p.status === "attempted");

/** A section's name; "" is the questions without tags. */
export const sectionName = (id: string): string => (id === "" ? "Other questions" : (Object.hasOwn(SECTION_NAMES, id) ? SECTION_NAMES[id]! : tagWords(id)));
