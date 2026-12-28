import type { SceneDoc, SceneFrame } from "@parikshaa/core/scene";

/** Small scenes for the player's tests and the console's previews: every panel and every mark, with and without controls. */

const caption = (en: string, hg: string) => ({ en, "hi-Latn": hg });

/** Two controls, two panels: a line and its dots beside bars. Four scenes of three frames. */
const PLOT: SceneDoc = {
  schema: "parikshaa.visual/scene@1",
  controls: [
    { id: "rate", kind: "choice", label: caption("Learning rate", "Seekhne ki raftaar"), values: ["0.1", "0.5"], start: 0 },
    { id: "noise", kind: "slider", label: { en: "Noise" }, values: ["0", "1"], start: 1 },
  ],
  marks: [
    { type: "line", points: [[0, 4], [1, 2], [2, 1], [3, 0.5]], tone: "main" },
    { type: "line", points: [[0, 4], [3, 0]], tone: "third", dashed: true },
    { type: "dots", points: [[0, 4]], tone: "good", big: true, labels: ["start"] },
    { type: "dots", points: [[1, 2]], tone: "good", big: true, labels: ["now"] },
    { type: "dots", points: [[2, 1]], tone: "good", big: true, labels: ["now"] },
    { type: "dots", points: [[0.5, 3], [2.5, 1.5]], tone: "bad", shape: "cross" },
    { type: "dots", points: [[1.5, 0.5]], tone: "second", shape: "square" },
    { type: "area", points: [[0, 4], [1, 2], [2, 1]], tone: "second" },
    { type: "arrows", pairs: [[0, 4, 1, 2], [2, 2, 2, 2]], tone: "second" },
    { type: "segments", pairs: [[0.5, 3, 0.5, 2.9]], tone: "bad", dashed: true },
    { type: "rects", boxes: [[2, 3, 3, 4], [0, 0, 0.1, 0.1]], tone: "mute", labels: ["safe", "small"] },
    { type: "words", at: [2.5, 3.8], text: caption("loss falls", "loss girta hai"), tone: "mute" },
  ],
  scenes: [0, 1, 2, 3].map((s) => ({
    frames: [0, 1, 2].map(
      (i): SceneFrame => ({
        caption: caption(`Scene ${s}, step ${i}: the loss is ${4 / 2 ** i}.`, `Scene ${s}, kadam ${i}: loss ${4 / 2 ** i} hai.`),
        readouts: [
          { label: "Loss", value: String(4 / 2 ** i), tone: "main" },
          { label: "Change", value: "-2" },
        ],
        panels: [
          { type: "plot", x: [0, 3], y: [0, 4], xLabel: "step", yLabel: "loss", marks: [0, 1, 2 + i, 5, 6, 7, 8, 9, 10, 11] },
          { type: "bars", title: caption("Gradient", "Dhalaan"), names: ["w1", "w2", "w3", "w4", "w5"], values: [i, -1, 2, 0.12345, 1], range: [-3, 3], tones: ["main", "second", "third", "bad", "mute"] },
        ],
      }),
    ),
  })),
};

/** No control: a table that fills, then a heat map across zero, then an image without words. */
const CELLS: SceneDoc = {
  schema: "parikshaa.visual/scene@1",
  controls: [],
  marks: [],
  scenes: [
    {
      frames: [
        {
          caption: caption("The first row is multiplied.", "Pehli row guna hoti hai."),
          panels: [{ type: "cells", title: caption("Product", "Guna"), rows: [[1, null, "", -2.5], [0.123456, "a", "", 7]], rowNames: ["r0", "r1"], colNames: ["c0", "c1", "", "c2"], tones: [["main", "second", null, "good"], ["bad", "third", null, "mute"]] }],
        },
        { caption: caption("Weights, high to low.", "Weights, upar se neeche."), panels: [{ type: "cells", rows: [["0.50", "-1.00"], [1, 0]], heat: [-1, 1] }] },
        { caption: caption("The window moves.", "Khidki chalti hai."), panels: [{ type: "cells", rows: [["", "", ""], ["", "", ""]], tones: [["main", "main", null], [null, "third", null]] }] },
      ],
    },
  ],
};

/** A network: a line that goes round a box, two that go opposite ways, one to itself. */
const NET: SceneDoc = {
  schema: "parikshaa.visual/scene@1",
  controls: [],
  marks: [],
  scenes: [
    {
      frames: (["mute", "main"] as const).map((tone, i) => ({
        caption: caption(`Layer ${i} has its values.`, `Layer ${i} ki values aa gayi.`),
        panels: [
          {
            type: "net",
            title: { en: "Forward" },
            nodes: [
              { id: "x", x: 0, y: 0.5, text: "x = 1", tone: "second" },
              { id: "h", x: 0.5, y: 0.5, text: "h", tone },
              { id: "y", x: 1, y: 0.5, text: "y", tone: i === 1 ? "good" : "bad" },
              { id: "b", x: 0.5, y: 1, text: "bias", tone: "third" },
            ],
            edges: [
              { from: "x", to: "h", text: "0.5", tone },
              { from: "h", to: "y" },
              { from: "y", to: "h", tone: "bad" },
              { from: "x", to: "y", text: "" },
              { from: "h", to: "h" },
            ],
          },
        ],
      })),
    },
  ],
};

/** One frame a value: Play moves the slider itself. */
const SWEEP: SceneDoc = {
  schema: "parikshaa.visual/scene@1",
  controls: [{ id: "t", kind: "slider", label: caption("Threshold", "Seema"), values: ["0.2", "0.4", "0.6", "0.8"], start: 1 }],
  marks: [
    { type: "dots", points: [[0.3, 0], [0.7, 0]], tone: "second", big: true },
    ...[0.2, 0.4, 0.6, 0.8].map((v) => ({ type: "segments" as const, pairs: [[v, -1, v, 1] as const], tone: "main" as const })),
  ],
  scenes: [0.2, 0.4, 0.6, 0.8].map((v, i) => ({ frames: [{ caption: caption(`The line is at ${v}.`, `Line ${v} par hai.`), panels: [{ type: "plot", x: [0, 1], y: [-1, 1], marks: [0, i + 1] }] }] })),
};

const LONG = "A caption long enough to take two lines, and on a phone three, before the picture is done with this step of the way.";
/** Every frame needs other room: titles, names and numbers grow and shrink, readouts and a second panel come and go. */
const JUMPY: SceneDoc = {
  schema: "parikshaa.visual/scene@1",
  controls: [],
  marks: [{ type: "line", points: [[0, 0], [1, 1]], tone: "main" }, { type: "line", points: [[0, 0], [1, 25000]], tone: "main" }],
  scenes: [
    {
      frames: [
        { caption: { en: "Short." }, readouts: [{ label: "Loss", value: "1" }], panels: [{ type: "cells", rows: [[1, 2], [3, 4]], rowNames: ["a", "b"] }, { type: "plot", x: [0, 1], y: [0, 1], xLabel: "x", yLabel: "y", marks: [0] }] },
        {
          caption: { en: LONG },
          readouts: [{ label: "Loss", value: "-12345.678" }, { label: "Learning rate now", value: "0.000125" }, { label: "Steps", value: "7" }, { label: "Words in the longest row", value: "seventeen" }],
          panels: [{ type: "cells", title: { en: "A title that has forty letters in all" }, rows: [["-0.1234", "smiley"], ["1", "2"], ["3", "4"], ["5", "6"]], rowNames: ["long name", "b", "c", "d"], colNames: ["first", "second"], heat: [-1, 1] }, { type: "plot", x: [0, 1], y: [0, 25000], xLabel: "x", yLabel: "y", marks: [1] }],
        },
        { caption: { en: "One panel only." }, panels: [{ type: "bars", title: { en: "Bars" }, names: ["w", "a longer name"], values: [1, 1234.5], range: [0, 2000] }] },
        { caption: { en: "Another." }, readouts: [{ label: "Loss", value: "0" }], panels: [{ type: "net", nodes: [{ id: "a", x: 0, y: 0.5, text: "in", tone: "main" }, { id: "b", x: 1, y: 0.5, text: "out", tone: "mute" }], edges: [{ from: "a", to: "b" }] }, { type: "bars", names: ["p", "q"], values: [0.5, 1], range: [0, 1] }] },
      ],
    },
  ],
};

/** Nine boxes in a row, wider than half the player: they stay in their half, and the panel beside them in its own. */
const WIDE: SceneDoc = {
  schema: "parikshaa.visual/scene@1",
  controls: [],
  marks: [],
  scenes: [
    {
      frames: [0, 1, 2].map((i) => ({
        caption: { en: `Stage ${i} is done.` },
        panels: [
          {
            type: "net" as const,
            title: { en: "Pipeline" },
            nodes: Array.from({ length: 9 }, (_x, k) => ({ id: `n${k}`, x: k / 8, y: 0.5, text: `long stage ${k}`, tone: k === i ? ("main" as const) : ("mute" as const) })),
            edges: Array.from({ length: 8 }, (_x, k) => ({ from: `n${k}`, to: `n${k + 1}` })),
          },
          { type: "bars" as const, title: { en: "Time" }, names: ["a", "b"], values: [i, 2], range: [0, 3] as const },
        ],
      })),
    },
  ],
};

export const SCENE_FIXTURES = { plot: PLOT, cells: CELLS, net: NET, sweep: SWEEP, jumpy: JUMPY, wide: WIDE } as const;
