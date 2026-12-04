import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cellAt, layoutVisual, lintVisualDoc, VISUAL_GEOMETRY as G, type VisualDoc } from "@parikshaa/core/visual";
import { DRY_RUN_WORDS, DryRun, DryStage, fitFor, type DryRunWords } from "@parikshaa/brand/dryrun";
import { DRY_RUN_BAD, DRY_RUN_FIXTURES as F, type DryRunFixture } from "@parikshaa/brand/dryrun-fixtures";

/**
 * The dry-run player (packages/brand/src/dryrun.tsx; F2 §3.7.1, §5 "Player",
 * PLAN P15) on the fixtures of every layer: steps, keys, autoplay, the live
 * region, reduced motion and the motion budget, both caption languages, the
 * table and code views, the narrow and sideways fits, a doc of one frame as a
 * still picture, the guard's fallback, and axe in both themes. Tested here, as the rest of the brand's UI is
 * (kit.test.tsx), with the console's jsdom set-up.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

/** jsdom has no matchMedia; this one answers by a rule. */
function mockMedia(matches: (query: string) => boolean) {
  window.matchMedia = vi.fn((query: string) => ({
    matches: matches(query),
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

/** jsdom lays nothing out: the stage reports this width, and a ResizeObserver says so at once (and again on `resized`). */
const observers = new Set<() => void>();
function mockWidth(width: number) {
  Object.defineProperty(HTMLElement.prototype, "clientWidth", { configurable: true, get: () => width });
  globalThis.ResizeObserver = class {
    private readonly fire: () => void;
    constructor(cb: ResizeObserverCallback) {
      this.fire = () => cb([], this as unknown as ResizeObserver);
    }
    observe() {
      observers.add(this.fire);
      this.fire();
    }
    unobserve() {}
    disconnect() {
      observers.delete(this.fire);
    }
  } as unknown as typeof ResizeObserver;
}
const resized = () => act(() => [...observers].forEach((fire) => fire()));

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  observers.clear();
  // @ts-expect-error jsdom has none; a test that needs it sets its own.
  delete HTMLElement.prototype.scrollTo;
  // @ts-expect-error jsdom has none; each test that needs one sets its own.
  delete window.matchMedia;
  // @ts-expect-error as above
  delete globalThis.ResizeObserver;
  // @ts-expect-error back to jsdom's own
  delete HTMLElement.prototype.clientWidth;
  // @ts-expect-error back to jsdom's own
  delete document.hidden;
});

const figure = (name: string | RegExp = /Two pointers/) => screen.getByRole("group", { name });
const pill = (c: HTMLElement) => c.querySelector(".dry-step")!;
const caption = (c: HTMLElement) => c.querySelector(".dry-capt")!;
const live = (c: HTMLElement) => c.querySelector("[aria-live]")!;
const moving = (c: HTMLElement) => c.querySelectorAll(".dry-move, .dry-pop, .dry-fade, .dry-drop, .dry-pulse").length;

describe("drawing a frame", () => {
  it("shows the first step: the pill, the caption, the cells, the pointers and the variables", () => {
    const { container } = render(<DryRun doc={F.pair} />);
    expect(pill(container)).toHaveTextContent("Step 1 / 5");
    expect(caption(container)).toHaveTextContent("a[0] + a[5] = 1 + 11 = 12, more than 10. a[5] is too big for every pair left, so R moves left.");
    expect(container.querySelectorAll(".dry-box")).toHaveLength(6);
    expect(container.querySelectorAll(".dry-box.active")).toHaveLength(1);
    expect([...container.querySelectorAll(".dry-ptr")].map((p) => p.textContent)).toEqual(["L", "R"]);
    expect([...container.querySelectorAll(".dry-var")].map((v) => v.textContent)).toEqual(["L = 0", "R = 5", "sum = 12"]);
    expect(screen.getByRole("img")).toHaveAccessibleName(/^Step 1 of 5\. a\[0\] \+ a\[5\] = 1 \+ 11 = 12.*a: 1 \(compared\), 3, 4, 6, 8, 11 \(now\)\. L at 0, R at 5\. L = 0, R = 5, sum = 12\. Line 7 in C\+\+\.$/);
    expect(figure()).toHaveAttribute("aria-roledescription", "dry run");
    expect(figure()).toHaveAccessibleDescription(/^Dry run of two pointers/);
  });

  it("draws every layer the content uses", () => {
    const { container, unmount } = render(<DryRun doc={F.brackets} />);
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(within(container.querySelector(".dry-svg")!).getByText("top")).toBeInTheDocument();
    unmount();
    const grid = render(<DryRun doc={F.grid} start={99} />);
    expect(grid.container.querySelector("polyline.dry-path")).not.toBeNull();
    expect(within(grid.container.querySelector(".dry-svg")!).getByText("r1")).toBeInTheDocument();
    grid.unmount();
    const counter = render(<DryRun doc={F.counter} start={5} />);
    expect(within(counter.container.querySelector(".dry-svg")!).getAllByText("→")).toHaveLength(3);
    counter.unmount();
    const queue = render(<DryRun doc={F.queue} start={1} />);
    expect(within(queue.container.querySelector(".dry-svg")!).getByText("front")).toBeInTheDocument();
    expect(queue.container.querySelector(".dry-out-lines")).toHaveTextContent("1");
    queue.unmount();
    const story = render(<DryRun doc={F.story} start={2} />);
    expect(story.container.querySelector(".dry-svg")).toBeNull();
    expect(screen.getByRole("img")).toHaveAccessibleName(/^Step 3 of 3\. At hour 12 the tank holds 120 litres\. hour = 12, level = 120\. Printed: 12: 120\.$/);
    expect([...story.container.querySelectorAll(".dry-vars.big .dry-var")].map((v) => v.textContent)).toEqual(["hour12", "level120"]);
    expect([...story.container.querySelectorAll(".dry-out-line")].map((l) => l.textContent)).toEqual(["6: 60", "9: 90", "12: 120"]);
  });

  it("starts over on a new doc, even one with fewer frames", () => {
    const { container, rerender } = render(<DryRun doc={F.brackets} start={6} />);
    expect(pill(container)).toHaveTextContent("Step 7 / 7");
    rerender(<DryRun doc={F.story} start={0} />);
    expect(pill(container)).toHaveTextContent("Step 1 / 3");
    expect(caption(container)).toHaveTextContent("At hour 6 the tank holds 60 litres.");
  });

  it("draws a pointer one past the end beside the last cell, and stacks the names of pointers on one cell", () => {
    const { container } = render(<DryRun doc={F.search} />);
    const ptr = (name: string) => [...container.querySelectorAll<SVGGElement>(".dry-ptr")].find((p) => p.textContent === name)!;
    const box = F.search.layers[0]!.box;
    const last = cellAt(box, 5);
    // hi = 6 = a.length: beside a[5] on the same row, not under a[0] on a row that is not there.
    expect(ptr("hi").style.transform).toBe(`translate(${last.x + box.cell! * 1.5}px, ${last.y + G.cellH + 4}px)`);
    fireEvent.click(screen.getByRole("button", { name: "Last step" }));
    // lo = hi = mid = 4: three arrows a little apart, three names one under another.
    const texts = ["lo", "hi", "mid"].map((n) => ptr(n).querySelector("text")!);
    expect(texts.map((t) => t.getAttribute("y"))).toEqual(["40", String(40 + G.pointerLine), String(40 + 2 * G.pointerLine)]);
    expect(new Set(["lo", "hi", "mid"].map((n) => ptr(n).style.transform)).size).toBe(3);
    expect(screen.getByRole("img", { name: /lo at 4, hi at 4, mid at 4/ })).toBeInTheDocument();
  });

  it("draws a value whole when its cell has room: 17 characters in a stack", () => {
    const calls = ["digitalRoot(9875)", "digitalRoot(29)", "digitalRoot(11)"];
    const doc = layoutVisual({
      gen: "authored",
      alt: { en: "A call stack." },
      layers: [{ id: "s", layer: "stack", label: { en: "calls" } }],
      frames: [1, 2, 3].map((k) => ({ step: `s${k}`, caption: { en: `Frame ${k}` }, state: { s: { t: "stack" as const, items: calls.slice(0, k).map((v) => ({ v })) } } })),
    });
    const { container } = render(<DryRun doc={doc} start={2} />);
    expect([...container.querySelectorAll(".dry-val")].map((t) => t.textContent)).toEqual(calls);
  });

  it("keeps a box's wobble the same from frame to frame, so nothing shakes", () => {
    const { container } = render(<DryRun doc={F.pair} />);
    const d = container.querySelector(".dry-box")!.getAttribute("d");
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(container.querySelector(".dry-box")!.getAttribute("d")).toBe(d);
  });
});

describe("stepping", () => {
  it("moves with First, Previous, Next and Last, and says done on the answer", () => {
    const { container } = render(<DryRun doc={F.pair} />);
    expect(screen.getByRole("button", { name: "First step" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Previous step" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(pill(container)).toHaveTextContent("Step 2 / 5");
    fireEvent.click(screen.getByRole("button", { name: "Last step" }));
    expect(pill(container)).toHaveTextContent("Step 5 / 5");
    expect(pill(container)).toHaveClass("ok");
    expect(screen.getByRole("button", { name: "Next step" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Previous step" }));
    expect(pill(container)).toHaveTextContent("Step 4 / 5");
    fireEvent.click(screen.getByRole("button", { name: "First step" }));
    expect(pill(container)).toHaveTextContent("Step 1 / 5");
  });

  it("steps with ← → Home End on the figure, and plays with Space or K", async () => {
    const user = userEvent.setup();
    const { container } = render(<DryRun doc={F.pair} />);
    figure().focus();
    await user.keyboard("{ArrowRight}{ArrowRight}");
    expect(pill(container)).toHaveTextContent("Step 3 / 5");
    await user.keyboard("{ArrowLeft}");
    expect(pill(container)).toHaveTextContent("Step 2 / 5");
    await user.keyboard("{End}");
    expect(pill(container)).toHaveTextContent("Step 5 / 5");
    await user.keyboard("{Home}");
    expect(pill(container)).toHaveTextContent("Step 1 / 5");
    await user.keyboard(" ");
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
    await user.keyboard("k");
    expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
  });

  it("leaves keys on a control to the control: Space on Play acts once, arrows on a button do not step", async () => {
    const user = userEvent.setup();
    const { container } = render(<DryRun doc={F.pair} />);
    screen.getByRole("button", { name: "Play" }).focus();
    await user.keyboard(" ");
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
    screen.getByRole("button", { name: "Pause" }).click();
    screen.getByRole("button", { name: "Next step" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(pill(container)).toHaveTextContent("Step 1 / 5");
  });

  it("follows the range, which says the step in words", () => {
    const { container } = render(<DryRun doc={F.pair} />);
    const range = screen.getByRole("slider", { name: "Step" });
    expect(range).toHaveAttribute("aria-valuetext", "Step 1 of 5");
    fireEvent.change(range, { target: { value: "3" } });
    expect(pill(container)).toHaveTextContent("Step 4 / 5");
    expect(range).toHaveAttribute("aria-valuetext", "Step 4 of 5");
  });

  it("steps on a swipe across the caption strip", () => {
    const { container } = render(<DryRun doc={F.pair} />);
    const strip = container.querySelector(".dry-cap")!;
    fireEvent.pointerDown(strip, { pointerType: "touch", clientX: 200 });
    fireEvent.pointerUp(strip, { pointerType: "touch", clientX: 120 });
    expect(pill(container)).toHaveTextContent("Step 2 / 5");
    fireEvent.pointerDown(strip, { pointerType: "touch", clientX: 120 });
    fireEvent.pointerUp(strip, { pointerType: "touch", clientX: 200 });
    expect(pill(container)).toHaveTextContent("Step 1 / 5");
    fireEvent.pointerDown(strip, { pointerType: "touch", clientX: 120 });
    fireEvent.pointerUp(strip, { pointerType: "touch", clientX: 100 });
    expect(pill(container)).toHaveTextContent("Step 1 / 5");
  });
});

describe("autoplay and the live region", () => {
  it("never starts by itself, plays at 1.3 s a step, and stops at the end", () => {
    vi.useFakeTimers();
    const { container } = render(<DryRun doc={F.pair} />);
    act(() => vi.advanceTimersByTime(5000));
    expect(pill(container)).toHaveTextContent("Step 1 / 5");
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    act(() => vi.advanceTimersByTime(1300));
    expect(pill(container)).toHaveTextContent("Step 2 / 5");
    for (let k = 0; k < 6; k++) act(() => vi.advanceTimersByTime(1300));
    expect(pill(container)).toHaveTextContent("Step 5 / 5");
    expect(screen.getByRole("button", { name: "Again" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Again" }));
    expect(pill(container)).toHaveTextContent("Step 1 / 5");
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
  });

  it("goes faster at 2×, and stops on any manual step", () => {
    vi.useFakeTimers();
    const { container } = render(<DryRun doc={F.pair} />);
    fireEvent.click(screen.getByRole("radio", { name: "2×" }));
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    act(() => vi.advanceTimersByTime(650));
    expect(pill(container)).toHaveTextContent("Step 2 / 5");
    fireEvent.click(screen.getByRole("button", { name: "Previous step" }));
    expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(5000));
    expect(pill(container)).toHaveTextContent("Step 1 / 5");
  });

  it("stops when the tab hides", () => {
    vi.useFakeTimers();
    const { container } = render(<DryRun doc={F.pair} />);
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(5000));
    expect(pill(container)).toHaveTextContent("Step 1 / 5");
  });

  it("announces a manual step and stays silent while playing", () => {
    vi.useFakeTimers();
    const { container } = render(<DryRun doc={F.pair} />);
    expect(live(container)).toHaveAttribute("aria-live", "polite");
    expect(live(container)).toHaveTextContent("");
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(live(container)).toHaveTextContent(/^Step 2 of 5\. a\[0\] \+ a\[4\] = 1 \+ 8 = 9, less than 10\./);
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(live(container)).toHaveAttribute("aria-live", "off");
    act(() => vi.advanceTimersByTime(1300));
    expect(pill(container)).toHaveTextContent("Step 3 / 5");
    expect(live(container)).toHaveTextContent(/^Step 2 of 5\./);
  });
});

describe("motion", () => {
  it("moves only what the step changed: the pointer that moved and the cells whose state changed", () => {
    const { container } = render(<DryRun doc={F.pair} />);
    expect(moving(container)).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect([...container.querySelectorAll(".dry-ptr.dry-move")].map((p) => p.textContent)).toEqual(["R"]);
    expect(container.querySelectorAll(".dry-pop").length).toBeGreaterThan(0);
    expect(container.querySelectorAll(".dry-pop").length).toBeLessThan(6);
  });

  it("moves at most 24 elements in one step; the rest snap", () => {
    const frames = [0, 1].map((f) => ({ step: "s", caption: { en: `Frame ${f + 1}` }, state: { a: { t: "array" as const, cells: Array.from({ length: 60 }, (_, k) => ({ v: k + f * 100 })) } } }));
    const doc = layoutVisual({ gen: "authored", alt: { en: "Sixty cells all change." }, layers: [{ id: "a", layer: "array", label: { en: "a" } }], frames });
    const { container } = render(<DryRun doc={doc} />);
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(container.querySelectorAll(".dry-pop")).toHaveLength(24);
  });

  it("moves nothing when the reader asked for reduced motion", () => {
    mockMedia((q) => q === "(prefers-reduced-motion: reduce)");
    const { container } = render(<DryRun doc={F.pair} />);
    expect(figure()).toHaveClass("dry-still");
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(moving(container)).toBe(0);
  });

  it("draws the 400-element doc still, in under 1,500 nodes", () => {
    const { container } = render(<DryRun doc={F.big} />);
    expect(figure(/Dry run/)).toHaveClass("dry-still");
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(moving(container)).toBe(0);
    expect(container.querySelector(".dry-svg")!.querySelectorAll("*").length).toBeLessThan(1500);
  });
});

describe("caption language", () => {
  it("switches the captions to Hinglish and back, with the caption's lang, and tells the app", () => {
    const onTextLang = vi.fn();
    const { container } = render(<DryRun doc={F.pair} onTextLang={onTextLang} />);
    expect(caption(container)).toHaveAttribute("lang", "en");
    fireEvent.click(screen.getByRole("radio", { name: /^HG ?\(Hinglish\)$/ }));
    expect(caption(container)).toHaveTextContent("a[0] + a[5] = 1 + 11 = 12, 10 se zyada. a[5] har bache pair ke liye bada hai, isliye R baayein.");
    expect(caption(container)).toHaveAttribute("lang", "en-IN");
    expect(onTextLang).toHaveBeenLastCalledWith("hi-Latn");
    fireEvent.click(screen.getByRole("radio", { name: /^EN ?\(English\)$/ }));
    expect(caption(container)).toHaveAttribute("lang", "en");
  });

  it("starts in the reading language, and falls back to English where a caption has no Hinglish", () => {
    const doc = JSON.parse(JSON.stringify(F.pair)) as { frames: { caption: Record<string, string> }[] };
    delete doc.frames[1]!.caption["hi-Latn"];
    const { container } = render(<DryRun doc={doc} textLang="hi-Latn" />);
    expect(caption(container)).toHaveAttribute("lang", "en-IN");
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(caption(container)).toHaveTextContent("a[0] + a[4] = 1 + 8 = 9, less than 10.");
    expect(caption(container)).toHaveAttribute("lang", "en");
  });

  it("has no switch for a doc in English only, or when the app sets the language", () => {
    const { unmount } = render(<DryRun doc={F.queue} />);
    expect(screen.queryByRole("radiogroup", { name: "Caption language" })).toBeNull();
    unmount();
    render(<DryRun doc={F.pair} langSwitch={false} textLang="hi-Latn" />);
    expect(screen.queryByRole("radiogroup", { name: "Caption language" })).toBeNull();
  });

  it("takes every word from the app", () => {
    const words: DryRunWords = { ...DRY_RUN_WORDS, step: "Kadam", next: "Agla kadam", roledescription: "dry run (chalta hua)", stepOf: (k, n) => `Kadam ${k}, ${n} me se` };
    const { container } = render(<DryRun doc={F.pair} words={words} />);
    fireEvent.click(screen.getByRole("button", { name: "Agla kadam" }));
    expect(pill(container)).toHaveTextContent("Kadam 2 / 5");
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuetext", "Kadam 2, 5 me se");
    expect(figure()).toHaveAttribute("aria-roledescription", "dry run (chalta hua)");
  });
});

describe("table and code", () => {
  it("shows every step as a table, the current row marked by more than colour", () => {
    const { container } = render(<DryRun doc={F.pair} start={1} />);
    const toggle = screen.getByRole("button", { name: "Table" });
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    const table = within(screen.getByRole("region", { name: "Every step as a table" })).getByRole("table");
    expect(within(table).getAllByRole("columnheader").map((h) => h.textContent)).toEqual(["Step", "What happens", "Variables", "Marked", "Printed"]);
    const rows = within(table).getAllByRole("row").slice(1);
    expect(rows).toHaveLength(5);
    expect((rows[1] as HTMLTableRowElement).cells[4]).toHaveTextContent(/^$/);
    expect(rows[1]).toHaveAttribute("aria-current", "step");
    expect(rows[1]).toHaveTextContent("▶ 2");
    expect(rows[0]).toHaveTextContent("a[5] = 11");
    expect(rows[4]).toHaveTextContent("2 3");
    expect(container.querySelector(".dry-svg")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(within(table).getAllByRole("row")[3]).toHaveAttribute("aria-current", "step");
  });

  it("gives each step's row the lines that step printed, all of them and only them", () => {
    render(<DryRun doc={F.story} />);
    fireEvent.click(screen.getByRole("button", { name: "Table" }));
    const printed = within(screen.getByRole("table"))
      .getAllByRole("row")
      .slice(1)
      .map((r) => [...(r as HTMLTableRowElement).cells].at(-1)!.textContent);
    expect(printed).toEqual(["6: 60", "9: 90", "12: 120"]);
  });

  it("lists a tree's nodes and links in the table (decision 24)", () => {
    render(<DryRun doc={F.heap} start={3} />);
    fireEvent.click(screen.getByRole("button", { name: "Table" }));
    const table = screen.getByRole("table");
    expect(within(table).getByRole("columnheader", { name: "min-heap (root = smallest)" })).toBeInTheDocument();
    const last = within(table).getAllByRole("row")[4]!;
    expect(last).toHaveTextContent("n0: 1 (now), n1: 3, n2: 8, n3: 5");
    expect(last).toHaveTextContent("n0→n1, n0→n2, n1→n3");
  });

  it("opens the code at the step's line, in the learner's language", () => {
    const { container } = render(<DryRun doc={F.pair} codeLang="java" />);
    const button = screen.getByRole("button", { name: /^Code/ });
    expect(button).toHaveTextContent("Code· line 7");
    expect(button).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    const panel = document.getElementById(button.getAttribute("aria-controls")!)!;
    expect(panel).toBeVisible();
    expect(within(panel).getByLabelText("Java code")).toBeInTheDocument();
    expect(container.querySelector(".dry-ln.mark")).toHaveTextContent("else R--;◀ line 7");
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(container.querySelector(".dry-ln.mark")).toHaveTextContent("if (sum < target) L++;◀ line 6");
    expect(screen.getByRole("img")).toHaveAccessibleName(/Line 6 in Java\.$/);
  });

  it("falls back to a code language the doc has, and shows no Code button when it has none", () => {
    const { unmount } = render(<DryRun doc={F.brackets} codeLang="python" />);
    fireEvent.click(screen.getByRole("button", { name: /^Code/ }));
    expect(screen.getByLabelText("C++ code")).toBeInTheDocument();
    unmount();
    render(<DryRun doc={F.story} />);
    expect(screen.queryByRole("button", { name: /^Code/ })).toBeNull();
  });
});

describe("fit and expand", () => {
  it("uses the narrow layout when the wide one would be drawn below 0.7", () => {
    mockWidth(300);
    const { container } = render(<DryRun doc={F.pair} />);
    expect(figure()).toHaveClass("fit-narrow");
    expect(container.querySelector(".dry-svg")).toHaveAttribute("viewBox", `0 0 ${F.pair.narrow!.size.w} ${F.pair.narrow!.size.h}`);
  });

  it("keeps its fit at every width: a second measure agrees with the first, whatever padding the fit's CSS gives", () => {
    // The stage's padding once changed with the fit, and the fit was read from inside that padding: a 376–387 px
    // box flipped wide ↔ narrow on every frame. Here the stylesheet is made to do that again; the fit must not care.
    const real = window.getComputedStyle.bind(window);
    vi.spyOn(window, "getComputedStyle").mockImplementation((el, pseudo) => {
      const style = real(el, pseudo);
      const pad = el.closest(".fit-narrow") !== null ? "6px" : "12px";
      return new Proxy(style, {
        get: (t, k) => {
          if (k === "paddingLeft" || k === "paddingRight") return pad;
          const v: unknown = Reflect.get(t, k, t);
          return typeof v === "function" ? (v as (...a: unknown[]) => unknown).bind(t) : v;
        },
      });
    });
    for (const width of [370, 376, 380, 384, 387, 388, 392, 430, 600]) {
      mockWidth(width);
      const { unmount } = render(<DryRun doc={F.pair} />);
      const first = figure().className;
      for (let again = 0; again < 3; again++) {
        resized();
        expect(figure().className, `${width} px, measure ${again + 2}`).toBe(first);
      }
      expect(first, `${width} px`).toContain(`fit-${fitFor(F.pair, width)}`);
      unmount();
    }
    // The rule itself: 0.7 of the wide stage inside the padding a box of that width has.
    expect(fitFor(F.pair, 375)).toBe("narrow");
    expect(fitFor(F.pair, 376)).toBe("wide");
    expect(fitFor(F.pair, 120)).toBe("scroll");
  });

  it("keeps the step in view with a jump under reduced motion, and a glide otherwise", () => {
    const scrollTo = vi.fn();
    HTMLElement.prototype.scrollTo = scrollTo as unknown as typeof HTMLElement.prototype.scrollTo;
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({ left: 10, right: 50, width: 40, top: 0, bottom: 40, height: 40, x: 10, y: 0, toJSON: () => ({}) } as DOMRect);
    mockWidth(120);
    const glide = render(<DryRun doc={F.pair} />);
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(scrollTo).toHaveBeenLastCalledWith(expect.objectContaining({ behavior: "smooth" }));
    glide.unmount();
    mockMedia((q) => q === "(prefers-reduced-motion: reduce)");
    render(<DryRun doc={F.pair} />);
    fireEvent.click(screen.getByRole("button", { name: "Next step" }));
    expect(scrollTo).toHaveBeenLastCalledWith(expect.objectContaining({ behavior: "instant" }));
  });

  it("scrolls sideways at 0.75 when even that is too small, and a swipe there does not step", () => {
    mockWidth(120);
    const { container } = render(<DryRun doc={F.pair} />);
    expect(figure()).toHaveClass("fit-scroll");
    const region = screen.getByRole("region", { name: "Drawing, scrolls sideways" });
    expect(region).toHaveAttribute("tabindex", "0");
    expect(container.querySelector(".dry-canvas")).toHaveStyle({ width: `${F.pair.narrow!.size.w * 0.75}px` });
    const strip = container.querySelector(".dry-cap")!;
    fireEvent.pointerDown(strip, { pointerType: "touch", clientX: 200 });
    fireEvent.pointerUp(strip, { pointerType: "touch", clientX: 100 });
    expect(pill(container)).toHaveTextContent("Step 1 / 5");
  });

  it("opens the same step in a full-screen dialog, and Escape brings focus back", async () => {
    const user = userEvent.setup();
    render(<DryRun doc={F.pair} start={2} />);
    const expand = screen.getByRole("button", { name: "Expand" });
    await user.click(expand);
    const dialog = screen.getByRole("dialog", { name: "Two pointers on a = [1, 3, 4, 6, 8, 11], target = 10" });
    expect(within(dialog).getByText("Step 3 / 5")).toBeInTheDocument();
    expect(within(dialog).queryByRole("button", { name: "Expand" })).toBeNull();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(expand).toHaveFocus();
  });
});

describe("a picture of one frame", () => {
  it("shows a doc of one frame as a still picture: the drawing, its caption, words for a screen reader, no controls", () => {
    const { container } = render(<DryRun doc={F.example} />);
    const fig = figure(/A prefix sum/);
    expect(container.querySelectorAll("button, input, [tabindex]")).toHaveLength(0);
    expect(pill(container)).toBeNull();
    expect(fig).toHaveClass("dry-still");
    expect(caption(container)).toHaveTextContent("prefix[3] = prefix[2] + a[3] = 8 + 1 = 9.");
    expect(fig).toHaveAccessibleDescription(/^prefix\[i\] is the sum of a\[0\] to a\[i\]/);
    expect(screen.getByRole("img")).toHaveAccessibleName("prefix[3] = prefix[2] + a[3] = 8 + 1 = 9. a: 3, 1, 4, 1 (compared), 5. prefix: 3 (done), 4 (done), 8 (compared), 9 (now), 14.");
    expect(container.querySelectorAll(".dry-box")).toHaveLength(10);
    // An editorial's example is an `array` (or `grid`) visual: one frame is no fault there, as it is in a dry run.
    expect(lintVisualDoc(F.example).filter((p) => p.level === "error")).toEqual([]);
  });

  it("shows any doc's frame still when asked, in the reading language", () => {
    const { container } = render(<DryRun doc={F.pair} still start={4} textLang="hi-Latn" />);
    expect(container.querySelectorAll("button, input")).toHaveLength(0);
    expect(caption(container)).toHaveTextContent("Mil gaya: 2 3 print karo.");
    expect(caption(container)).toHaveAttribute("lang", "en-IN");
    expect(moving(container)).toBe(0);
  });

  it("draws one frame alone as DryStage, hidden from a screen reader unless something names it", () => {
    const { container, rerender } = render(<DryStage doc={F.pair} frame={4} />);
    const svg = container.querySelector("svg.dry-svg")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelectorAll(".dry-box.done")).toHaveLength(2);
    rerender(
      <>
        <p id="sheet-5">Frame 5</p>
        <DryStage doc={F.search} frame={99} narrow labelledBy="sheet-5" />
      </>,
    );
    expect(screen.getByRole("img", { name: "Frame 5" })).toHaveAttribute("viewBox", `0 0 ${F.search.narrow!.size.w} ${F.search.narrow!.size.h}`);
    rerender(<DryStage doc={DRY_RUN_BAD.proto} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("a doc the guard refuses", () => {
  it.each([
    ["a __proto__ id", DRY_RUN_BAD.proto],
    ["an unknown key", DRY_RUN_BAD.unknownKey],
    ["a script link in a caption", DRY_RUN_BAD.script],
  ])("shows %s as its alt text and nothing else", (_, doc) => {
    const { container } = render(<DryRun doc={doc} />);
    expect(container.querySelector(".dry-svg")).toBeNull();
    expect(container.querySelectorAll("button")).toHaveLength(0);
    expect(container).toHaveTextContent(/^Dry run of two pointers: L starts at 0/);
    expect(container.innerHTML).not.toMatch(/__proto__|onerror|javascript:/);
  });

  it("says it cannot be shown when there is no alt either", () => {
    const { container } = render(<DryRun doc="not a doc" />);
    expect(container).toHaveTextContent("This dry run cannot be shown.");
    expect(screen.getByRole("group", { name: "Dry run" })).toBeInTheDocument();
  });
});

describe("axe", () => {
  const all = Object.keys(F) as DryRunFixture[];
  for (const theme of ["dark", "light"] as const)
    it(`finds nothing in any fixture, its table or its code, in the ${theme} theme`, async () => {
      for (const name of all) {
        const doc: VisualDoc = F[name];
        const { container, unmount } = render(
          <div data-theme={theme}>
            <DryRun doc={doc} start={1} />
          </div>,
        );
        expect(await violations(container), `${name} stage`).toEqual([]);
        const code = screen.queryByRole("button", { name: /^Code/ });
        if (code !== null) fireEvent.click(code);
        // A picture of one frame has no table to open.
        const table = screen.queryByRole("button", { name: "Table" });
        if (table !== null) {
          fireEvent.click(table);
          expect(await violations(container), `${name} table`).toEqual([]);
        } else expect(name).toBe("example");
        unmount();
      }
    });

  it("finds nothing in the fallback or the expanded dialog", async () => {
    const bad = render(<DryRun doc={DRY_RUN_BAD.unknownKey} />);
    expect(await violations(bad.container)).toEqual([]);
    bad.unmount();
    render(<DryRun doc={F.brackets} />);
    fireEvent.click(screen.getByRole("button", { name: "Expand" }));
    expect(await violations(document.body)).toEqual([]);
  });
});
