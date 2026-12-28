import { describe, expect, it } from "vitest";
import { guardScene, SCENE_LIMITS, SCENE_SCHEMA } from "./scene.js";

const frame = (n: number) => ({ caption: { en: `Step ${n}`, "hi-Latn": `Kadam ${n}` }, panels: [{ type: "plot", x: [0, 1], y: [0, 1], marks: [0] }] });
const doc = (over: object = {}) => ({ schema: SCENE_SCHEMA, controls: [], marks: [{ type: "line", points: [[0, 0], [1, 1]], tone: "main" }], scenes: [{ frames: [frame(1), frame(2)] }], ...over });
const error = (value: unknown) => {
  const r = guardScene(value);
  return r.ok ? null : r.error;
};

describe("guardScene", () => {
  it("takes a scene of steps, and one of a control's values", () => {
    expect(error(doc())).toBeNull();
    const control = { id: "x", kind: "slider", label: { en: "x" }, values: ["1", "2", "3", "4"], start: 0 };
    expect(error(doc({ controls: [control], scenes: [1, 2, 3, 4].map((n) => ({ frames: [frame(n)] })) }))).toBeNull();
  });

  it("takes every kind of panel", () => {
    const panels = [
      { type: "cells", rows: [[1, "a"], [null, 2.5]], tones: [["main", null], [null, "bad"]], heat: [0, 3], rowNames: ["r1", "r2"], colNames: ["c1", "c2"] },
      { type: "bars", names: ["a", "b"], values: [1, -2], range: [-2, 2], tones: ["good", "bad"] },
      { type: "net", nodes: [{ id: "a", x: 0, y: 0.5, text: "x", tone: "main" }, { id: "b", x: 1, y: 0.5, text: "y", tone: "mute" }], edges: [{ from: "a", to: "b", text: "2" }] },
    ];
    for (const panel of panels) expect(error(doc({ scenes: [{ frames: [{ ...frame(1), panels: [panel] }, frame(2)] }] }))).toBeNull();
  });

  it("takes a plot whose y grows downwards, and only yes or no for it", () => {
    const down = (yDown: unknown) => doc({ scenes: [{ frames: [{ ...frame(1), panels: [{ ...frame(1).panels[0], yDown }] }, frame(2)] }] });
    expect(error(down(true))).toBeNull();
    expect(error(down("yes"))).toMatch(/yDown must be true or false/);
  });

  it("takes the options of a panel and names in both languages, and refuses what is not one", () => {
    const name = { en: "score", "hi-Latn": "ank" };
    const one = (panel: object, more: object = {}) => doc({ scenes: [{ frames: [{ ...frame(1), panels: [panel], ...more }, frame(2)] }] });
    const plot = frame(1).panels[0]!;
    const bars = { type: "bars", names: ["a", "b"], values: [1, null], range: [0, 2], shown: ["one", ""], plain: true };
    const net = { type: "net", nodes: [{ id: "a", x: 0, y: 0, text: "a", tone: "mute" }], edges: [], arrows: false };
    expect(error(one({ ...plot, xLabel: name, yLabel: "y", hideNumbers: "xy", plain: true }, { readouts: [{ label: name, value: "1" }] }))).toBeNull();
    expect(error(one(bars))).toBeNull();
    expect(error(one(net))).toBeNull();
    expect(error(doc({ controls: [{ id: "x", kind: "choice", label: { en: "x" }, values: [name, "b"], start: 0 }], scenes: [{ frames: [frame(1), frame(2)] }, { frames: [frame(1)] }] }))).toBeNull();
    expect(error(one({ ...plot, hideNumbers: "z" }))).toMatch(/hideNumbers must be one of/);
    expect(error(one({ ...plot, xLabel: { "hi-Latn": "ank" } }))).toMatch(/xLabel\.en/);
    expect(error(one({ ...bars, shown: ["one"] }))).toMatch(/shown must be a list of 2/);
    expect(error(one({ ...net, arrows: "no" }))).toMatch(/arrows must be true or false/);
  });

  it("refuses what the page could not draw or should not trust", () => {
    expect(error(doc({ scenes: [{ frames: [frame(1)] }] }))).toMatch(/nothing to move/);
    expect(error(doc({ script: "alert(1)" }))).toMatch(/scene\.script is not known/);
    expect(error(doc({ scenes: [{ frames: [{ ...frame(1), caption: { en: "<b>hi</b>" } }, frame(2)] }] }))).toMatch(/plain text/);
    expect(error(doc({ scenes: [{ frames: [{ ...frame(1), caption: { en: "Step", "hi-Latn": "कदम" } }, frame(2)] }] }))).toMatch(/Latin script/);
    expect(error(doc({ marks: [] }))).toMatch(/names no mark/);
    expect(error(doc({ marks: [{ type: "line", points: [[0, null], [1, 1]], tone: "main" }] }))).toMatch(/finite number/);
    expect(error(doc({ controls: [{ id: "x", kind: "slider", label: { en: "x" }, values: ["1", "2"], start: 0 }] }))).toMatch(/must be a list of 2 to 2/);
    expect(error(doc({ marks: [{ type: "line", points: [[0, 0], [1, 1]], tone: "main", dashed: "x".repeat(SCENE_LIMITS.bytes) }] }))).toMatch(/more than/);
    expect(error(null)).toMatch(/must be an object/);
  });
});
