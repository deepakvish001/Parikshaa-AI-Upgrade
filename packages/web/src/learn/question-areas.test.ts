import { describe, expect, it } from "vitest";
import type { TopicCard } from "@parikshaa/core/browser";
import type { ProblemSummary } from "../practice/client.ts";
import type { FolderRow } from "./folders.ts";
import { APTITUDE_AREAS, areaFolders, areaOfSection, besides, CS_AREAS } from "./question-areas.ts";
import { aptitudeOf, sectionName } from "./questions.ts";

/** Aptitude's sections and core CS's subjects as folders: nothing published is ever out of sight. */

const q = (slug: string, ...tags: string[]): ProblemSummary => ({ slug, title: slug, difficulty: "easy", tags, patterns: [], companies: [], kind: "mcq", acceptance: null, solvedBy: 0, status: null });
const row = (p: ProblemSummary): FolderRow => ({ kind: "question", slug: p.slug, title: p.title, to: p.slug, difficulty: p.difficulty, status: null, counts: true });
const card = (slug: string, title: string): TopicCard => ({ slug, section: "quantitative", title, summary: "", textLanguage: "en", theory: true, cheat: false, sets: [], done: false });
const quant = APTITUDE_AREAS[0]!;

it("leaves out the choice questions of FDE, LLD and HLD Problems, which their own pages list", () => {
  expect(aptitudeOf([q("ages", "aptitude-quant", "ages"), q("fde-a-case", "scoping"), q("lld-which-arrow", "cs-oop", "class-diagrams"), q("hld-photo-storage", "sd-hld", "storage"), { ...q("hld-peak-reads", "sd-hld", "traffic"), kind: "numeric" as const }]).flatMap((s) => s.topics.flatMap((x) => x.problems.map((p) => p.slug)))).toEqual(["ages"]);
});

describe("an area's folders", () => {
  const sections = aptitudeOf([q("a", "aptitude-quant", "ages"), q("b", "aptitude-quant", "percentages"), q("c", "aptitude-quant", "clocks-and-calendars")]);

  it("are the mock's, in its order, and a topic none of them names is in the last", () => {
    const { groups } = areaFolders(quant, sections[0], [], row);
    expect(groups.map((g) => [g.name, g.subs.map((s) => s.name)])).toEqual([
      ["Percent and money", ["Percentages"]],
      ["Ratios and averages", ["Ages"]],
      ["More topics", ["Clocks and calendars"]],
    ]);
  });

  it("have what staff wrote: its title over the tag's words, and a topic with no question yet", () => {
    const { groups, papers } = areaFolders(quant, sections[0], [card("percentages", "Percentages and change"), card("probability", "Chance")], row);
    expect(groups.find((g) => g.name === "Percent and money")?.subs.map((s) => [s.name, s.rows.length])).toEqual([["Percentages and change", 1]]);
    expect(groups.find((g) => g.name === "Counting and chance")?.subs.map((s) => [s.name, s.rows.length])).toEqual([["Chance", 0]]);
    expect([...papers.keys()]).toEqual(["percentages", "probability"]);
  });

  it("are one to a topic where the area has no folders of its own", () => {
    const oop = areaOfSection("cs-oop", sectionName);
    const { groups } = areaFolders(oop, aptitudeOf([q("v", "cs-oop", "polymorphism"), q("e", "cs-oop", "encapsulation")])[0], [], row);
    expect(groups.map((g) => [g.key, g.name, g.subs.length, g.subs[0]?.name])).toEqual([["polymorphism", "Polymorphism", 1, null], ["encapsulation", "Encapsulation", 1, null]]);
  });
});

describe("what a page has beside its cards", () => {
  const sections = aptitudeOf([q("a", "aptitude-quant", "ages"), q("d", "cs-dbms", "keys"), q("v", "cs-oop", "polymorphism"), q("l", "lang-cpp", "pointers"), q("x", "general-knowledge", "rivers")]);

  it("core CS shows three subjects and names its others; aptitude's are not among them", () => {
    expect(CS_AREAS.map((a) => a.name)).toEqual(["DBMS", "Computer Networks", "Operating Systems"]);
    expect(besides(sections, "core-cs", true, sectionName).map((a) => a.id)).toEqual(["oop"]);
  });

  it("aptitude names reading code and a section Learn does not know, and core CS's subjects only while that page is off", () => {
    expect(besides(sections, "aptitude", true, sectionName).map((a) => a.id)).toEqual(["read-cpp", "general-knowledge"]);
    expect(besides(sections, "aptitude", false, sectionName).map((a) => a.id)).toEqual(expect.arrayContaining(["read-cpp", "dbms", "oop", "general-knowledge"]));
  });
});
