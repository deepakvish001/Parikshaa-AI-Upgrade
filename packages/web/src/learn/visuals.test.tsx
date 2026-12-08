import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DRY_RUN_FIXTURES } from "@parikshaa/brand/dryrun-fixtures";
import { ChoiceField } from "./choice.tsx";
import { LearnProvider, type LearnState } from "./context.tsx";
import { LearnDataProvider } from "./data.tsx";
import { visualOf, type Handler } from "./fake-api.tsx";
import { chooseTextLang, TEXT_KEY } from "./text-lang.ts";
import { altIn, draftLanguage, LV, loneVisuals, OptionText, RichSourcesProvider, RichText, srcSetOf, type LearnMedia, type RichSources } from "./visuals.tsx";

/**
 * Dry runs and pictures in Learn's content (P25a, P25b; visuals.tsx), against a fake of the practice site's API: the
 * alt first in the drawing's shape, the player and its doc only near the screen and keyed by hash, taken down and
 * refused docs as their alt, the kit's error with "Try again", markers that are not the player's as alt or nothing,
 * captions in the reading language and the code line in the learner's own language, pictures with their 800/1600
 * renditions; axe finding nothing.
 */

const SITE = "demo";
const DOC = DRY_RUN_FIXTURES.pair;
const PAIR = visualOf("pair-dry-run", DOC);
const en = (tri: readonly [string, string, string]) => tri[0];

let routes: Record<string, Handler>;
let calls: string[];
beforeEach(() => {
  localStorage.clear();
  calls = [];
  routes = {
    "GET /practice/demo/lessons/two-pointers/visuals/pair-dry-run": () => ({ body: { key: PAIR.key, kind: PAIR.kind, source: PAIR.source, hash: PAIR.hash, doc: DOC } }),
    "GET /practice/demo/problems/pair-sum/visuals/pair-dry-run": () => ({ body: { key: PAIR.key, kind: PAIR.kind, source: PAIR.source, hash: PAIR.hash, doc: DOC } }),
  };
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string) => {
      const url = new URL(input, "http://localhost");
      const path = decodeURIComponent(url.pathname.replace(/^\/api/, ""));
      calls.push(`${path}${url.search}`);
      const handler = routes[`GET ${path}`];
      const { status = 200, body } = handler === undefined ? { status: 404, body: { error: "not_found" } } : await handler(url);
      return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
    }),
  );
});
afterEach(() => {
  vi.unstubAllGlobals();
  chooseTextLang("en");
  localStorage.removeItem(TEXT_KEY);
});

const learn: LearnState = {
  site: SITE,
  lang: "en",
  t: (tri) => tri[0],
  theme: "dark",
  setTheme: () => undefined,
  href: (id) => `/practice/${SITE}/${id}`,
  go: () => undefined,
  openSahayak: () => undefined,
  setHere: () => undefined,
  notify: () => undefined,
};

const LESSON: RichSources = { owner: { kind: "lesson", slug: "two-pointers" }, visuals: [PAIR], media: [], lang: "en" };

function draw(children: ReactNode) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <LearnProvider value={learn}>
        <LearnDataProvider site={SITE}>{children}</LearnDataProvider>
      </LearnProvider>
    </QueryClientProvider>,
  );
}
const rich = (source: string, sources: RichSources = LESSON) =>
  draw(
    <RichSourcesProvider value={sources}>
      <RichText source={source} />
    </RichSourcesProvider>,
  );

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const docCalls = () => calls.filter((c) => c.includes("/visuals/"));
const player = () => screen.findByRole("group", { name: /Two pointers on a = / }, { timeout: 4000 });

/** An IntersectionObserver the test moves: nothing is near until `come()`. */
function fakeObserver() {
  const seen: { cb: IntersectionObserverCallback; els: Element[]; margin: string | undefined }[] = [];
  class Fake {
    readonly entry: (typeof seen)[number];
    constructor(cb: IntersectionObserverCallback, init?: IntersectionObserverInit) {
      this.entry = { cb, els: [], margin: init?.rootMargin };
      seen.push(this.entry);
    }
    observe(el: Element) {
      this.entry.els.push(el);
    }
    disconnect() {
      this.entry.els = [];
    }
    unobserve() {}
    takeRecords() {
      return [];
    }
  }
  vi.stubGlobal("IntersectionObserver", Fake);
  return {
    seen,
    come: () =>
      act(() => {
        for (const s of seen) if (s.els.length > 0) s.cb(s.els.map((target) => ({ isIntersecting: true, target }) as IntersectionObserverEntry), s as unknown as IntersectionObserver);
      }),
  };
}

describe("a dry run in Learn's content (P25a)", () => {
  it("shows its alt at once in the drawing's shape, then the player, its doc read once (by hash) from its lesson", async () => {
    const io = fakeObserver();
    const { container } = rich(`Walk it through.\n\n[[visual:pair-dry-run]]\n\nThen the code.`);
    const box = screen.getByRole("figure", { name: en(LV.label) });
    expect(box).toHaveTextContent(DOC.alt.en!);
    expect(box.style.aspectRatio).toBe(`${DOC.size.w} / ${DOC.size.h}`);
    // Staging's T2 counts the place as the dry run's (render.staging.ts `[data-visual]`).
    expect(box).toHaveAttribute("data-visual", "pair-dry-run");
    // Not near yet: no chunk and no doc.
    expect(docCalls()).toEqual([]);
    expect(io.seen[0]!.margin).toBe("200px 0px");
    expect(await violations(container)).toEqual([]);
    io.come();
    await player();
    expect(docCalls()).toEqual(["/practice/demo/lessons/two-pointers/visuals/pair-dry-run"]);
    expect(screen.queryByRole("figure", { name: en(LV.label) })).toBeNull();
    expect(screen.getByText("Walk it through.")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("reads a doc once for every place that shows it, and a new hash is a new doc", async () => {
    draw(
      <RichSourcesProvider value={LESSON}>
        <RichText source="[[visual:pair-dry-run]]" />
        <RichText source="[[visual:pair-dry-run]]" />
      </RichSourcesProvider>,
    );
    await waitFor(() => expect(screen.getAllByRole("group", { name: /Two pointers on a = / })).toHaveLength(2), { timeout: 4000 });
    expect(docCalls()).toHaveLength(1);
  });

  it("shows only the alt for one taken down (no doc read) and for one the API no longer opens", async () => {
    rich("[[visual:pair-dry-run]]", { ...LESSON, visuals: [{ ...PAIR, takenDown: true }] });
    expect(screen.getByRole("figure", { name: en(LV.label) })).toHaveTextContent(DOC.alt.en!);
    await new Promise((r) => setTimeout(r, 50));
    expect(docCalls()).toEqual([]);
  });

  it("shows only the alt when the doc's route refuses it (locked or hidden since the page was read)", async () => {
    routes["GET /practice/demo/lessons/two-pointers/visuals/pair-dry-run"] = () => ({ status: 402, body: { error: "plus_required" } });
    const { container } = rich("[[visual:pair-dry-run]]");
    await waitFor(() => expect(docCalls()).toHaveLength(1));
    await waitFor(() => expect(document.querySelector(".lv-alt-only")).not.toBeNull());
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByRole("figure", { name: en(LV.label) })).toHaveTextContent(DOC.alt.en!);
    expect(await violations(container)).toEqual([]);
  });

  it("shows the kit's error when the doc fails, keeping the alt; Try again reads it again", async () => {
    let fail = true;
    const answer = routes["GET /practice/demo/lessons/two-pointers/visuals/pair-dry-run"]!;
    routes["GET /practice/demo/lessons/two-pointers/visuals/pair-dry-run"] = (url) => (fail ? { status: 503, body: { error: "unavailable" } } : answer(url));
    const { container } = rich("[[visual:pair-dry-run]]");
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(en(LV.failedTitle));
    expect(screen.getByRole("figure", { name: en(LV.label) })).toHaveTextContent(DOC.alt.en!);
    expect(await violations(container)).toEqual([]);
    fail = false;
    await userEvent.click(within(alert).getByRole("button", { name: en(LV.retry) }));
    await player();
    expect(docCalls()).toHaveLength(2);
  });

  it("draws nothing for a marker the item does not list, the alt for one inside text, and code as code", async () => {
    rich("Before [[visual:pair-dry-run]] after.\n\n[[visual:gone]]\n\n`[[visual:pair-dry-run]]`\n\n| a | b |\n|---|---|\n| [[visual:pair-dry-run]] | x |");
    // No marker but the one in code.
    const code = screen.getByText("[[visual:pair-dry-run]]", { selector: "code" });
    expect((document.body.textContent ?? "").replace(code.textContent!, "")).not.toContain("[[");
    expect(screen.getByText(/^Before Dry run of two pointers/)).toHaveTextContent(`Before ${DOC.alt.en!} after.`);
    expect(screen.getByText("[[visual:pair-dry-run]]", { selector: "code" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: DOC.alt.en! })).toBeInTheDocument();
    await new Promise((r) => setTimeout(r, 50));
    expect(docCalls()).toEqual([]);
  });

  it("outside a page's sources, no marker shows at all", () => {
    draw(<RichText source={"A\n\n[[visual:pair-dry-run]]\n\nB [[img:graph]]"} />);
    expect(document.body.textContent).not.toContain("[[");
    expect(screen.getByText("A")).toBeInTheDocument();
  });

  it("starts the captions in the reading language and follows the learner's code language", async () => {
    chooseTextLang("hi-Latn");
    rich("[[visual:pair-dry-run]]", { owner: { kind: "problem", slug: "pair-sum" }, visuals: [PAIR], media: [], lang: "hi-Latn", codeLang: "java" });
    const dry = await player().catch(() => screen.findByRole("group", { name: /Two pointers: a = / }));
    expect(dry).toHaveTextContent("isliye R baayein");
    await userEvent.click(within(dry).getByRole("button", { name: /Code/ }));
    expect(within(dry).getByLabelText("Java code")).toHaveTextContent("long sum = (long) a[L] + a[R];");
    expect(docCalls()).toEqual(["/practice/demo/problems/pair-sum/visuals/pair-dry-run"]);
  });

  it("keeps the player's own code language for one it has not (SQL), and reads nothing without an owner", async () => {
    rich("[[visual:pair-dry-run]]", { ...LESSON, codeLang: "sql" });
    const dry = await player();
    await userEvent.click(within(dry).getByRole("button", { name: /Code/ }));
    expect(within(dry).getByLabelText("C++ code")).toBeInTheDocument();
  });
});

const BIG: LearnMedia = { key: "graph", url: `/api/learn-media/s/${"a".repeat(64)}.webp?e=1&u=l1&s=abc`, alt: "A graph of five nodes", caption: "The graph from the statement", width: 1600, height: 900 };
const SMALL: LearnMedia = { key: "dot", url: `/api/learn-media/${"b".repeat(64)}.webp`, alt: "A dot", width: 600, height: 400 };

describe("pictures in Learn's content (P25b)", () => {
  it("a picture alone in its paragraph is the Figure on its mat, with the 800 and 1600 px renditions", async () => {
    const refetch = vi.fn();
    const { container } = rich("Look:\n\n[[img:graph]]\n\nAnd [[img:dot]] here.", { ...LESSON, media: [BIG, SMALL], refetch });
    const enlarge = await screen.findByRole("button", { name: /Enlarge picture/ });
    const img = within(enlarge).getByRole("img", { name: BIG.alt });
    expect(img).toHaveAttribute("srcset", `/api/learn-media/s/${"a".repeat(64)}-800.webp?e=1&u=l1&s=abc 800w, ${BIG.url} 1600w`);
    expect(img).toHaveAttribute("width", "1600");
    expect(img).toHaveAttribute("loading", "lazy");
    expect(screen.getByText(BIG.caption!)).toBeInTheDocument();
    // Inside text: small, no srcset when it has no 800 px rendition.
    const dot = screen.getByRole("img", { name: "A dot" });
    expect(dot).toHaveClass("lv-img");
    expect(dot).not.toHaveAttribute("srcset");
    // A failed picture reads the item again (its signed address may have run out).
    img.dispatchEvent(new Event("error"));
    await userEvent.click(await screen.findByRole("button", { name: en(LV.retry) }));
    expect(refetch).toHaveBeenCalledTimes(1);
    expect(await violations(container)).toEqual([]);
  });

  it("an option's picture is a small picture named by its alt; a hidden one is its alt; a missing key is nothing", async () => {
    const question = { kind: "mcq", options: ["[[img:graph]]", "None of [[img:gone]]these", "2 * 3 * 4"], multiple: false } as unknown as Parameters<typeof ChoiceField>[0]["question"];
    const { container } = draw(
      <RichSourcesProvider value={{ ...LESSON, media: [{ ...BIG, hidden: false }] }}>
        <ChoiceField question={question} value="" onChange={() => undefined} label="Your answer" />
        <p>
          <OptionText text="[[img:dot]] hidden" />
        </p>
      </RichSourcesProvider>,
    );
    expect(screen.getByRole("radio", { name: BIG.alt })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "None of these" })).toBeInTheDocument();
    // An option is never read as Markdown.
    expect(screen.getByRole("radio", { name: "2 * 3 * 4" })).toBeInTheDocument();
    expect(document.body.textContent).not.toContain("[[");
    expect(await violations(container)).toEqual([]);
  });

  it("a picture taken down shows its alt in its place", async () => {
    rich("[[img:graph]]", { ...LESSON, media: [{ ...BIG, hidden: true }] });
    expect(await screen.findByText(BIG.alt)).toHaveClass("lv-pic-alt");
    expect(screen.queryByRole("img")).toBeNull();
  });
});

describe("the pieces", () => {
  it("srcSetOf: the API's, else the 800 px rendition beside the large one, only past 800 px", () => {
    expect(srcSetOf({ ...BIG, srcSet: "a 1w" })).toBe("a 1w");
    expect(srcSetOf(SMALL)).toBeUndefined();
    expect(srcSetOf({ ...SMALL, width: 900, height: 1600 })).toBe(`/api/learn-media/${"b".repeat(64)}-800.webp 450w, ${SMALL.url} 900w`);
    expect(srcSetOf({ ...BIG, url: "https://elsewhere.example/x.webp" })).toBeUndefined();
  });

  it("loneVisuals: a marker alone in its paragraph (a quote's too) stays; any other is its escaped alt", () => {
    const v = [{ ...PAIR, alt: { en: "a*b | c", "hi-Latn": "HG alt" } }];
    expect(loneVisuals("x\n\n[[visual:pair-dry-run]]\n\ny", v, "en")).toBe("x\n\n[[visual:pair-dry-run]]\n\ny");
    expect(loneVisuals("## Run\n[[visual:pair-dry-run]]\n", v, "en")).toBe("## Run\n[[visual:pair-dry-run]]\n");
    expect(loneVisuals("> [!NOTE]\n>\n> [[visual:pair-dry-run]]\n>\n> more", v, "en")).toBe("> [!NOTE]\n>\n> [[visual:pair-dry-run]]\n>\n> more");
    expect(loneVisuals("see [[visual:pair-dry-run]] now", v, "en")).toBe("see a\\*b \\| c now");
    expect(loneVisuals("text\n[[visual:pair-dry-run]]", v, "hi-Latn")).toBe("text\nHG alt");
    expect(loneVisuals("- [[visual:pair-dry-run]]", v, "en")).toBe("- a\\*b \\| c");
    expect(loneVisuals("[[visual:nope]]\n\n```\n[[visual:pair-dry-run]]\n```", v, "en")).toBe("\n\n```\n[[visual:pair-dry-run]]\n```");
  });

  it("altIn: the language asked, else English, else the other", () => {
    expect(altIn({ en: "E", "hi-Latn": "H" }, "hi-Latn")).toBe("H");
    expect(altIn({ en: "E" }, "hi-Latn")).toBe("E");
    expect(altIn({ "hi-Latn": "H" }, "en")).toBe("H");
    expect(altIn({}, "en")).toBe("");
  });

  it("draftLanguage: the language of the learner's draft of a problem, or null", () => {
    expect(draftLanguage(SITE, "pair-sum")).toBeNull();
    localStorage.setItem(`parikshaa.practice.${SITE}.draft.pair-sum`, JSON.stringify({ language: "java", source: "x" }));
    expect(draftLanguage(SITE, "pair-sum")).toBe("java");
    localStorage.setItem(`parikshaa.practice.${SITE}.draft.pair-sum`, "a plain answer");
    expect(draftLanguage(SITE, "pair-sum")).toBeNull();
  });
});
