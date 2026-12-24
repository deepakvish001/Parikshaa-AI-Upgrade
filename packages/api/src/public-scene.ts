import { codeLines } from "./public-code.js";
import { icon } from "./public-icons.js";

/**
 * The picture at the top of the landing page: Learn's own dry run and result, drawn in HTML and CSS. The steps come from
 * running the program's own loop here (`steps`), so the lit line, the variables, the array and the output cannot disagree.
 *
 * It plays once, in four seconds, and rests on its last step, the one that prints: the output and the verdict come with it; for someone who asked for less motion, and
 * where animations are off, that step is all there is. A screen reader gets one sentence in place of the drawing.
 */

export const SCENE_MARKS = [42, 35, 48] as const;
export const SCENE_CODE = `int marks[] = {${SCENE_MARKS.join(", ")}};
int top = marks[0];
for (int i = 1; i < ${SCENE_MARKS.length}; i++) {
  if (marks[i] > top)
    top = marks[i];
}
cout << top;`;

export interface SceneStep {
  /** From 1. */
  readonly line: number;
  readonly i: number | null;
  readonly top: number;
  /** The step changed `top`. */
  readonly changed: boolean;
  readonly says: string;
}

const lineOf = (words: string) => SCENE_CODE.split("\n").findIndex((l) => l.includes(words)) + 1;

/** The program run by hand: each step names the line it is on and what the variables hold after it. */
export function sceneSteps(marks: readonly number[] = SCENE_MARKS): { readonly steps: readonly SceneStep[]; readonly output: string } {
  let top = marks[0]!;
  const steps: SceneStep[] = [{ line: lineOf("int top"), i: null, top, changed: true, says: `top starts at ${top}` }];
  for (let i = 1; i < marks.length; i++) {
    const mark = marks[i]!;
    const more = mark > top;
    steps.push({ line: lineOf("if ("), i, top, changed: false, says: `Is ${mark} more than ${top}? ${more ? "Yes" : "No"}` });
    if (!more) continue;
    top = mark;
    steps.push({ line: lineOf("  top = "), i, top, changed: true, says: `top is now ${top}` });
  }
  steps.push({ line: lineOf("cout"), i: null, top, changed: false, says: `Prints ${top}` });
  return { steps, output: String(top) };
}

/** How long each step but the last is up, in seconds. */
const EACH = 1;
const { steps: STEPS, output: OUTPUT } = sceneSteps();
const moving = STEPS.slice(0, -1);
const LAST = STEPS[STEPS.length - 1]!;
const total = Math.round(moving.length * EACH * 10) / 10;
const place = (step: SceneStep) => `transform:translateY(calc(${step.line - 1}*var(--lh)))`;

/** The bar goes from line to line; each step is up in its turn, the last from the end on. */
export const SCENE_CSS = `
.lit{${place(LAST)}}.step{visibility:hidden}.step:last-child{visibility:visible}
@media (prefers-reduced-motion:no-preference){@keyframes on{0%,to{visibility:visible}}@keyframes off{0%,to{visibility:hidden}}@keyframes lit{${moving
  .map((s, k) => `${Math.round((k * 100) / moving.length)}%,${Math.round(((k + 0.85) * 100) / moving.length)}%{${place(s)}}`)
  .join("")}}.lit{animation:lit ${total}s cubic-bezier(.2,.7,.2,1)}.step{animation:on ${EACH}s}${moving.map((_, k) => `.step:nth-child(${k + 1}){animation-delay:${Math.round(k * EACH * 10) / 10}s}`).join("")}.scene .step:last-child,.verdict,.said{animation:off ${total}s 0s}}
`;

const cell = (mark: number, k: number, step: SceneStep) => `<span class="cell${k === step.i ? " now" : ""}"><b>${mark}</b><i>${k === step.i ? `i = ${k}` : k}</i></span>`;
const variable = (name: string, value: string, hot: boolean) => `<span class="var${hot ? " hot" : ""}"><i>${name}</i><b>${value}</b></span>`;
const drawn = (step: SceneStep) =>
  `<div class="step"><div class="cells">${SCENE_MARKS.map((m, k) => cell(m, k, step)).join("")}</div><div class="vars">${variable("i", step.i === null ? "–" : String(step.i), false)}${variable("top", String(step.top), step.changed)}</div><p>${step.says}</p></div>`;

/** `sentence` for the drawing's name; the drawing itself is one picture to a screen reader. */
export const sceneHtml = (): string =>
  `<div class="scene" role="img" aria-label="A dry run in Learn. A C++ program looks for the highest of the marks ${SCENE_MARKS.join(", ")}. Line ${LAST.line} is lit: top is ${LAST.top}, and the program prints ${OUTPUT}. The sample test passed."><div class="bar"><span>highest.cpp</span><span>Dry run</span></div><div class="stage"><div class="code"><span class="lit"></span><pre>${codeLines(SCENE_CODE)
    .map((l) => `<span class="ln">${l}</span>`)
    .join("\n")}</pre></div><div class="state"><div class="steps">${STEPS.map(drawn).join("")}</div></div></div><div class="done"><span class="verdict">${icon("circle-check")}Sample passed</span><span>Output <b class="said">${OUTPUT}</b></span><span>Expected <b>${OUTPUT}</b></span></div></div>`;
