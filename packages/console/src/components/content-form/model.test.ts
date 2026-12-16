import { describe, expect, it } from "vitest";
import { formKindOf } from "./kind.ts";
import { baseOf, changeList, dropEverywhere, normalPath, pathKey, readText, textProblem, writePlain, writeText, type Item } from "./model.ts";

/** The form view's edits (TP1 L7): one path changed, the rest of the item as it was, the two languages matched. */

const problem = (): Item => ({
  schema: "parikshaa.content/dsa-problem@1",
  slug: "two-sum",
  version: 3,
  text_language: "en",
  title: "Two sum",
  level: "L1",
  // Fields the form never shows: kept as they are.
  test_plan: [{ group: "samples", hidden: false, tests: [{ input: "1 2\n", output: "3\n" }] }],
  x_unknown: { deep: [1, 2, { three: true }] },
  hints: ["Look at each pair first.", "A map of seen values helps.", "Store the index with the value."],
  translations: {
    "hi-Latn": {
      title: "Do ka jod",
      hints: ["Pehle har pair dekho.", "Dekhe hue values ka map madad karta.", "Value ke saath index rakho."],
      statement: "Kahani",
    },
  },
});

describe("content form model", () => {
  it("knows which items have a form", () => {
    expect(formKindOf(problem())).toBe("problem");
    expect(formKindOf({ schema: "parikshaa.content/sql-problem@1" })).toBe("problem");
    expect(formKindOf({ schema: "parikshaa.content/lesson@1" })).toBe("lesson");
    expect(formKindOf({ schema: "parikshaa.content/mcq@1" })).toBe("mcq");
    expect(formKindOf({ schema: "parikshaa.content/project@1" })).toBeNull();
    expect(formKindOf([])).toBeNull();
    expect(formKindOf("x")).toBeNull();
  });

  it("round-trips: an edit changes one path and keeps every other field, unknown ones included", () => {
    const item = problem();
    const next = writeText(item, "en", ["hints", 1], "Keep a map of the values seen so far.");
    expect(readText(next, "en", ["hints", 1])).toBe("Keep a map of the values seen so far.");
    const { hints: _a, ...rest } = next;
    const { hints: _b, ...was } = item;
    expect(rest).toEqual(was);
    expect(JSON.parse(JSON.stringify(next))).toEqual(next);
    // The item it was given is not changed.
    expect((item["hints"] as string[])[1]).toBe("A map of seen values helps.");
  });

  it("edits Hinglish only: the item's own fields stay as they were", () => {
    const item = problem();
    const next = writeText(item, "hi-Latn", ["title"], "Do sankhyaon ka jod");
    expect(next["title"]).toBe("Two sum");
    expect(readText(next, "hi-Latn", ["title"])).toBe("Do sankhyaon ka jod");
    expect((next["translations"] as Record<string, Record<string, unknown>>)["hi-Latn"]!["statement"]).toBe("Kahani");
    expect(next["hints"]).toEqual(item["hints"]);
  });

  it("writes into a translation that is not there yet, and takes it away when emptied", () => {
    const { translations: _, ...bare } = problem();
    const added = writeText(bare, "hi-Latn", ["facts", 1], "Doosra fact jo kaafi lamba hai.");
    expect(added["translations"]).toEqual({ "hi-Latn": { facts: ["", "Doosra fact jo kaafi lamba hai."] } });
    const emptied = writeText(added, "hi-Latn", ["facts", 1], "");
    expect(emptied).not.toHaveProperty("translations");
  });

  it("an item written in Hinglish has English as its translation", () => {
    const item: Item = { schema: "parikshaa.content/lesson@1", text_language: "hi-Latn", title: "Array kya hai" };
    expect(baseOf(item)).toBe("hi-Latn");
    const next = writeText(item, "en", ["title"], "What an array is");
    expect(next["title"]).toBe("Array kya hai");
    expect(next["translations"]).toEqual({ en: { title: "What an array is" } });
  });

  it("removes an optional field left empty in the item's language, keeps a required one", () => {
    const withVideo = writeText(problem(), "en", ["video_url"], "https://www.youtube-nocookie.com/embed/x", true);
    expect(withVideo["video_url"]).toBe("https://www.youtube-nocookie.com/embed/x");
    expect(writeText(withVideo, "en", ["video_url"], "", true)).not.toHaveProperty("video_url");
    expect(writeText(problem(), "en", ["title"], "")["title"]).toBe("");
  });

  it("keeps a translation's list matched by position when the item's list changes", () => {
    const item = problem();
    const removed = changeList(item, ["hints"], { remove: 0 });
    expect(removed["hints"]).toEqual(["A map of seen values helps.", "Store the index with the value."]);
    expect(readText(removed, "hi-Latn", ["hints", 0])).toBe("Dekhe hue values ka map madad karta.");

    const moved = changeList(item, ["hints"], { move: 2, to: 0 });
    expect((moved["hints"] as string[])[0]).toBe("Store the index with the value.");
    expect(readText(moved, "hi-Latn", ["hints", 0])).toBe("Value ke saath index rakho.");
    expect(readText(moved, "hi-Latn", ["hints", 1])).toBe("Pehle har pair dekho.");

    const added = changeList(item, ["hints"], { add: "" });
    expect(added["hints"]).toHaveLength(4);
    expect((added["translations"] as Record<string, { hints: string[] }>)["hi-Latn"]!.hints).toHaveLength(3);
  });

  it("moves an entry past the end of a shorter translation without leaving holes", () => {
    const item: Item = { text_language: "en", facts: ["a fact one", "a fact two", "a fact three"], translations: { "hi-Latn": { facts: ["pehla fact"] } } };
    const moved = changeList(item, ["facts"], { move: 0, to: 2 });
    expect((moved["translations"] as Record<string, { facts: string[] }>)["hi-Latn"]!.facts).toEqual(["", "", "pehla fact"]);
    expect(JSON.stringify(moved)).not.toContain("null");
  });

  it("removes an optional list left empty, and a field from every language", () => {
    const item: Item = { text_language: "en", doubts: [{ q: "Why a map?", a: "Lookups are fast." }], translations: { "hi-Latn": { doubts: [{ q: "Map kyun?" }], title: "T" } } };
    const none = changeList(item, ["doubts"], { remove: 0 }, true);
    expect(none).not.toHaveProperty("doubts");
    expect(none["translations"]).toEqual({ "hi-Latn": { title: "T" } });

    const withCheck: Item = { text_language: "en", check: { stem: "s", options: ["1", "2", "3", "4"], correct: 0, explanation: "e" }, translations: { "hi-Latn": { check: { stem: "s" } } } };
    const dropped = dropEverywhere(withCheck, ["check"]);
    expect(dropped).toEqual({ text_language: "en" });
  });

  it("writes language-free fields as they are", () => {
    expect(writePlain(problem(), ["level"], "L3")["level"]).toBe("L3");
    expect(writePlain(problem(), ["level"], undefined)).not.toHaveProperty("level");
    expect(writePlain({}, ["tags", "companies"], [{ name: "Acme", source: "exp-1", verified: true }])).toEqual({ tags: { companies: [{ name: "Acme", source: "exp-1", verified: true }] } });
  });

  it("names paths as the gates do", () => {
    expect(pathKey(["check", "options", 2])).toBe("check.options[2]");
    expect(normalPath("/check/options/2")).toBe("check.options[2]");
    expect(normalPath("hints[1]")).toBe("hints[1]");
  });

  it("says what is wrong with a text at once", () => {
    expect(textProblem("", { required: true })).toBe("Write this.");
    expect(textProblem("", { min: 10 })).toBeNull();
    expect(textProblem("short", { min: 10 })).toBe("At least 10 characters (now 5).");
    expect(textProblem("x".repeat(601), { max: 600 })).toBe("At most 600 characters (now 601).");
    expect(textProblem("http://x", { https: true })).toBe("A link starting with https://.");
    expect(textProblem("https://x", { https: true })).toBeNull();
  });
});
