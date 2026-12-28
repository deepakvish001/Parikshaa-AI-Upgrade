import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { createPortal } from "react-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { guardScene, type SceneFrame } from "@parikshaa/core/scene";
import { markWords, Scene, sceneAt } from "@parikshaa/brand/scene";
import { SCENE_FIXTURES as F } from "@parikshaa/brand/scene-fixtures";
import { between, drawn, full, short, ticks, type DrawnPlot } from "@parikshaa/brand/scene-math";

/**
 * The interactive picture's player (packages/brand/src/scene.tsx, docs/learn/ML-WEB-BUILD.md): controls, steps, keys,
 * play, both languages, the table view, moves between frames, a doc that cannot be drawn, and axe on every panel.
 * Tested here, as the dry run is (dryrun.test.tsx), with the console's jsdom set-up.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}
const media = (reduced: boolean) =>
  (window.matchMedia = vi.fn((query: string) => ({ matches: reduced && query.includes("reduced-motion"), media: query, addEventListener: () => undefined, removeEventListener: () => undefined })) as unknown as typeof window.matchMedia);
const at = (width: number) => Object.defineProperty(HTMLElement.prototype, "clientWidth", { configurable: true, get: () => width });
const captionNow = () => document.querySelector(".sc-cap-now")!.textContent;

afterEach(() => {
  vi.useRealTimers();
  Reflect.deleteProperty(window, "matchMedia");
  Reflect.deleteProperty(HTMLElement.prototype, "clientWidth");
});

describe("the scene's fixtures", () => {
  it.each(Object.entries(F))("%s passes the guard", (_name, doc) => {
    expect(guardScene(doc)).toMatchObject({ ok: true });
  });
});

describe("Scene", () => {
  it.each(Object.entries(F).flatMap(([name, doc]) => [320, 720].map((w) => [name, w, doc] as const)))("%s at %d px: drawn, and nothing for axe, as a picture and as a table", async (_name, w, doc) => {
    at(w);
    const user = userEvent.setup();
    const { container } = render(<Scene doc={doc} alt="What the picture shows and what moves." />);
    expect(container.querySelector(".sc-panel :is(svg, table)")).not.toBeNull();
    expect(container.innerHTML).not.toMatch(/NaN|Infinity|undefined/);
    expect(await violations(container)).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Show as a table" }));
    expect(container.querySelector(".sc-panel")).toBeNull();
    expect(screen.getAllByRole("table").length).toBeGreaterThan(0);
    expect(await violations(container)).toEqual([]);
  });

  it("steps by its buttons, its slider and its keys, and announces the step", async () => {
    const user = userEvent.setup();
    render(<Scene doc={F.plot} alt="Alt" />);
    expect(captionNow()).toBe("Scene 1, step 0: the loss is 4.");
    expect(screen.getByRole("button", { name: "Step back" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Step forward" }));
    expect(captionNow()).toBe("Scene 1, step 1: the loss is 2.");
    expect(document.querySelector(".sc-cap-now")).toHaveAttribute("aria-live", "polite");
    expect(screen.getByRole("slider", { name: "Step" })).toHaveAttribute("aria-valuetext", "Step 2 of 3");
    fireEvent.change(screen.getByRole("slider", { name: "Step" }), { target: { value: "2" } });
    expect(captionNow()).toContain("step 2");
    const figure = screen.getByRole("figure");
    fireEvent.keyDown(figure, { key: "Home" });
    expect(captionNow()).toContain("step 0");
    fireEvent.keyDown(figure, { key: "ArrowRight" });
    expect(captionNow()).toContain("step 1");
    // A key pressed on a control is that control's.
    fireEvent.keyDown(screen.getByRole("button", { name: "Step forward" }), { key: "End" });
    expect(captionNow()).toContain("step 1");
  });

  it("a control picks another scene at the same step; the last one's values turn fastest; Reset goes back", async () => {
    const user = userEvent.setup();
    render(<Scene doc={F.plot} alt="Alt" />);
    await user.click(screen.getByRole("button", { name: "Step forward" }));
    await user.click(within(screen.getByRole("radiogroup", { name: "Learning rate" })).getByRole("radio", { name: "0.5" }));
    expect(captionNow()).toBe("Scene 3, step 1: the loss is 2.");
    fireEvent.change(screen.getByRole("slider", { name: "Noise" }), { target: { value: "0" } });
    expect(captionNow()).toBe("Scene 2, step 1: the loss is 2.");
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(captionNow()).toBe("Scene 1, step 0: the loss is 4.");
    expect(screen.getByRole("button", { name: "Reset" })).toBeDisabled();
    expect(sceneAt(F.plot.controls, [1, 0])).toBe(2);
  });

  it("plays to the end in silence, then offers to play again", () => {
    vi.useFakeTimers();
    render(<Scene doc={F.plot} alt="Alt" />);
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
    expect(document.querySelector(".sc-cap-now")).toHaveAttribute("aria-live", "off");
    for (let k = 0; k < 3; k++) act(() => void vi.advanceTimersByTime(3000));
    expect(captionNow()).toContain("step 2");
    fireEvent.click(screen.getByRole("button", { name: "Play again" }));
    expect(captionNow()).toContain("step 0");
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    act(() => void vi.advanceTimersByTime(5000));
    expect(captionNow()).toContain("step 0");
  });

  it("a scene of single frames: Play and the foot's slider move the control itself", () => {
    vi.useFakeTimers();
    render(<Scene doc={F.sweep} alt="Alt" />);
    // One slider, not two.
    expect(screen.getAllByRole("slider")).toHaveLength(1);
    expect(screen.getByRole("slider", { name: "Threshold" })).toHaveAttribute("aria-valuetext", "0.4");
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    act(() => void vi.advanceTimersByTime(700));
    expect(captionNow()).toBe("The line is at 0.6.");
  });

  it("a control value without steps keeps the row to play them, shut", async () => {
    const [a, b] = F.net.scenes[0]!.frames as [SceneFrame, SceneFrame];
    const doc = { ...F.net, controls: [{ id: "c", kind: "choice", label: { en: "Case" }, values: ["two", "one"], start: 0 }], scenes: [{ frames: [a, b] }, { frames: [b] }] };
    render(<Scene doc={doc} alt="Alt" />);
    expect(screen.getByRole("button", { name: "Play" })).toBeEnabled();
    await userEvent.setup().click(screen.getByRole("radio", { name: "one" }));
    expect(screen.getByRole("button", { name: "Play" })).toBeDisabled();
    expect(screen.getByRole("slider", { name: "Step" })).toBeDisabled();
  });

  it("speaks Hinglish where the doc does, and English where it does not", () => {
    render(<Scene doc={F.plot} alt="Kya dikhta hai" lang="hi-Latn" />);
    expect(captionNow()).toBe("Scene 1, kadam 0: loss 4 hai.");
    expect(document.querySelector(".sc-cap")).toHaveAttribute("lang", "en-IN");
    expect(screen.getByRole("radiogroup", { name: "Seekhne ki raftaar" })).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "Noise" })).toBeInTheDocument();
    expect(screen.getByRole("figure")).toHaveAccessibleDescription("Kya dikhta hai");
  });

  it("a doc it cannot draw is its alt text", () => {
    const { container } = render(<Scene doc={{ schema: "other" }} alt="Ten dots on a line." />);
    expect(container).toHaveTextContent("Ten dots on a line.");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("glides to the next frame, and jumps under reduced motion", () => {
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal("requestAnimationFrame", (f: FrameRequestCallback) => frames.push(f));
    vi.stubGlobal("cancelAnimationFrame", () => undefined);
    const dot = () => Number(document.querySelector('.sc-dots[data-tone="good"] circle')!.getAttribute("cx"));
    try {
      media(false);
      const first = render(<Scene doc={F.plot} alt="Alt" />);
      const from = dot();
      fireEvent.click(screen.getByRole("button", { name: "Step forward" }));
      expect(dot()).toBe(from);
      act(() => frames.shift()!(0));
      act(() => frames.shift()!(150));
      const half = dot();
      expect(half).toBeGreaterThan(from);
      act(() => frames.shift()!(1000));
      const to = dot();
      expect(to).toBeGreaterThan(half);
      expect(frames).toHaveLength(0);
      first.unmount();
      media(true);
      render(<Scene doc={F.plot} alt="Alt" />);
      fireEvent.click(screen.getByRole("button", { name: "Step forward" }));
      expect(dot()).toBe(to);
      expect(frames).toHaveLength(0);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("draws row 0 at the top where y grows downwards, and as before without the flag", async () => {
    const panel = { type: "plot", x: [0, 4], y: [0, 4], xLabel: "column", yLabel: "row", marks: [0, 1] } as const;
    const doc = (yDown?: boolean) => ({ ...F.net, marks: [{ type: "dots", points: [[1, 0], [1, 4]], tone: "main" }, { type: "area", points: [[0, 2], [4, 2]], tone: "second" }], scenes: [{ frames: [1, 2].map((i) => ({ caption: { en: `Step ${i}` }, panels: [{ ...panel, ...(yDown === undefined ? {} : { yDown }) }] })) }] });
    const read = () => ({ dots: [...document.querySelectorAll(".sc-dots circle")].map((c) => Number(c.getAttribute("cy"))), area: document.querySelector(".sc-area")!.getAttribute("d")!.match(/[\d.]+(?=[LZ])/g)!.map(Number) });
    const up = render(<Scene doc={doc()} alt="Alt" />);
    const plain = read();
    expect(plain.dots[0]).toBeGreaterThan(plain.dots[1]!);
    up.unmount();
    render(<Scene doc={doc(true)} alt="Alt" />);
    const down = read();
    expect(down.dots).toEqual([...plain.dots].reverse());
    // The area is between the line and y's smallest value, now over it.
    expect(down.area.at(-1)).toBe(down.dots[0]);
    await userEvent.setup().click(screen.getByRole("button", { name: "Show as a table" }));
    expect(screen.getByRole("columnheader", { name: "(column, row from the top down)" })).toBeInTheDocument();
  });

  it("a column without a name that is empty in some frames keeps its boxes in all; one empty in every frame has none", async () => {
    const frame = (c: string) => ({ caption: { en: "Step" }, panels: [{ type: "cells", rows: [["a", c, ""], ["b", c, ""]] }] });
    const { container } = render(<Scene doc={{ ...F.net, scenes: [{ frames: [frame(""), frame("7")] }] }} alt="Alt" />);
    const gaps = () => [...container.querySelectorAll("tr:first-child .sc-cell")].map((c) => c.classList.contains("sc-gap"));
    expect(gaps()).toEqual([false, false, true]);
    await userEvent.setup().click(screen.getByRole("button", { name: "Step forward" }));
    expect(gaps()).toEqual([false, false, true]);
  });

  it("axis names, readouts' names and a control's words speak Hinglish where they have it", () => {
    const hg = (en: string, inHg: string) => ({ en, "hi-Latn": inHg });
    const doc = {
      ...F.plot,
      controls: [{ id: "k", kind: "choice", label: hg("Kernel", "Kernel"), values: [hg("edge", "kinaara"), "blur"], start: 0 }, { id: "s", kind: "slider", label: { en: "Size" }, values: [hg("small", "chhota"), hg("big", "bada")], start: 1 }],
      scenes: [0, 1, 2, 3].map(() => ({ frames: [{ caption: hg("Step", "Kadam"), readouts: [{ label: hg("Loss", "Nuksaan"), value: "1" }], panels: [{ type: "plot", x: [0, 3], y: [0, 4], xLabel: hg("step", "kadam"), yLabel: "loss", marks: [0] }] }, { caption: hg("Two", "Do"), panels: [{ type: "plot", x: [0, 3], y: [0, 4], marks: [0] }] }] })),
    };
    const { rerender, container } = render(<Scene doc={doc} alt="Alt" lang="hi-Latn" />);
    expect(screen.getByRole("radio", { name: "kinaara" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "blur" })).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "Size" })).toHaveAttribute("aria-valuetext", "bada");
    expect([...container.querySelectorAll(".sc-axis-name")].map((t) => [t.textContent, t.getAttribute("lang")])).toEqual([["kadam", "en-IN"], ["loss", "en"]]);
    expect(container.querySelector(".sc-out dt")).toHaveTextContent("Nuksaan");
    rerender(<Scene doc={doc} alt="Alt" />);
    expect(screen.getByRole("radio", { name: "edge" })).toBeInTheDocument();
    expect(container.querySelector(".sc-axis-name")).toHaveTextContent("step");
  });

  it("hides an axis's numbers, writes numbers in full, leaves a gap for a bar not known yet, and draws lines without heads", async () => {
    const caption = { en: "Step" };
    const plot = { type: "plot", x: [0, 20000], y: [0, 1], xLabel: "n", yLabel: "y", marks: [0] };
    const doc = (panels: object[]) => ({ ...F.net, marks: [{ type: "line", points: [[0, 0], [1, 1]], tone: "main" }], scenes: [{ frames: [{ caption, panels }, { caption, panels }] }] });
    const numbers = () => [...document.querySelectorAll(".sc-ticks text")].map((t) => t.textContent);
    const first = render(<Scene doc={doc([plot])} alt="Alt" />);
    expect(numbers()).toContain("20k");
    expect(numbers()).toContain("0.2");
    first.rerender(<Scene doc={doc([{ ...plot, hideNumbers: "y", plain: true }])} alt="Alt" />);
    expect(numbers()).toContain("20000");
    expect(numbers()).not.toContain("0.2");
    first.rerender(<Scene doc={doc([{ ...plot, hideNumbers: "xy" }])} alt="Alt" />);
    expect(numbers()).toEqual([]);
    const bars = { type: "bars", names: ["a", "b", "c", "d"], values: [0.0004, null, 16380, 0], range: [0, 20000] };
    first.rerender(<Scene doc={doc([bars])} alt="Alt" />);
    const values = () => [...document.querySelectorAll(".sc-value")].map((t) => t.textContent);
    expect(values()).toEqual(["4.0e−4", "16.38k", "0"]);
    expect(document.querySelectorAll(".sc-bar-none")).toHaveLength(1);
    expect([...document.querySelectorAll(".sc-name")].map((t) => t.textContent)).toEqual(["a", "b", "c", "d"]);
    first.rerender(<Scene doc={doc([{ ...bars, plain: true }])} alt="Alt" />);
    expect(values()).toEqual(["0.0004", "16380", "0"]);
    first.rerender(<Scene doc={doc([{ ...bars, shown: ["0.0004", "", "16,380", "none"] }])} alt="Alt" />);
    expect(values()).toEqual(["0.0004", "16,380", "none"]);
    await userEvent.setup().click(screen.getByRole("button", { name: "Show as a table" }));
    expect(screen.getByRole("row", { name: "b not known yet" })).toBeInTheDocument();
    first.unmount();
    const net = { type: "net", nodes: [{ id: "a", x: 0, y: 0.5, text: "a", tone: "mute" }, { id: "b", x: 1, y: 0.5, text: "b", tone: "mute" }], edges: [{ from: "a", to: "b" }] };
    const second = render(<Scene doc={doc([net])} alt="Alt" />);
    expect(document.querySelectorAll(".sc-edge .sc-head")).toHaveLength(1);
    second.rerender(<Scene doc={doc([{ ...net, arrows: false }])} alt="Alt" />);
    expect(document.querySelectorAll(".sc-edge .sc-head")).toHaveLength(0);
    expect(document.querySelectorAll(".sc-edge .sc-stem")).toHaveLength(1);
  });

  it("puts its controls where the page says, and nowhere while that is not there", () => {
    const slot = document.createElement("div");
    const { rerender } = render(<Scene doc={F.plot} alt="Alt" place={() => null} />);
    expect(screen.queryByRole("radiogroup")).toBeNull();
    rerender(<Scene doc={F.plot} alt="Alt" place={(controls) => createPortal(controls, slot)} />);
    expect(slot.querySelector('[role="radiogroup"]')).not.toBeNull();
  });
});

describe("the scene's sums", () => {
  it("writes numbers as a reader does", () => {
    expect([0, -1.5, 0.123456, 2000, 12500, 3.2e6, 0.00012].map(short)).toEqual(["0", "−1.5", "0.1235", "2000", "12.5k", "3.2M", "1.2e−4"]);
  });
  it("writes them in full where the scene asks", () => {
    expect([0, -1.5, 0.0004, 0.123456789, 12500, 1e6, 3.2e6, -16380].map((v) => full(v))).toEqual(["0", "−1.5", "0.0004", "0.123457", "12500", "1000000", "3200000", "−16380"]);
  });
  it("puts ticks on round numbers inside the range", () => {
    expect(ticks(0, 1.05, 5)).toEqual([0, 0.25, 0.5, 0.75, 1]);
    expect(ticks(-4, 4, 4)).toEqual([-4, -2, 0, 2, 4]);
    expect(ticks(3, 3, 4)).toEqual([]);
  });
  it("half way: a matched mark is between its places, a longer line grows from its end, a new mark fades in", () => {
    const plot = (marks: DrawnPlot["marks"]): DrawnPlot => ({ type: "plot", x: [0, 10], y: [0, 10], marks });
    const same = { type: "line", points: [[0, 0], [1, 1]], tone: "mute" } as const;
    const a = [plot([same, { type: "line", points: [[0, 0], [2, 2]], tone: "main" }])];
    const b = [plot([same, { type: "line", points: [[0, 0], [2, 4], [4, 6]], tone: "main" }, { type: "dots", points: [[1, 1]], tone: "good" }])];
    const [half] = between(a, b, 0.5) as [DrawnPlot];
    expect(half.marks[0]).toBe(same);
    expect(half.marks[1]).toMatchObject({ points: [[0, 0], [2, 3], [3, 4]] });
    expect(half.marks[2]).toMatchObject({ alpha: 0.5 });
    expect(between(a, b, 1)).toBe(b);
    expect(drawn(F.sweep.scenes[2]!.frames[0]!, F.sweep.marks)[0]).toMatchObject({ marks: [{ type: "dots" }, { pairs: [[0.6, -1, 0.6, 1]] }] });
  });
  it("says a long curve by its ends, its lowest and its highest", () => {
    const points = Array.from({ length: 41 }, (_x, i) => [i - 20, (i - 20) ** 2] as const);
    expect(markWords({ type: "line", points, tone: "main" }, "en")).toBe("41 points from (−20, 400) to (20, 400); lowest (0, 0), highest (−20, 400)");
  });
});
