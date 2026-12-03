import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { readFolder } from "./content-import.js";
import { renderedMarkdown } from "./content-markdown.js";
import { lessonBody, projectIn } from "./content-publish.js";
import type { LessonItem } from "./content/types.js";

/**
 * A real lesson's callouts as publishing writes them (plan 1A, STAGING-FINISH §3) and Learn's renderer reads them
 * (plan 1D). The fixture is the end of content/launch S4 `upsolving-and-practice-log` as `lessonBody` writes it: a
 * misconception section (`> [!WARNING]`: paragraphs, a GFM table quoted line by line with an empty corner, a list), the
 * interview section (`> [!INTERVIEW]`: its **Q:** and **A:** paragraphs inside) and the summary (`> [!SUMMARY]`: a list
 * and a paragraph). packages/web/src/components/Markdown.test.tsx draws the same file with `@parikshaa/brand/markdown`.
 */

const LAUNCH = fileURLToPath(new URL("../../../content/launch", import.meta.url));
const FIXTURE = fileURLToPath(new URL("./testing/fixtures/lesson-callouts.en.md", import.meta.url));

describe("a real lesson's callouts, published and read", () => {
  const lesson = readFolder(join(LAUNCH, "S4")).bundle.items.find((b) => b.file === "upsolving-and-practice-log/lesson/item.json")!;
  const fixture = readFileSync(FIXTURE, "utf8");

  it("is what publishing writes for the lesson today, byte for byte (rewrite the fixture from lessonBody if the lesson changes)", () => {
    expect(lesson).toBeDefined();
    const body = lessonBody(lesson.item as LessonItem);
    expect(body.endsWith(fixture), "testing/fixtures/lesson-callouts.en.md: copy the lesson's body from its misconception heading on").toBe(true);
    // The English projection says the same: the fixture is what a learner is served without ?textLang.
    const en = projectIn("lesson", lesson.item, {}, "en");
    expect(en?.kind === "lesson" ? en.lesson.body : null).toBe(body);
    expect(fixture.match(/^> \[!(\w+)\]$/gm)).toEqual(["> [!WARNING]", "> [!INTERVIEW]", "> [!SUMMARY]"]);
    expect(fixture.match(/^> \|.*\|$/gm)).toHaveLength(6);
  });

  it("reads as the renderer draws it: every callout known, no line left as stray text", () => {
    const read = renderedMarkdown(fixture);
    expect(read.unknownCallouts).toEqual([]);
    expect(read.stray).toEqual([]);
  });

  it("holds the same callouts in Hinglish, the table and the questions inside them", () => {
    const hi = projectIn("lesson", lesson.item, {}, "hi-Latn");
    if (hi?.kind !== "lesson") throw new Error("no Hinglish lesson");
    const body = hi.lesson.body;
    expect(body.match(/^> \[!(\w+)\]$/gm)).toEqual(["> [!WARNING]", "> [!INTERVIEW]", "> [!SUMMARY]"]);
    expect(body.match(/^> \|.*\|$/gm)).toHaveLength(6);
    expect(body.match(/^> \*\*Q:\*\*/gm)).toHaveLength(3);
    expect(renderedMarkdown(body)).toMatchObject({ unknownCallouts: [], stray: [] });
  });
});
