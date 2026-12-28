import { describe, expect, it } from "vitest";
// @ts-expect-error a script of the repository, without types
import { hasWord, inHinglish, readWords, withWords, wordProblems } from "../../../scripts/scene-words.mjs";
import { guardScene, SCENE_SCHEMA } from "@parikshaa/core/scene";

/** The Hinglish of the short names in ML problems' pictures (scripts/scene-words.mjs and its dictionary, docs/content/tools/scene-words.json). */

const WORDS = { "a day": "ek din", "rows read": "padhi rows", loss: "loss", Left: "Baayein" };
const doc = {
  schema: SCENE_SCHEMA,
  controls: [{ id: "k", kind: "choice", label: { en: "Per" }, values: ["a day", "5", "x"], start: 0 }],
  marks: [{ type: "line", points: [[0, 0], [1, 1]], tone: "main" }],
  scenes: [0, 1, 2].map(() => ({
    frames: [0, 1].map((i) => ({
      caption: { en: `Step ${i}` },
      readouts: [{ label: "Rows read", value: "3" }, { label: "loss", value: "1", tone: "bad" }],
      panels: [{ type: "plot", x: [0, 1], y: [0, 1], xLabel: "new name", yLabel: { en: "Left", "hi-Latn": "Ulta" }, marks: [0] }, { type: "bars", names: ["a day"], values: [1], range: [0, 1] }],
    })),
  })),
};

describe("the names of a picture in Hinglish", () => {
  it("puts a pair where the dictionary has one, and touches nothing else", () => {
    const before = JSON.stringify(doc);
    const { doc: out, missing } = withWords(doc, WORDS) as { doc: typeof doc; missing: string[] };
    expect(JSON.stringify(doc)).toBe(before);
    expect(out.controls[0]!.values).toEqual([{ en: "a day", "hi-Latn": "ek din" }, "5", "x"]);
    const frame = out.scenes[1]!.frames[1]!;
    // Known with a small letter; the same in both, so a plain string; the writer's own pair as it was; one not known, as it was.
    expect(frame.readouts).toEqual([{ label: { en: "Rows read", "hi-Latn": "Padhi rows" }, value: "3" }, { label: "loss", value: "1", tone: "bad" }]);
    expect(frame.panels[0]).toEqual(doc.scenes[1]!.frames[1]!.panels[0]);
    expect(missing).toEqual(["new name"]);
    // A bar's name is no name of this kind.
    expect(frame.panels[1]).toBe(doc.scenes[1]!.frames[1]!.panels[1]);
    expect(guardScene(out)).toMatchObject({ ok: true });
    // A second run changes nothing.
    expect(withWords(out, WORDS).doc).toEqual(out);
  });

  it("knows a word from a number or a letter", () => {
    expect(["a day", "x", "5", "x1", "0.5", "F1", "W·x"].map(hasWord)).toEqual([true, false, false, false, false, false, false]);
    expect(inHinglish("toString", WORDS)).toBeUndefined();
    // One problem's own meaning wins there, and only there.
    const two = { right: "sahi", "ml-carts: right": "daayein" };
    expect([inHinglish("Right", two, "ml-carts"), inHinglish("right", two, "ml-seeds"), inHinglish("right", two)]).toEqual(["Daayein", "sahi", "sahi"]);
    expect(wordProblems({ "ml-top-2-rows: day 3": "day 3" })).toEqual([]);
  });

  it("names what is wrong with a dictionary, and the repository's own has nothing wrong", () => {
    expect(wordProblems({ "3 days": "din", a: "", b: "दिन", c: "x".repeat(41), "first 2": "pehle 2" })).toHaveLength(4);
    const words = readWords() as Record<string, string>;
    expect(wordProblems(words)).toEqual([]);
    expect(Object.keys(words).length).toBeGreaterThan(2000);
  });
});
