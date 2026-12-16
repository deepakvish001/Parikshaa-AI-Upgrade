import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LearnProvider, type LearnState } from "./context.tsx";
import { goTo, scan, Toc, TOC, type TocEntry } from "./toc.tsx";

/**
 * "On this page" (toc.tsx; TP1 L3, #41), shared by the editorial page and the lesson: the fence-aware line reader,
 * the wide card and the narrow bar, the heading being read, plain or Markdown words, the page's own note beside it.
 */

const learn: LearnState = {
  site: "demo",
  lang: "en",
  t: (tri) => tri[0],
  theme: "dark",
  setTheme: () => undefined,
  href: (id) => `/practice/demo/${id}`,
  go: () => undefined,
  openSahayak: () => undefined,
  setHere: () => undefined,
  notify: () => undefined,
};
const inLearn = (node: ReactNode) => render(<LearnProvider value={learn}>{node}</LearnProvider>);

const ENTRIES: readonly TocEntry[] = [
  { id: "h-1", n: 1, title: "Why `std::sort`", parts: [] },
  { id: "h-2", n: 2, title: "Two pointers", parts: [{ id: "h-2-1", title: "Brute force" }] },
  { id: "h-3", n: 3, title: "What to remember", parts: [] },
];

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

/** Headings in the page with the tops the test gives them. */
function headings(tops: Record<string, number>) {
  for (const id of Object.keys(tops)) {
    const h = document.createElement("h2");
    h.id = id;
    h.textContent = id;
    h.getBoundingClientRect = () => ({ top: tops[id] ?? 3000 }) as DOMRect;
    h.getClientRects = () => [{}] as unknown as DOMRectList;
    document.body.append(h);
  }
}

beforeEach(() => {
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
});
afterEach(() => {
  document.querySelectorAll("body > h2").forEach((h) => h.remove());
  window.history.replaceState(null, "", "/");
});

describe("scan", () => {
  it("knows which lines sit in fenced code, where a # is code and not a heading", () => {
    const lines = scan("## One\r\n```cpp\n## not a heading\n```\n~~~~\n```\n~~~~\ntext");
    expect(lines.map((l) => l.kind)).toEqual(["text", "open", "in", "close", "open", "in", "close", "text"]);
    expect(lines[0]!.line).toBe("## One");
  });
});

describe("On this page", () => {
  it("lists every heading in the rail's card, the parts of the one being read only, and follows the reading", async () => {
    headings({ "h-1": -400, "h-2": 30, "h-2-1": 900, "h-3": 1600 });
    const { container } = inLearn(<Toc entries={ENTRIES} la="en" onGo={() => undefined} className="ln-card x-wide" />);
    const nav = screen.getByRole("navigation", { name: TOC.label[0] });
    expect(nav).toHaveClass("toc-wide", "x-wide");
    // Markdown words: code in a heading is code.
    expect(within(nav).getByRole("link", { name: /Why std::sort/ }).querySelector("code")).not.toBeNull();
    await waitFor(() => expect(within(nav).getByRole("link", { current: "location" })).toHaveTextContent("2 Two pointers"));
    expect(within(nav).getByRole("link", { name: "Brute force" })).toHaveAttribute("href", "#h-2-1");
    expect(await violations(container)).toEqual([]);
  });

  it("is a bar on a narrow page: it names the heading being read and opens the list; a link closes it and goes", async () => {
    headings({ "h-1": 20, "h-2": 900, "h-2-1": 1000, "h-3": 1600 });
    const go = vi.fn();
    inLearn(<Toc entries={ENTRIES} la="en-IN" onGo={go} narrow plain meta="40% read" />);
    const nav = screen.getByRole("navigation", { name: TOC.label[0] });
    expect(nav).toHaveClass("toc-bar");
    const open = within(nav).getByRole("button", { name: /On this page/ });
    expect(open).toHaveAttribute("aria-expanded", "false");
    expect(open).toHaveTextContent("40% read");
    // Plain words: read from the page, never Markdown.
    expect(open).toHaveTextContent("1. Why `std::sort`");
    expect(nav.querySelector("[data-content]")).toHaveAttribute("lang", "en-IN");
    await userEvent.click(open);
    expect(open).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(within(nav).getByRole("link", { name: /What to remember/ }));
    expect(go).toHaveBeenCalledWith("h-3");
    expect(open).toHaveAttribute("aria-expanded", "false");
  });

  it("follows a scroll in the shell's own box as well as the window's", async () => {
    const tops: Record<string, number> = { "h-1": 20, "h-2": 900, "h-2-1": 1000, "h-3": 1600 };
    headings(tops);
    inLearn(<Toc entries={ENTRIES} la="en" onGo={() => undefined} plain meta="0% read" />);
    const nav = screen.getByRole("navigation", { name: TOC.label[0] });
    expect(within(nav).getByText("0% read")).toBeInTheDocument();
    await waitFor(() => expect(within(nav).getByRole("link", { current: "location" })).toHaveTextContent("Why"));
    document.querySelector<HTMLElement>("#h-3")!.getBoundingClientRect = () => ({ top: 10 }) as DOMRect;
    document.querySelector<HTMLElement>("#h-2")!.getBoundingClientRect = () => ({ top: -10 }) as DOMRect;
    document.querySelector<HTMLElement>("#h-2-1")!.getBoundingClientRect = () => ({ top: 0 }) as DOMRect;
    const box = document.createElement("div");
    document.body.append(box);
    act(() => {
      fireEvent.scroll(box);
    });
    await waitFor(() => expect(within(nav).getByRole("link", { current: "location" })).toHaveTextContent("3 What to remember"));
    box.remove();
  });

  it("draws nothing without a heading", () => {
    const { container } = inLearn(<Toc entries={[]} la="en" onGo={() => undefined} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("goTo", () => {
  it("scrolls to a heading, gives it the focus (a heading becomes focusable for it) and puts its anchor in the address", () => {
    headings({ "h-9": 100 });
    const h = document.getElementById("h-9")!;
    const scrolled = vi.fn();
    h.scrollIntoView = scrolled;
    goTo("h-9");
    expect(scrolled).toHaveBeenCalledWith({ block: "start", behavior: "smooth" });
    expect(h).toHaveAttribute("tabindex", "-1");
    expect(document.activeElement).toBe(h);
    expect(window.location.hash).toBe("#h-9");
    goTo("nowhere");
    expect(window.location.hash).toBe("#h-9");
  });
});

describe("the CSS around \"On this page\" after the move to toc.css", () => {
  const read = (file: string) => readFileSync(join(__dirname, file), "utf8");
  const allCss = readdirSync(__dirname)
    .filter((f) => f.endsWith(".css"))
    .map(read)
    .join("\n");

  it("leaves no class the editorial draws without its rule (the brief's step numbers among them)", () => {
    const used = new Set([...read("LearnEditorial.tsx").matchAll(/className="([^"]+)"/g)].flatMap((m) => m[1]!.split(" ")).filter((c) => c.startsWith("le-")));
    // A name only to find the card by (no rule before the move either).
    const hooks = new Set(["le-toc"]);
    expect(used.has("le-num")).toBe(true);
    expect([...used].filter((c) => !hooks.has(c) && !new RegExp(`\\.${c}(?![\\w-])`).test(allCss))).toEqual([]);
  });

  it("hides the lesson's wide card on a narrow page with a rule the card's own display cannot outweigh", () => {
    const css = read("learn-lesson.css");
    // `.ll-card { display: flex }` comes later in the file: a bare `.ll-toc-wide` rule of the same weight loses to it.
    expect(css).not.toMatch(/^\s*\.ll-toc-wide\s*[{,]/m);
    expect(css).toMatch(/\.ll-rail \.ll-toc-wide\s*\{\s*display: none;/);
    expect(css).toMatch(/@container ll \(min-width: 880px\) \{[^@]*\.ll-rail \.ll-toc-wide\s*\{\s*display: flex;/);
  });
});
